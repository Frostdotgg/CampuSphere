'use strict';

/*
 * Build and remove the explicit, synthetic Guided-VR test profile used only by
 * the isolated Docker QA fixture. This never targets hosted Supabase or a
 * developer's normal database. It inserts missing library route scenes/links
 * and one walking path so the configured API flows can be exercised locally.
 */

require('dotenv').config({ quiet: true });

const fs = require('fs');
const path = require('path');
const db = require('../config/db');
const { getSupabaseClient, hasSupabaseConfig } = require('../config/supabase');
const sourceData = require('../models/data');
const {
  GUIDED_VR_ROUTES,
  WALKING_GUIDED_VR_ROUTES,
  VEHICLE_EXIT_GUIDED_VR_ROUTES
} = require('../config/guidedVrRoutes');
const {
  SOURCE_SEED_BUILDINGS,
  SOURCE_SEED_COUNTS,
  SOURCE_SEED_PROFILE,
  isSourceSeedProfile
} = require('./qaLocalFixtureProfile');

const FIXTURE_DESCRIPTION = 'Synthetic QA scene: source-seed-13 local Guided route';
const FIXTURE_HOTSPOT_LABEL = 'QA local Guided route link';
const FIXTURE_RECEIPT = process.env.CAMPUSPHERE_QA_FIXTURE_RECEIPT ||
  '/tmp/campusphere-source-seed-13-fixture.json';
const SAMPLE_IMAGE_URL = 'https://res.cloudinary.com/demo/image/upload/sample.jpg';
const SAMPLE_PUBLIC_ID = 'demo/sample';

function fail(message) { throw new Error(message); }
function exactBuildings(values) {
  const names = values.map((row) => String(row.name)).sort();
  return JSON.stringify(names) === JSON.stringify([...SOURCE_SEED_BUILDINGS].sort());
}
function ensureLocalTargets() {
  const mysqlHost = String(process.env.DB_HOST || process.env.MYSQL_HOST || '').toLowerCase();
  const databaseName = String(process.env.DB_NAME || process.env.MYSQL_DATABASE || '').toLowerCase();
  let supabaseHost = '';
  try { supabaseHost = new URL(process.env.SUPABASE_URL || '').hostname.toLowerCase(); } catch (_) {}
  if (!isSourceSeedProfile() || databaseName !== 'campusphere_db' ||
      mysqlHost !== 'cs-announcements-mysql' ||
      !/^supabase_kong_campusqa-[a-z0-9-]+$/.test(supabaseHost) || !hasSupabaseConfig()) {
    fail('Local QA profile refused a non-fixture database target.');
  }
}

function selectedRouteSpecs() {
  const routeFor = (routes) => routes.find((route) =>
    route.destination_name === 'Library Building' && route.destination_node_key === 'library');
  const specs = [
    { route: routeFor(GUIDED_VR_ROUTES), startKey: 'main-gate', endKey: 'library' },
    { route: routeFor(WALKING_GUIDED_VR_ROUTES), startKey: 'main-gate', endKey: 'library' },
    { route: routeFor(VEHICLE_EXIT_GUIDED_VR_ROUTES), startKey: 'library', endKey: 'main-gate' }
  ];
  if (specs.some((spec) => !spec.route || !Array.isArray(spec.route.scene_keys) || spec.route.scene_keys.length < 2)) {
    fail('Local Guided fixture catalog is incomplete.');
  }
  return specs;
}

