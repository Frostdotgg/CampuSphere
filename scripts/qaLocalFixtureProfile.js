'use strict';

// Explicit expectations for the isolated Docker fixture. The production
// 25-building freeze remains in config/selectedDemoFreeze.js and is still the
// default profile for these probes.
const SOURCE_SEED_PROFILE = 'source-seed-13';
const SOURCE_SEED_BUILDINGS = Object.freeze([
  'Administration Building',
  'Auditorium',
  'Canteen / Cafeteria',
  'College of Arts and Sciences',
  'College of Computer Studies (CCS)',
  'College of Health Sciences (CHS)',
  'Engineering Building',
  'Green Building',
  'Gymnasium',
  'Information and Communications Technology Unit (ICTU)',
  'Library Building',
  'Main Academic Building',
  'Medical & Dental Clinic'
]);

const SOURCE_SEED_COUNTS = Object.freeze({
  buildings: 13,
  campus_routes: 4,
  route_steps: 16,
  route_nodes: 20,
  building_nodes: 13,
  route_edges: 48,
  reverse_pairs: 24,
  valid_geometries: 48,
  seeded_vr_scenes: 6,
  seeded_vr_hotspots: 15,
  qa_vr_scenes: 54,
  qa_vr_hotspots: 111,
  guided_scene_keys: 22,
  guided_source_hotspots: 45,
  guided_scene_links: 96
});

function isSourceSeedProfile() {
  return process.env.CAMPUSPHERE_QA_DATA_PROFILE === SOURCE_SEED_PROFILE;
}

function localGuidedRoutes(routes) {
  return isSourceSeedProfile()
    ? routes.filter((route) => route && route.destination_name === 'Library Building' &&
        route.destination_node_key === 'library')
    : routes;
}

function localGuidedFixtureRoutes() {
  const catalog = require('../config/guidedVrRoutes');
  return [
    ...localGuidedRoutes(catalog.GUIDED_VR_ROUTES),
    ...localGuidedRoutes(catalog.WALKING_GUIDED_VR_ROUTES),
    ...localGuidedRoutes(catalog.VEHICLE_EXIT_GUIDED_VR_ROUTES)
  ];
}

module.exports = {
  SOURCE_SEED_PROFILE,
  SOURCE_SEED_BUILDINGS,
  SOURCE_SEED_COUNTS,
  isSourceSeedProfile,
  localGuidedRoutes,
  localGuidedFixtureRoutes
};
