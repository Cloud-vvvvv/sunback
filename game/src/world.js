// SUNBACK world data + pure logic. Shared by the browser game and node tests.
// The sun is on your back: the world only wakes where you carry it.
(function (root) {
  'use strict';
  var WORLD = 420; // world is WORLD x WORLD metres, centred on 0,0

  // Deterministic RNG so every player (and every screenshot) sees the same world.
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Terrain height: rolling hills, a lake basin in the south-west, a rim of
  // mountains at the edge so the world reads as one enclosed vale.
  function heightAt(x, z) {
    var h = 3.2 * Math.sin(x * 0.021 + 1.7) * Math.cos(z * 0.017 - 0.6)
      + 1.8 * Math.sin(x * 0.043 - z * 0.031)
      + 0.7 * Math.sin(x * 0.11 + z * 0.09);
    var dl = Math.hypot(x + 105, z - 95); // lake basin
    h -= 7.5 * Math.exp(-(dl * dl) / (2 * 52 * 52));
    var dm = Math.hypot(x - 120, z + 110); // high meadow shoulder
    h += 6.0 * Math.exp(-(dm * dm) / (2 * 70 * 70));
    var edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge > 175) h += (edge - 175) * 0.55; // mountain rim
    return h;
  }
  var WATER_Y = -2.6;

  // 12 hand-named valleys. Each holds one dawn beacon: carry the sun to it
  // and wake it. Wake all 12 before your sun burns down to win.
  var VALLEYS = [
    { name: 'Firstlight Hollow', x: 0, z: 150, hue: 0.09 },
    { name: 'Pinefall Reach', x: -130, z: 120, hue: 0.33 },
    { name: 'Glassmere Shore', x: -105, z: 40, hue: 0.55 },
    { name: 'Emberwick', x: -145, z: -45, hue: 0.02 },
    { name: 'Thawmarket', x: -60, z: -95, hue: 0.12 },
    { name: 'Lowbell Fields', x: 25, z: -140, hue: 0.16 },
    { name: 'Stonecrown', x: 120, z: -110, hue: 0.75 },
    { name: 'Windharp Rise', x: 150, z: -20, hue: 0.48 },
    { name: 'Mothlight Grove', x: 135, z: 75, hue: 0.85 },
    { name: 'Amberford', x: 70, z: 130, hue: 0.07 },
    { name: 'Frostgate Pass', x: -25, z: -35, hue: 0.6 },
    { name: 'The Last Hearth', x: 55, z: 25, hue: 0.0 }
  ];

  // 36 hand-named landmarks (3 per valley): towers, arches, statues, mills.
  var LANDMARK_KINDS = ['tower', 'arch', 'statue', 'mill', 'shrine', 'bridge'];
  var LANDMARK_NAMES = [
    'Bell Tower of Dawn', 'The Listening Arch', 'Old Keeper Statue', 'Pinefall Mill',
    'Shrine of First Thaw', 'Glassmere Bridge', 'Emberwick Kiln', 'The Sun Dial',
    'Thawmarket Hall', 'Lowbell Chapel', 'Stonecrown Keep', 'Windharp Stones',
    'Mothlight Lantern Tree', 'Amberford Crossing', 'Frostgate Teeth', 'Hearthstone',
    'The Cartwright Yard', 'Frozen Falls', 'Mirror Lake Pier', 'The Seed Vault',
    'Wolfstone Circle', 'The Kite Field', 'Salt Pan Terraces', 'The Beekeeper Rows',
    'Owl Roost', 'The Pilgrim Stairs', 'Cinder Hollow', 'The Rope Ferry',
    'Granary of Embers', 'The Cloud Catcher', 'Thimble Falls', 'The Long Table',
    'Raven Perch', 'The Meltwater Gate', 'Sister Pines', 'The Final Lantern'
  ];
  function buildLandmarks() {
    var rand = rng(20261225), out = [];
    for (var i = 0; i < 36; i++) {
      var v = VALLEYS[i % 12];
      var a = rand() * Math.PI * 2, d = 18 + rand() * 34;
      var x = clamp(v.x + Math.cos(a) * d, -185, 185);
      var z = clamp(v.z + Math.sin(a) * d, -185, 185);
      out.push({
        id: i, name: LANDMARK_NAMES[i], kind: LANDMARK_KINDS[i % 6],
        valley: i % 12, x: x, z: z, y: heightAt(x, z)
      });
    }
    return out;
  }

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  // 96 dawn contracts, generated from hand-written templates (counted as
  // generated, never as hand-made): carry a parcel of light from one
  // landmark to another before the sun dims too far.
  var GOODS = ['a jar of dawn', 'warm seeds', 'a thawed letter', 'ember honey',
    'a singing kettle', 'first blossoms', 'a clock that ticks again',
    'meltwater wine', 'a kite for spring wind', 'bees in a warm box',
    'a map of unfrozen roads', 'bread still steaming'];
  function buildContracts(landmarks) {
    var rand = rng(777001), out = [];
    for (var i = 0; i < 96; i++) {
      var from = Math.floor(rand() * 36), to = Math.floor(rand() * 36);
      if (to === from) to = (to + 7) % 36;
      var a = landmarks[from], b = landmarks[to];
      var dist = Math.hypot(a.x - b.x, a.z - b.z);
      out.push({
        id: i, from: from, to: to, goods: GOODS[i % 12],
        dist: Math.round(dist), reward: 4 + Math.round(dist / 22),
        text: 'Carry ' + GOODS[i % 12] + ' from ' + a.name + ' to ' + b.name
      });
    }
    return out;
  }

  // Sun model: radius grows with shards, burns down over time in Story mode.
  function sunRadius(shards, onCart) {
    return 46 + Math.min(30, shards * 1.6) + (onCart ? 10 : 0);
  }
  // 0 = deep frozen, 1 = fully awake spring. Smooth edge so the thaw
  // frontier is a visible ring the player pushes across the world.
  function thawAt(dist, radius) {
    if (dist <= radius * 0.72) return 1;
    if (dist >= radius) return 0;
    var t = (dist - radius * 0.72) / (radius * 0.28);
    return 1 - t * t * (3 - 2 * t);
  }
  // Standing still scorches the ground: a ring of gold, then ash. Moving
  // is the game; camping one valley cannot win.
  function scorchRate(speed) { return speed < 0.6 ? 1 : speed < 3 ? 0.25 : -0.6; }

  var ACHIEVEMENTS = [
    'First Dawn', 'Three Valleys Awake', 'Half the World Thawed',
    'Cartwright', 'Shard Collector', 'Contract Runner', 'Lake Walker',
    'Mountain Rim', 'No Scorch', 'Speed of Spring', 'All Twelve', 'Free Roamer'
  ];

  var api = {
    WORLD: WORLD, WATER_Y: WATER_Y, VALLEYS: VALLEYS,
    LANDMARK_NAMES: LANDMARK_NAMES, GOODS: GOODS, ACHIEVEMENTS: ACHIEVEMENTS,
    rng: rng, heightAt: heightAt, clamp: clamp,
    buildLandmarks: buildLandmarks, buildContracts: buildContracts,
    sunRadius: sunRadius, thawAt: thawAt, scorchRate: scorchRate
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SUNBACK = api;
})(typeof window !== 'undefined' ? window : globalThis);