function fixturePlan(specs, nodeRows) {
  const nodeByKey = new Map(nodeRows.map((node) => [String(node.node_key), node]));
  const endpointByScene = new Map();
  const sceneKeys = new Set();
  const links = new Map();
  const bindEndpoint = (sceneKey, nodeKey) => {
    const previous = endpointByScene.get(sceneKey);
    if (previous && previous !== nodeKey) fail('Local Guided fixture has conflicting scene endpoints.');
    endpointByScene.set(sceneKey, nodeKey);
  };
  for (const { route, startKey, endKey } of specs) {
    const keys = route.scene_keys;
    for (const key of keys) sceneKeys.add(key);
    bindEndpoint(keys[0], startKey);
    bindEndpoint(keys[keys.length - 1], endKey);
    for (let index = 0; index < keys.length - 1; index++) {
      const from = keys[index];
      const to = keys[index + 1];
      links.set(`${from}\u0000${to}`, { from, to });
      links.set(`${to}\u0000${from}`, { from: to, to: from });
    }
  }
  const sceneRows = [...sceneKeys].sort().map((sceneKey, index) => {
    const endpointKey = endpointByScene.get(sceneKey);
    const endpoint = endpointKey ? nodeByKey.get(endpointKey) : null;
    if (endpointKey && !endpoint) fail('Local Guided fixture endpoint is missing from the pinned graph.');
    return {
      scene_key: sceneKey,
      title: sceneKey.replace(/^scene-/, '').replace(/-/g, ' '),
      description: FIXTURE_DESCRIPTION,
      image_url: SAMPLE_IMAGE_URL,
      cloudinary_public_id: SAMPLE_PUBLIC_ID,
      node_id: endpoint ? Number(endpoint.id) : null,
      building_id: endpoint && endpoint.building_id != null ? Number(endpoint.building_id) : null,
      endpoint_node_key: endpointKey || null,
      initial_yaw: 0,
      initial_pitch: 0,
      display_order: index + 1
    };
  });
  const linkRows = [...links.values()];
  if (sceneRows.length !== 48 || linkRows.length !== SOURCE_SEED_COUNTS.guided_scene_links) {
    fail('Local Guided fixture no longer matches its pinned scene/link profile.');
  }
  return { sceneRows, linkRows, nodeByKey };
}

function routeGeometry(nodeByKey) {
  const from = nodeByKey.get('main-gate');
  const to = nodeByKey.get('library');
  if (!from || !to) fail('Local walking fixture endpoints are missing.');
  const pointA = { lat: Number(from.lat), lng: Number(from.lng) };
  const pointB = { lat: Number(to.lat), lng: Number(to.lng) };
  if (![pointA.lat, pointA.lng, pointB.lat, pointB.lng].every(Number.isFinite) ||
      pointA.lat === pointB.lat && pointA.lng === pointB.lng) {
    fail('Local walking fixture coordinates are invalid.');
  }
  const rad = (degrees) => degrees * Math.PI / 180;
  const dLat = rad(pointB.lat - pointA.lat);
  const dLng = rad(pointB.lng - pointA.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(pointA.lat)) * Math.cos(rad(pointB.lat)) * Math.sin(dLng / 2) ** 2;
  const meters = Math.max(1, Math.round(6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))));
  return { points: [pointA, pointB], distance_meters: meters, walk_time_seconds: Math.max(1, Math.ceil(meters / 1.2)) };
}

async function baselineMysql() {
  const [buildings] = await db.query('SELECT name FROM buildings ORDER BY name');
  const [counts] = await db.query(`SELECT
      (SELECT COUNT(*) FROM buildings) buildings,
      (SELECT COUNT(*) FROM campus_routes) campus_routes,
      (SELECT COUNT(*) FROM campus_route_steps) route_steps,
      (SELECT COUNT(*) FROM route_nodes) route_nodes,
      (SELECT COUNT(*) FROM route_edges) route_edges,
      (SELECT COUNT(*) FROM vr_scenes) vr_scenes,
      (SELECT COUNT(*) FROM vr_hotspots) vr_hotspots`);
  const [nodes] = await db.query('SELECT id,node_key,node_type,building_id,lat,lng FROM route_nodes');
  return { buildings, counts: counts[0], nodes };
}

async function baselineSupabase(sb) {
  const [buildingsResult, nodesResult, countsResult] = await Promise.all([
    sb.from('buildings').select('name').order('name'),
    sb.from('route_nodes').select('id,node_key,node_type,building_id,lat,lng'),
    Promise.all(['buildings','campus_routes','campus_route_steps','route_nodes','route_edges','vr_scenes','vr_hotspots']
      .map(async (table) => {
        const { count, error } = await sb.from(table).select('*', { count: 'exact', head: true });
        if (error) fail('Local Supabase fixture count read failed.');
        return [table, count];
      }))
  ]);
  if (buildingsResult.error || nodesResult.error || !Array.isArray(nodesResult.data)) {
    fail('Local Supabase fixture baseline read failed.');
  }
  const counts = Object.fromEntries(countsResult);
  return {
    buildings: buildingsResult.data || [],
    nodes: nodesResult.data,
    counts: {
      buildings: counts.buildings,
      campus_routes: counts.campus_routes,
      route_steps: counts.campus_route_steps,
      route_nodes: counts.route_nodes,
      route_edges: counts.route_edges,
      vr_scenes: counts.vr_scenes,
      vr_hotspots: counts.vr_hotspots
    }
  };
}

