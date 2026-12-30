// Ashfall Express — PWA Offline Service Worker (v4.0)
const CACHE_NAME = 'ashfall-express-v10-6-vehicles-npc-look-hitreg-scope-m203-details';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './src/styles/hud.css',
  './src/main.js',
  './src/audio/AudioDirector.js',
  './src/world/LevelBuilder.js',
  './src/engine/EnemySystem.js',
  './src/engine/VfxSystem.js',
  './src/graphics/fireballFx.js',
  './src/graphics/photoGradePass.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/textures/sky_ashfall_volcano.jpg',
  './assets/textures/cloud_cumulus_real.png',
  './assets/textures/tex_industrial_fence.png',
  './assets/textures/tex_diamond_plate_albedo.jpg',
  './assets/textures/tex_diamond_plate_normal.jpg',
  './assets/sprites/viewmodel_rifle_gl.png',
  './assets/textures/tex_jersey_barrier.jpg',
  './assets/textures/tex_jersey_barrier_nrm.jpg',
  './assets/textures/tex_shipping_container.jpg',
  './assets/textures/tex_shipping_container_nrm.jpg',
  './assets/textures/tex_warehouse_facade.jpg',
  './assets/textures/tex_warehouse_facade_nrm.jpg',
  './assets/textures/tex_industrial_brick.jpg',
  './assets/textures/tex_industrial_brick_nrm.jpg',
  './assets/textures/tex_rail_ballast.jpg',
  './assets/textures/tex_old_wood_boards.jpg',
  './assets/textures/tex_rusty_riveted.jpg',
  './assets/textures/tex_corrugated_metal.jpg',
  './assets/textures/tex_steel_grating.jpg',
  './assets/textures/tex_basalt_cliff.jpg',
  './assets/textures/tex_trestle_timber.jpg',
  './assets/sprites/prop_coal_chute.png',
  './assets/sprites/prop_switch_tower.png',
  './assets/sprites/prop_steam_chimney.png',
  './assets/sprites/prop_fuel_pump.png',
  './assets/sprites/prop_rail_bumper.png',
  './assets/sprites/prop_rail_semaphore.png',
  './assets/sprites/prop_flak_crate.png',
  './assets/audio/sfx/sfx_explosion_heavy.wav',
  './assets/audio/sfx/sfx_crash_impact.wav',
  './assets/audio/sfx/sfx_glass_shatter.wav',
  './assets/audio/vo/vo_yell_1.wav',
  './assets/audio/vo/vo_yell_2.wav',
  './assets/audio/vo/vo_yell_3.wav',
  './assets/audio/vo/vo_yell_4.wav',
  './assets/textures/tree_oak_real.png',
  './assets/textures/tree_birch_real.png',
  './assets/textures/tree_willow_real.png',
  './assets/textures/tex_volcanic_asphalt.jpg',
  './assets/textures/tex_volcanic_asphalt_nrm.jpg',
  './assets/textures/tex_armored_steel.jpg',
  './assets/textures/tex_armored_steel_nrm.jpg',
  './assets/textures/tex_train_interior.jpg',
  './assets/textures/tex_train_interior_nrm.jpg',
  './assets/textures/tex_concrete_ruin.jpg',
  './assets/textures/tex_concrete_ruin_nrm.jpg',
  './assets/textures/tex_train_floor.jpg',
  './assets/textures/train_bulkhead_wall.jpg',
  './assets/textures/train_aisle_tread.jpg',
  './assets/textures/train_wainscot_wood.jpg',
  './assets/textures/train_ceiling_ribs.jpg',
  './assets/textures/train_rubber_floor.jpg',
  './assets/textures/vehicles/veh_police.jpg',
  './assets/textures/vehicles/veh_police_right.jpg',
  './assets/textures/vehicles/veh_rescue.jpg',
  './assets/textures/vehicles/veh_sedan.jpg',
  './assets/textures/vehicles/veh_fury_0.jpg',
  './assets/textures/vehicles/veh_fury_1.jpg',
  './assets/textures/vehicles/veh_fury_2.jpg',
  './assets/textures/vehicles/veh_fury_3.jpg',
  './assets/textures/vehicles/veh_fury_4.jpg',

  './assets/sprites/train_bulkhead_door.png',
  './assets/sprites/train_bench_seat.png',
  './assets/sprites/train_weapon_rack.png',
  './assets/sprites/train_map_table.png',
  './assets/sprites/train_cabin_lantern.png',
  './assets/sprites/train_window_frame.png',
  './assets/sprites/train_crew_locker.png',
  './assets/textures/tex_train_floor_nrm.jpg',
  './assets/sprites/enemy_rifle.png',
  './assets/sprites/enemy_smg.png',
  './assets/sprites/enemy_heavy.png',
  './assets/sprites/enemy_crouch.png',
  './assets/sprites/enemy_sprint.png',
  './assets/sprites/prop_wrecked_car.png',
  './assets/sprites/prop_fire_plume.jpg',
  './assets/sprites/viewmodel_pistol.png',
  './assets/sprites/viewmodel_shotgun.png',
  './assets/sprites/viewmodel_rifle.png',
  './assets/audio/sfx/sfx_explosion.wav',
  './assets/audio/sfx/sfx_pistol_hd.wav',
  './assets/audio/sfx/sfx_shotgun_hd.wav',
  './assets/audio/sfx/sfx_rifle_hd.wav',
  './assets/audio/sfx/sfx_metal_hit.wav',
  './assets/audio/sfx/sfx_step_walk.wav',
  './assets/audio/sfx/sfx_step_run.wav',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
    })
  );
});