function baselineMatches(snapshot) {
  return exactBuildings(snapshot.buildings) &&
    Object.entries({
      buildings: SOURCE_SEED_COUNTS.buildings,
      campus_routes: SOURCE_SEED_COUNTS.campus_routes,
      route_steps: SOURCE_SEED_COUNTS.route_steps,
      route_nodes: SOURCE_SEED_COUNTS.route_nodes,
      route_edges: SOURCE_SEED_COUNTS.route_edges,
      vr_scenes: SOURCE_SEED_COUNTS.seeded_vr_scenes,
      vr_hotspots: SOURCE_SEED_COUNTS.seeded_vr_hotspots
    }).every(([key, expected]) => Number(snapshot.counts[key]) === expected);
}

async function ensureWalkingMysql(geometry) {
  const library = [...(await db.query('SELECT id FROM buildings WHERE name = ?', ['Library Building']))[0]];
  if (library.length !== 1) fail('Local Library building is missing or ambiguous.');
  const destinationId = Number(library[0].id);
  const [rows] = await db.query('SELECT destination_building_id,path_geometry,distance_meters,walk_time_seconds FROM walking_routes WHERE destination_building_id = ?', [destinationId]);
  if (rows.length) {
    const existing = Array.isArray(rows[0].path_geometry) ? rows[0].path_geometry : JSON.parse(rows[0].path_geometry);
    if (JSON.stringify(existing) !== JSON.stringify(geometry.points) ||
        Number(rows[0].distance_meters) !== geometry.distance_meters ||
        Number(rows[0].walk_time_seconds) !== geometry.walk_time_seconds) fail('Existing local Walking path differs from the pinned QA fixture.');
    return { inserted: false, destinationId, geometry: geometry.points };
  }
  await db.query('INSERT INTO walking_routes (destination_building_id,path_geometry,distance_meters,walk_time_seconds) VALUES (?,?,?,?)',
    [destinationId, JSON.stringify(geometry.points), geometry.distance_meters, geometry.walk_time_seconds]);
  return { inserted: true, destinationId, geometry: geometry.points };
}

async function ensureWalkingSupabase(sb, geometry) {
  const { data: buildings, error: buildingError } = await sb.from('buildings').select('id').eq('name', 'Library Building');
  if (buildingError || !Array.isArray(buildings) || buildings.length !== 1) fail('Local Supabase Library building is missing or ambiguous.');
  const destinationId = Number(buildings[0].id);
  const { data: rows, error: readError } = await sb.from('walking_routes')
    .select('destination_building_id,path_geometry,distance_meters,walk_time_seconds')
    .eq('destination_building_id', destinationId);
  if (readError) fail('Local Supabase Walking path read failed.');
  if (rows && rows.length) {
    if (JSON.stringify(rows[0].path_geometry) !== JSON.stringify(geometry.points) ||
        Number(rows[0].distance_meters) !== geometry.distance_meters ||
        Number(rows[0].walk_time_seconds) !== geometry.walk_time_seconds) fail('Existing local Supabase Walking path differs from the pinned QA fixture.');
    return { inserted: false, destinationId, geometry: geometry.points };
  }
  const { error } = await sb.from('walking_routes').insert({
    destination_building_id: destinationId,
    path_geometry: geometry.points,
    distance_meters: geometry.distance_meters,
    walk_time_seconds: geometry.walk_time_seconds
  });
  if (error) fail('Local Supabase Walking fixture insert failed.');
  return { inserted: true, destinationId, geometry: geometry.points };
}

async function setupMysql(plan, geometry, onProgress) {
  const keys = plan.sceneRows.map((scene) => scene.scene_key);
  const [existing] = await db.query('SELECT id,scene_key,description FROM vr_scenes WHERE scene_key IN (?)', [keys]);
  if (existing.length) fail('A local scene key already exists without a current QA ownership receipt.');
  const existingKeys = new Set(existing.map((scene) => scene.scene_key));
  const createdScenes = [];
  for (const scene of plan.sceneRows) {
    if (existingKeys.has(scene.scene_key)) continue;
    const { endpoint_node_key, ...databaseScene } = scene;
    await db.query(`INSERT INTO vr_scenes
      (scene_key,title,description,image_url,cloudinary_public_id,node_id,building_id,initial_yaw,initial_pitch,display_order)
      VALUES (?,?,?,?,?,?,?,?,?,?)`, [
      databaseScene.scene_key, databaseScene.title, databaseScene.description, databaseScene.image_url,
      databaseScene.cloudinary_public_id, databaseScene.node_id, databaseScene.building_id,
      databaseScene.initial_yaw, databaseScene.initial_pitch, databaseScene.display_order
    ]);
    createdScenes.push(scene.scene_key);
    onProgress({ createdScenes: [...createdScenes], createdLinks: [], walking: null });
  }
  const [sceneIds] = await db.query('SELECT id,scene_key FROM vr_scenes WHERE scene_key IN (?)', [keys]);
  const idByKey = new Map(sceneIds.map((scene) => [scene.scene_key, Number(scene.id)]));
  if (idByKey.size !== keys.length) fail('Local MySQL Guided fixture scenes did not resolve uniquely.');
  const [existingLinks] = await db.query(`SELECT source.scene_key source_key,target.scene_key target_key
      FROM vr_hotspots hotspot JOIN vr_scenes source ON source.id=hotspot.scene_id
      LEFT JOIN vr_scenes target ON target.id=hotspot.target_scene_id
      WHERE source.scene_key IN (?) AND hotspot.hotspot_type='scene'`, [keys]);
  const linkSet = new Set(existingLinks.map((link) => `${link.source_key}\u0000${link.target_key}`));
  const createdLinks = [];
  for (const [index, link] of plan.linkRows.entries()) {
    const identity = `${link.from}\u0000${link.to}`;
    if (linkSet.has(identity)) continue;
    await db.query(`INSERT INTO vr_hotspots
      (scene_id,target_scene_id,hotspot_type,label,\`text\`,yaw,pitch,display_order)
      VALUES (?,?,?,?,?,?,?,?)`, [idByKey.get(link.from), idByKey.get(link.to), 'scene', FIXTURE_HOTSPOT_LABEL, null, 0, 0, index + 1]);
    createdLinks.push([link.from, link.to]);
    onProgress({ createdScenes: [...createdScenes], createdLinks: [...createdLinks], walking: null });
  }
  const walking = await ensureWalkingMysql(geometry);
  onProgress({ createdScenes: [...createdScenes], createdLinks: [...createdLinks], walking });
  return { createdScenes, createdLinks, walking };
}

async function setupSupabase(sb, plan, geometry, onProgress) {
  const keys = plan.sceneRows.map((scene) => scene.scene_key);
  const { data: existing, error: sceneError } = await sb.from('vr_scenes').select('id,scene_key,description').in('scene_key', keys);
  if (sceneError || !Array.isArray(existing)) fail('Local Supabase Guided scene preflight failed.');
  if (existing.length) fail('A local Supabase scene key already exists without a current QA ownership receipt.');
  const existingKeys = new Set(existing.map((scene) => scene.scene_key));
  const { data: routeNodes, error: nodeError } = await sb.from('route_nodes').select('id,node_key,building_id');
  if (nodeError || !Array.isArray(routeNodes)) fail('Local Supabase Guided endpoint lookup failed.');
  const nodeByKey = new Map(routeNodes.map((node) => [String(node.node_key), node]));
  const missing = plan.sceneRows.filter((scene) => !existingKeys.has(scene.scene_key)).map((scene) => {
    const { endpoint_node_key, ...databaseScene } = scene;
    const endpoint = endpoint_node_key ? nodeByKey.get(endpoint_node_key) : null;
    if (endpoint_node_key && !endpoint) fail('Local Supabase Guided endpoint is missing from the pinned graph.');
    return {
      ...databaseScene,
      node_id: endpoint ? Number(endpoint.id) : null,
      building_id: endpoint && endpoint.building_id != null ? Number(endpoint.building_id) : null
    };
  });
  const createdScenes = missing.map((scene) => scene.scene_key);
  if (missing.length) {
    const { error } = await sb.from('vr_scenes').insert(missing);
    if (error) fail('Local Supabase Guided scene insert failed.');
    onProgress({ createdScenes, createdLinks: [], walking: null });
  }
  const { data: sceneRows, error: sceneReadError } = await sb.from('vr_scenes').select('id,scene_key').in('scene_key', keys);
  if (sceneReadError || !Array.isArray(sceneRows) || sceneRows.length !== keys.length) fail('Local Supabase Guided fixture scenes did not resolve uniquely.');
  const idByKey = new Map(sceneRows.map((scene) => [scene.scene_key, Number(scene.id)]));
  const { data: existingLinks, error: linkReadError } = await sb.from('vr_hotspots')
    .select('scene_id,target_scene_id,hotspot_type').in('scene_id', sceneRows.map((scene) => scene.id));
  if (linkReadError || !Array.isArray(existingLinks)) fail('Local Supabase Guided link preflight failed.');
  const sceneKeyById = new Map(sceneRows.map((scene) => [Number(scene.id), scene.scene_key]));
  const linkSet = new Set(existingLinks.filter((link) => link.hotspot_type === 'scene')
    .map((link) => `${sceneKeyById.get(Number(link.scene_id))}\u0000${sceneKeyById.get(Number(link.target_scene_id))}`));
  const createdLinks = plan.linkRows.filter((link) => !linkSet.has(`${link.from}\u0000${link.to}`))
    .map((link) => ({
      scene_id: idByKey.get(link.from), target_scene_id: idByKey.get(link.to),
      hotspot_type: 'scene', label: FIXTURE_HOTSPOT_LABEL, text: null,
      yaw: 0, pitch: 0, display_order: plan.linkRows.findIndex((row) => row.from === link.from && row.to === link.to) + 1
    }));
  if (createdLinks.length) {
    const { error } = await sb.from('vr_hotspots').insert(createdLinks);
    if (error) fail('Local Supabase Guided link insert failed.');
    onProgress({ createdScenes, createdLinks: createdLinks.map((row) => [sceneKeyById.get(Number(row.scene_id)), sceneKeyById.get(Number(row.target_scene_id))]), walking: null });
  }
  const walking = await ensureWalkingSupabase(sb, geometry);
  onProgress({ createdScenes, createdLinks: createdLinks.map((row) => [sceneKeyById.get(Number(row.scene_id)), sceneKeyById.get(Number(row.target_scene_id))]), walking });
  return { createdScenes, createdLinks: createdLinks.map((row) => [sceneKeyById.get(Number(row.scene_id)), sceneKeyById.get(Number(row.target_scene_id))]), walking };
}

async function countsMysql() {
  const [rows] = await db.query(`SELECT
      (SELECT COUNT(*) FROM buildings) buildings,
      (SELECT COUNT(*) FROM campus_routes) campus_routes,
      (SELECT COUNT(*) FROM campus_route_steps) route_steps,
      (SELECT COUNT(*) FROM route_nodes) route_nodes,
      (SELECT COUNT(*) FROM route_edges) route_edges,
      (SELECT COUNT(*) FROM vr_scenes) vr_scenes,
      (SELECT COUNT(*) FROM vr_hotspots) vr_hotspots`);
  return rows[0];
}
async function countsSupabase(sb) {
  const rows = await Promise.all(['buildings','campus_routes','campus_route_steps','route_nodes','route_edges','vr_scenes','vr_hotspots']
    .map(async (table) => {
      const { count, error } = await sb.from(table).select('*', { count: 'exact', head: true });
      if (error) fail('Local Supabase final fixture count failed.');
      return [table === 'campus_route_steps' ? 'route_steps' : table, count];
    }));
  return Object.fromEntries(rows);
}

async function cleanupMysql(receipt) {
  const sceneKeys = receipt.mysql.createdScenes || [];
  if (sceneKeys.length) {
    const [rows] = await db.query('SELECT id,scene_key,description FROM vr_scenes WHERE scene_key IN (?)', [sceneKeys]);
    if (rows.some((row) => row.description !== FIXTURE_DESCRIPTION)) fail('A MySQL QA scene changed ownership before cleanup.');
    const ids = rows.map((row) => Number(row.id));
    if (ids.length) {
      const [references] = await db.query('SELECT COUNT(*) count FROM vr_hotspots WHERE scene_id IN (?) OR target_scene_id IN (?)', [ids, ids]);
      const inserted = new Set((receipt.mysql.createdLinks || []).map(([from, to]) => `${from}\u0000${to}`));
      if (Number(references[0].count) !== inserted.size) fail('Unexpected MySQL hotspot references block local QA cleanup.');
      await db.query('DELETE FROM vr_hotspots WHERE label = ? AND hotspot_type = \'scene\' AND scene_id IN (?)', [FIXTURE_HOTSPOT_LABEL, ids]);
      const [remaining] = await db.query('SELECT COUNT(*) count FROM vr_hotspots WHERE scene_id IN (?) OR target_scene_id IN (?)', [ids, ids]);
      if (Number(remaining[0].count) !== 0) fail('MySQL local QA scene references remain after link cleanup.');
      await db.query('DELETE FROM vr_scenes WHERE id IN (?) AND description = ?', [ids, FIXTURE_DESCRIPTION]);
    }
  }
  if (receipt.mysql.walking && receipt.mysql.walking.inserted) {
    const [rows] = await db.query('SELECT destination_building_id,path_geometry,distance_meters,walk_time_seconds FROM walking_routes WHERE destination_building_id = ?', [receipt.mysql.walking.destinationId]);
    if (rows.length !== 1) fail('MySQL local Walking fixture is missing during cleanup.');
    const geometry = Array.isArray(rows[0].path_geometry) ? rows[0].path_geometry : JSON.parse(rows[0].path_geometry);
    if (JSON.stringify(geometry) !== JSON.stringify(receipt.mysql.walking.geometry)) fail('MySQL Walking fixture changed before cleanup.');
    await db.query('DELETE FROM walking_routes WHERE destination_building_id = ?', [receipt.mysql.walking.destinationId]);
  }
}

async function cleanupSupabase(sb, receipt) {
  const sceneKeys = receipt.supabase.createdScenes || [];
  if (sceneKeys.length) {
    const { data: rows, error } = await sb.from('vr_scenes').select('id,scene_key,description').in('scene_key', sceneKeys);
    if (error || !Array.isArray(rows) || rows.some((row) => row.description !== FIXTURE_DESCRIPTION)) fail('A Supabase QA scene changed ownership before cleanup.');
    const ids = rows.map((row) => row.id);
    if (ids.length) {
      const { data: refs, error: refError } = await sb.from('vr_hotspots').select('id,scene_id,target_scene_id').or(`scene_id.in.(${ids.join(',')}),target_scene_id.in.(${ids.join(',')})`);
      if (refError || !Array.isArray(refs)) fail('Supabase QA scene reference check failed.');
      const inserted = new Set((receipt.supabase.createdLinks || []).map(([from, to]) => `${from}\u0000${to}`));
      const byId = new Map(rows.map((row) => [Number(row.id), row.scene_key]));
      const expectedPairs = new Set(refs.map((row) => `${byId.get(Number(row.scene_id))}\u0000${byId.get(Number(row.target_scene_id))}`));
      if (refs.length !== inserted.size || [...expectedPairs].some((pair) => !inserted.has(pair))) fail('Unexpected Supabase hotspot references block local QA cleanup.');
      const { error: deleteLinksError } = await sb.from('vr_hotspots').delete().in('id', refs.map((row) => row.id));
      if (deleteLinksError) fail('Supabase local QA link cleanup failed.');
      const { data: left, error: leftError } = await sb.from('vr_hotspots').select('id').or(`scene_id.in.(${ids.join(',')}),target_scene_id.in.(${ids.join(',')})`);
      if (leftError || !Array.isArray(left) || left.length) fail('Supabase local QA scene references remain after cleanup.');
      const { error: deleteScenesError } = await sb.from('vr_scenes').delete().in('id', ids);
      if (deleteScenesError) fail('Supabase local QA scene cleanup failed.');
    }
  }
  if (receipt.supabase.walking && receipt.supabase.walking.inserted) {
    const walking = receipt.supabase.walking;
    const { data: rows, error } = await sb.from('walking_routes').select('path_geometry,distance_meters,walk_time_seconds')
      .eq('destination_building_id', walking.destinationId);
    if (error || !Array.isArray(rows) || rows.length !== 1 ||
        JSON.stringify(rows[0].path_geometry) !== JSON.stringify(walking.geometry)) fail('Supabase local Walking fixture changed before cleanup.');
    const { error: deleteError } = await sb.from('walking_routes').delete().eq('destination_building_id', walking.destinationId);
    if (deleteError) fail('Supabase local Walking fixture cleanup failed.');
  }
}

async function main() {
  ensureLocalTargets();
  const sb = getSupabaseClient();
  if (process.argv.includes('--cleanup')) {
    if (!fs.existsSync(FIXTURE_RECEIPT)) fail('Local QA cleanup receipt is missing.');
    const receipt = JSON.parse(fs.readFileSync(FIXTURE_RECEIPT, 'utf8'));
    await cleanupMysql(receipt);
    await cleanupSupabase(sb, receipt);
    const [mysql, supabase] = await Promise.all([baselineMysql(), baselineSupabase(sb)]);
    if (!baselineMatches(mysql) || !baselineMatches(supabase)) fail('Local QA fixture baseline was not restored.');
    fs.unlinkSync(FIXTURE_RECEIPT);
    console.log('LOCAL-QA-FIXTURE CLEANUP OK: source seed restored on MySQL and Supabase.');
    return;
  }

  if (fs.existsSync(FIXTURE_RECEIPT)) fail('An earlier QA fixture receipt exists; clean it before setup.');
  const [mysqlBefore, supabaseBefore] = await Promise.all([baselineMysql(), baselineSupabase(sb)]);
  if (!baselineMatches(mysqlBefore) || !baselineMatches(supabaseBefore) ||
      JSON.stringify(mysqlBefore.counts) !== JSON.stringify(supabaseBefore.counts) ||
      JSON.stringify(mysqlBefore.nodes.map((row) => row.node_key).sort()) !== JSON.stringify(supabaseBefore.nodes.map((row) => row.node_key).sort())) {
    fail('Local MySQL and Supabase fixtures do not match the pinned source-seed baseline.');
  }
  const specs = selectedRouteSpecs();
  const plan = fixturePlan(specs, mysqlBefore.nodes);
  const geometry = routeGeometry(plan.nodeByKey);
  const receipt = {
    profile: SOURCE_SEED_PROFILE,
    mysql: { createdScenes: [], createdLinks: [], walking: null },
    supabase: { createdScenes: [], createdLinks: [], walking: null }
  };
  const saveReceipt = () => fs.writeFileSync(FIXTURE_RECEIPT, JSON.stringify(receipt));
  saveReceipt();
  await setupMysql(plan, geometry, (progress) => { receipt.mysql = progress; saveReceipt(); });
  await setupSupabase(sb, plan, geometry, (progress) => { receipt.supabase = progress; saveReceipt(); });
  const [mysqlCounts, supabaseCounts] = await Promise.all([countsMysql(), countsSupabase(sb)]);
  const expected = {
    buildings: 13, campus_routes: 4, route_steps: 16, route_nodes: 20, route_edges: 48,
    vr_scenes: 54, vr_hotspots: 111
  };
  const matches = (counts) => Object.entries(expected).every(([key, value]) => Number(counts[key]) === value);
  if (!matches(mysqlCounts) || !matches(supabaseCounts) ||
      JSON.stringify(Object.keys(expected).sort().map((key) => [key, Number(mysqlCounts[key])])) !==
      JSON.stringify(Object.keys(expected).sort().map((key) => [key, Number(supabaseCounts[key])]))) {
    fail('Local QA Guided fixture did not match its pinned post-setup counts.');
  }
  console.log(`LOCAL-QA-FIXTURE SETUP OK: 13 source buildings; ${plan.sceneRows.length} synthetic Guided scenes; ${plan.linkRows.length} scene links; MySQL/Supabase counts agree.`);
}

main().catch(() => {
  console.error('LOCAL-QA-FIXTURE FAILED: isolated fixture setup/cleanup did not pass.');
  process.exitCode = 1;
}).finally(async () => {
  try { await db.end(); } catch (_) {}
});
