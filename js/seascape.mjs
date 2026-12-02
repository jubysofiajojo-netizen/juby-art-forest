import * as THREE from 'three';

function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const len2 = dx * dx + dz * dz;
  if (!len2) return Math.hypot(px - ax, pz - az);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / len2));
  return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
}

// Deterministic pseudo-random helper in [0, 1)
function rand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function createSeascape(scene, locations) {
  const materials = new Map();
  const mat = (c, extra = {}) => {
    const key = c + JSON.stringify(extra);
    if (!materials.has(key)) {
      materials.set(key, new THREE.MeshStandardMaterial({ color: c, roughness: 0.88, flatShading: true, ...extra }));
    }
    return materials.get(key);
  };
  const add = (p, geo, m, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
    return o;
  };

  // Forest & foliage palette
  const moss = mat('#98bc82');
  const meadow = mat('#aecb92');
  const pineDark = mat('#3f6b53');
  const pine = mat('#528164');
  const pineLight = mat('#6e9d79');
  const leaf = mat('#7eab71');
  const leafBright = mat('#99bd79');
  const goldLeaf = mat('#dbb96c');
  const blossom = mat('#e6bacf');
  const trunk = mat('#8b6d52');
  const trunkDark = mat('#6d5440');
  const rock = mat('#9ca69b');
  const cream = mat('#f2ebd6');

  // Animal palette
  const deerTan = mat('#c89262');
  const deerLight = mat('#f0dfc8');
  const deerHorn = mat('#6c4e38');
  const bunnyWhite = mat('#fffaf2');
  const bunnyCream = mat('#eddcc8');
  const bunnyGray = mat('#cfc9c2');
  const bunnyPink = mat('#e9a9b5');
  const foxOrange = mat('#d9723c');
  const eyeDark = mat('#2a2523');

  const landGroups = [...locations.values()];
  const routeScale = Math.max(
    1,
    (Math.max(...landGroups.map(g => Math.hypot(g.position.x, g.position.z) + g.userData.radius)) + 5) / 36
  );

  // Build bridge corridors so groves and animals never block walkways or castle entrances
  const centerNode = locations.get('center');
  const courseNodes = [...locations.entries()].filter(([id]) => id !== 'center').map(([, g]) => g);
  const corridors = [];
  for (let i = 0; i < courseNodes.length; i++) {
    const a = courseNodes[i], b = courseNodes[(i + 1) % courseNodes.length];
    if (a && b && a !== b) corridors.push([a.position.x, a.position.z, b.position.x, b.position.z]);
  }
  if (centerNode) {
    for (const c of courseNodes) corridors.push([centerNode.position.x, centerNode.position.z, c.position.x, c.position.z]);
  }

  const isClear = (x, z, pad = 2.6, bridgePad = 2.0) => {
    if (landGroups.some(g => Math.hypot(x - g.position.x, z - g.position.z) < g.userData.radius + pad)) return false;
    if (corridors.some(([ax, az, bx, bz]) => distToSegment(x, z, ax, az, bx, bz) < bridgePad)) return false;
    return true;
  };

  const forest = new THREE.Group();
  forest.name = 'distant-forest';
  scene.add(forest);

  let mountains = 0;
  let trees = 0;

  const plantTree = (tx, tz, baseY, style, scale = 1, rotY = 0) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(tx, baseY, tz);
    tGroup.rotation.y = rotY;
    tGroup.scale.setScalar(scale);
    forest.add(tGroup);

    if (style === 'pine') {
      add(tGroup, new THREE.CylinderGeometry(0.14, 0.23, 1.5, 6), trunkDark, 0, 0.75, 0);
      add(tGroup, new THREE.ConeGeometry(1.12, 2.5, 7), pineDark, 0, 2.2, 0);
      add(tGroup, new THREE.ConeGeometry(0.84, 1.95, 7), pine, 0, 3.2, 0);
      add(tGroup, new THREE.ConeGeometry(0.52, 1.35, 7), pineLight, 0, 4.05, 0);
    } else if (style === 'oak') {
      add(tGroup, new THREE.CylinderGeometry(0.16, 0.25, 1.55, 6), trunk, 0, 0.78, 0);
      const c1 = add(tGroup, new THREE.IcosahedronGeometry(1.15, 1), leaf, 0, 2.35, 0);
      c1.scale.set(1.1, 1.05, 1.1);
      add(tGroup, new THREE.IcosahedronGeometry(0.75, 1), leafBright, 0.52, 2.05, 0.28);
      add(tGroup, new THREE.IcosahedronGeometry(0.65, 1), pineLight, -0.48, 2.1, -0.25);
    } else if (style === 'autumn') {
      add(tGroup, new THREE.CylinderGeometry(0.13, 0.2, 1.4, 6), trunk, 0, 0.7, 0);
      const c2 = add(tGroup, new THREE.IcosahedronGeometry(0.98, 1), goldLeaf, 0, 2.15, 0);
      c2.scale.set(1.12, 1.0, 1.05);
      add(tGroup, new THREE.IcosahedronGeometry(0.62, 1), leafBright, -0.4, 1.95, 0.3);
    } else if (style === 'blossom') {
      add(tGroup, new THREE.CylinderGeometry(0.12, 0.19, 1.35, 6), trunkDark, 0, 0.68, 0);
      const c3 = add(tGroup, new THREE.IcosahedronGeometry(0.92, 1), blossom, 0, 2.1, 0);
      c3.scale.set(1.15, 0.9, 1.15);
      add(tGroup, new THREE.IcosahedronGeometry(0.55, 1), cream, 0.42, 1.9, -0.22);
    } else {
      // Low forest shrub / sapling
      add(tGroup, new THREE.IcosahedronGeometry(0.68, 1), moss, 0, 0.55, 0);
      add(tGroup, new THREE.IcosahedronGeometry(0.45, 1), leafBright, 0.35, 0.42, 0.22);
    }
    trees++;
  };

  // 1. Distant forested hills with dense groves on slopes
  const hillCenters = [
    [38, -46, 15, 1.5, 0.65],
    [-50, -8, 17, 0.65, 1.7],
    [55, 24, 14, 0.7, 1.5],
    [-36, -42, 13, 1.2, 0.8],
    [12, -52, 15, 1.4, 0.7],
    [-16, 48, 16, 1.5, 0.65]
  ];
  for (const [hi, [x, z, r, sx, sz]] of hillCenters.entries()) {
    const lx = x * routeScale, lz = z * routeScale;
    const hill = add(forest, new THREE.CylinderGeometry(r, r * 1.18, 2.8, 12), meadow, lx, -0.35, lz);
    hill.scale.set(sx * routeScale, 1, sz * routeScale);
    for (let i = 0; i < 3; i++) {
      const mx = lx + Math.sin(i * 2.2) * r * 0.46 * sx;
      const mz = lz + Math.cos(i * 2.2) * r * 0.34 * sz;
      const h = 4.2 + (i % 3) * 1.8;
      add(forest, new THREE.ConeGeometry(2.8 + (i % 2), h, 7), moss, mx, 0.9 + h / 2, mz);
      add(forest, new THREE.ConeGeometry(1.2, 1.6, 7), cream, mx, 0.9 + h - 0.55, mz);
      mountains++;
    }
    // 2 tight groves per hill
    for (let gIdx = 0; gIdx < 2; gIdx++) {
      const gx = lx + (gIdx === 0 ? -0.35 : 0.38) * r * sx;
      const gz = lz + (gIdx === 0 ? 0.25 : -0.28) * r * sz;
      const groveStyle = (hi + gIdx) % 2 === 0 ? 'pine' : 'oak';
      for (let t = 0; t < 9; t++) {
        const s = hi * 30 + gIdx * 11 + t;
        const a = rand(s * 1.3) * Math.PI * 2;
        const d = t === 0 ? 0 : 0.9 + rand(s * 2.7) * 3.8;
        const tx = gx + Math.cos(a) * d, tz = gz + Math.sin(a) * d;
        if (isClear(tx, tz, 2.4, 1.8)) {
          const scale = t < 2 ? 1.45 + rand(s * 3.1) * 0.45 : 0.65 + rand(s * 4.2) * 0.65;
          const st = t > 6 ? 'shrub' : groveStyle;
          plantTree(tx, tz, 0.95, st, scale, rand(s * 5.5) * Math.PI * 2);
        }
      }
    }
  }

  // 2. Natural clumped forest groves (big mother trees surrounded by smaller trees & shrubs, leaving clearings)
  const groveAnchors = [
    [-33, -24, 'pine'], [-14, -34, 'oak'], [14, -32, 'pine'], [32, -23, 'autumn'],
    [-38, 1, 'oak'], [-35, 22, 'pine'], [-22, 38, 'blossom'], [0, 40, 'pine'],
    [22, 38, 'oak'], [38, 24, 'pine'], [40, -1, 'autumn'], [-12, -14, 'pine'],
    [13, -15, 'blossom'], [-15, 12, 'oak'], [16, 13, 'pine'], [1, 18, 'oak'],
    [-27, -2, 'pine'], [27, 2, 'oak'], [-7, 30, 'autumn'], [28, -34, 'pine'],
    [-28, 30, 'pine'], [42, -16, 'oak'], [-44, 14, 'pine'], [8, -42, 'oak']
  ];

  groveAnchors.forEach(([ax, az, primaryStyle], gi) => {
    const cx = ax * routeScale, cz = az * routeScale;
    const count = 8 + (gi % 6); // 8 to 13 tightly clustered trees per grove
    for (let t = 0; t < count; t++) {
      const seed = gi * 100 + t + 7;
      const angle = rand(seed * 1.7) * Math.PI * 2;
      // Tight clustering: giant trees near center, smaller saplings & shrubs tucked closely around
      const dist = t < 2 ? rand(seed * 2.1) * 1.1 : 1.05 + Math.pow(rand(seed * 2.9), 0.75) * 4.2;
      const tx = cx + Math.cos(angle) * dist;
      const tz = cz + Math.sin(angle) * dist;
      if (!isClear(tx, tz, 2.5, 2.0)) continue;

      let scale, style = primaryStyle;
      if (t < 2) {
        scale = 1.42 + rand(seed * 3.3) * 0.45; // Tall hero trees
      } else if (t < count - 3) {
        scale = 0.8 + rand(seed * 3.9) * 0.48; // Medium companions
        if (t % 4 === 0) style = gi % 2 === 0 ? 'autumn' : 'blossom';
      } else {
        scale = 0.48 + rand(seed * 4.7) * 0.35; // Young saplings / understory shrubs
        if (t % 2 === 0) style = 'shrub';
      }
      plantTree(tx, tz, -1.25, style, scale, rand(seed * 6.1) * Math.PI * 2);
    }

    // Add a mossy boulder near some groves
    const rx = cx + (rand(gi * 19) - 0.5) * 3.5;
    const rz = cz + (rand(gi * 23) - 0.5) * 3.5;
    if (gi % 2 === 0 && isClear(rx, rz, 2.3, 1.8)) {
      const b = add(forest, new THREE.DodecahedronGeometry(0.45 + rand(gi * 29) * 0.35, 0), rock, rx, -1.05, rz);
      b.scale.set(1.25, 0.75, 1.0);
    }
  });

  // 3. Cute forest animals (deer, bunnies, foxes) in sunlit forest clearings
  const animals = [];

  function spawnDeer(x, z, rotY, hasAntlers, phase) {
    const g = new THREE.Group();
    g.position.set(x, -1.25, z);
    g.rotation.y = rotY;
    scene.add(g);

    // Body
    add(g, new THREE.BoxGeometry(0.56, 0.46, 1.05), deerTan, 0, 0.76, 0);
    add(g, new THREE.BoxGeometry(0.46, 0.22, 0.85), deerLight, 0, 0.62, 0);
    // Legs
    for (const [lx, lz] of [[-0.18, 0.36], [0.18, 0.36], [-0.18, -0.36], [0.18, -0.36]]) {
      add(g, new THREE.CylinderGeometry(0.055, 0.045, 0.62, 6), deerTan, lx, 0.31, lz);
    }
    // Tail
    add(g, new THREE.SphereGeometry(0.11, 7, 6), deerLight, 0, 0.9, -0.56);

    // Head & neck pivot for gentle grazing / looking around
    const neck = new THREE.Group();
    neck.position.set(0, 0.88, 0.42);
    g.add(neck);
    add(neck, new THREE.CylinderGeometry(0.11, 0.14, 0.46, 7), deerTan, 0, 0.2, 0.06).rotation.x = 0.22;
    add(neck, new THREE.BoxGeometry(0.28, 0.26, 0.38), deerTan, 0, 0.46, 0.18);
    add(neck, new THREE.BoxGeometry(0.18, 0.15, 0.16), deerLight, 0, 0.4, 0.38);
    add(neck, new THREE.SphereGeometry(0.05, 6, 5), eyeDark, 0, 0.45, 0.47);
    for (const sx of [-1, 1]) {
      add(neck, new THREE.SphereGeometry(0.035, 6, 5), eyeDark, sx * 0.13, 0.5, 0.27);
      const ear = add(neck, new THREE.BoxGeometry(0.08, 0.2, 0.06), deerTan, sx * 0.16, 0.64, 0.08);
      ear.rotation.z = -sx * 0.45;
      if (hasAntlers) {
        add(neck, new THREE.CylinderGeometry(0.025, 0.03, 0.34, 5), deerHorn, sx * 0.09, 0.74, 0.12).rotation.z = -sx * 0.25;
        add(neck, new THREE.CylinderGeometry(0.018, 0.02, 0.18, 5), deerHorn, sx * 0.18, 0.8, 0.15).rotation.z = -sx * 0.65;
      }
    }
    animals.push({ kind: 'deer', g, head: neck, baseY: -1.25, phase });
  }

  function spawnBunny(x, z, rotY, colorMat, scale, phase) {
    const g = new THREE.Group();
    g.position.set(x, -1.25, z);
    g.rotation.y = rotY;
    g.scale.setScalar(scale);
    scene.add(g);

    // Chubby body & head
    const body = add(g, new THREE.SphereGeometry(0.24, 9, 8), colorMat, 0, 0.22, 0);
    body.scale.set(0.95, 0.9, 1.15);
    add(g, new THREE.SphereGeometry(0.18, 9, 8), colorMat, 0, 0.4, 0.16);
    add(g, new THREE.SphereGeometry(0.09, 7, 6), bunnyWhite, 0, 0.2, -0.26); // Fluffy tail
    add(g, new THREE.SphereGeometry(0.03, 6, 5), bunnyPink, 0, 0.4, 0.34); // Nose
    for (const sx of [-1, 1]) {
      add(g, new THREE.SphereGeometry(0.025, 6, 5), eyeDark, sx * 0.08, 0.44, 0.29);
      const ear = add(g, new THREE.CylinderGeometry(0.035, 0.045, 0.26, 6), colorMat, sx * 0.07, 0.62, 0.12);
      ear.rotation.z = -sx * 0.14;
      ear.rotation.x = -0.1;
    }
    animals.push({ kind: 'bunny', g, baseY: -1.25, phase });
  }

  function spawnFox(x, z, rotY, phase) {
    const g = new THREE.Group();
    g.position.set(x, -1.25, z);
    g.rotation.y = rotY;
    scene.add(g);

    add(g, new THREE.BoxGeometry(0.34, 0.28, 0.62), foxOrange, 0, 0.34, 0);
    add(g, new THREE.BoxGeometry(0.26, 0.14, 0.4), bunnyWhite, 0, 0.24, 0.12);
    for (const [lx, lz] of [[-0.1, 0.2], [0.1, 0.2], [-0.1, -0.2], [0.1, -0.2]]) {
      add(g, new THREE.CylinderGeometry(0.038, 0.035, 0.24, 6), trunkDark, lx, 0.12, lz);
    }
    // Head
    add(g, new THREE.BoxGeometry(0.26, 0.22, 0.28), foxOrange, 0, 0.5, 0.34);
    add(g, new THREE.ConeGeometry(0.09, 0.18, 6), foxOrange, 0, 0.46, 0.53).rotation.x = Math.PI / 2;
    for (const sx of [-1, 1]) {
      add(g, new THREE.ConeGeometry(0.06, 0.14, 4), foxOrange, sx * 0.09, 0.67, 0.3);
      add(g, new THREE.SphereGeometry(0.024, 6, 5), eyeDark, sx * 0.08, 0.53, 0.47);
    }
    // Fluffy tail
    const tail = add(g, new THREE.ConeGeometry(0.11, 0.46, 7), foxOrange, 0, 0.42, -0.45);
    tail.rotation.x = -1.1;
    add(g, new THREE.SphereGeometry(0.09, 7, 6), bunnyWhite, 0, 0.52, -0.64);
    animals.push({ kind: 'fox', g, baseY: -1.25, phase });
  }

  // Place cute animals in clearings near castles and groves
  const deerSpots = [
    [-11, -18, 0.6, true], [12, -19, -0.8, false], [-22, 2, 1.2, true],
    [22, -4, -1.1, false], [-6, 22, 0.3, true], [17, 22, -2.1, false]
  ];
  deerSpots.forEach(([x, z, rot, antlers], idx) => {
    const px = x * routeScale, pz = z * routeScale;
    if (isClear(px, pz, 1.8, 1.5)) spawnDeer(px, pz, rot, antlers, idx * 1.1);
  });

  const bunnySpots = [
    [-9, -6, 0.4, bunnyWhite, 1.05], [-8.2, -6.5, -0.5, bunnyCream, 0.88],
    [9, -7, -0.9, bunnyWhite, 1.0], [10, -6.4, 2.1, bunnyGray, 0.85],
    [-16, 17, 0.8, bunnyCream, 1.05], [-15.3, 17.7, -1.2, bunnyWhite, 0.9],
    [15, 16, -0.6, bunnyWhite, 1.0], [2, -13, 0.2, bunnyGray, 0.95],
    [-2, 13, 2.4, bunnyWhite, 1.05], [21, 7, -1.5, bunnyCream, 0.95]
  ];
  bunnySpots.forEach(([x, z, rot, col, sc], idx) => {
    const px = x * routeScale, pz = z * routeScale;
    if (isClear(px, pz, 1.5, 1.2)) spawnBunny(px, pz, rot, col, sc, idx * 0.85);
  });

  const foxSpots = [
    [-29, -12, 0.5], [29, -11, -0.8], [-18, -26, 1.4], [19, 27, -2.3]
  ];
  foxSpots.forEach(([x, z, rot], idx) => {
    const px = x * routeScale, pz = z * routeScale;
    if (isClear(px, pz, 1.8, 1.5)) spawnFox(px, pz, rot, idx * 1.4);
  });

  // 4. Soft forest mist / clouds above canopy
  const cloudMaterial = new THREE.MeshStandardMaterial({
    color: '#fffcf2',
    roughness: 1,
    transparent: true,
    opacity: 0.74,
    depthWrite: false
  });
  const clouds = [];
  const cloudHeights = [10, 17, 23, 13, 20, 27, 15, 24, 12, 18, 28, 16];
  const cloudRadius = Math.max(...landGroups.map(g => Math.hypot(g.position.x, g.position.z) + g.userData.radius)) + 5;
  for (let i = 0; i < 12; i++) {
    const angle = (i + 0.23) * Math.PI / 6;
    const radius = cloudRadius + (i % 3) * 3;
    const g = new THREE.Group();
    const base = new THREE.Vector3(Math.cos(angle) * radius, cloudHeights[i], Math.sin(angle) * radius);
    g.name = 'sky-cloud-' + i;
    g.position.copy(base);
    g.scale.setScalar(0.78 + (i % 4) * 0.14);
    scene.add(g);
    for (const [x, y, r] of [[-1.1, 0, 0.8], [0, 0.3, 1.2], [1.2, 0, 0.85], [0.5, -0.2, 1.0]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 7), cloudMaterial);
      m.position.set(x, y, 0);
      m.scale.set(1.3, 0.65, 0.7);
      g.add(m);
    }
    clouds.push({ g, base, phase: angle });
  }

  // 5. Forest fireflies / sunlit pollen orbs drifting gently among the groves
  const fireflyMat = new THREE.MeshBasicMaterial({ color: '#f9f0a6', transparent: true, opacity: 0.78 });
  const fireflies = [];
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const rad = (13 + (i % 5) * 6.5) * routeScale;
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), fireflyMat);
    const baseY = 0.5 + (i % 4) * 0.65;
    orb.position.set(Math.cos(angle) * rad, baseY, Math.sin(angle) * rad);
    scene.add(orb);
    fireflies.push({ orb, rad, angle, baseY, speed: 0.025 + (i % 3) * 0.01, phase: i * 0.7 });
  }

  let time = 0;
  function update(dt) {
    time += dt;
    for (const f of fireflies) {
      const a = f.angle + time * f.speed;
      f.orb.position.set(
        Math.cos(a) * f.rad,
        f.baseY + Math.sin(time * 1.8 + f.phase) * 0.42,
        Math.sin(a) * f.rad
      );
      f.orb.scale.setScalar(0.75 + Math.sin(time * 3 + f.phase) * 0.32);
    }
    for (const a of animals) {
      if (a.kind === 'bunny') {
        const hop = Math.max(0, Math.sin(time * 3.2 + a.phase));
        a.g.position.y = a.baseY + Math.pow(hop, 2) * 0.22;
      } else if (a.kind === 'deer' && a.head) {
        a.head.rotation.x = Math.max(0, Math.sin(time * 0.9 + a.phase)) * 0.38;
        a.head.rotation.y = Math.sin(time * 0.6 + a.phase) * 0.2;
      } else if (a.kind === 'fox') {
        a.g.rotation.y += Math.sin(time * 0.7 + a.phase) * 0.002;
      }
    }
    for (const c of clouds) {
      c.g.position.x = c.base.x + Math.sin(time * 0.025 + c.phase) * 1.6;
      c.g.position.z = c.base.z + Math.cos(time * 0.018 + c.phase) * 1.3;
      c.g.position.y = c.base.y + Math.sin(time * 0.012 + c.phase) * 0.25;
    }
  }

  update(0);
  return {
    update,
    setLighting(v) {
      fireflyMat.opacity = v === 'night' ? 0.95 : v === 'dusk' ? 0.85 : 0.5;
    },
    snapshot() {
      return {
        waves: 0,
        wavePhase: time,
        boats: [],
        fireflies: fireflies.length,
        animals: animals.length,
        clouds: clouds.map(c => c.g.position.toArray()),
        mountains,
        trees,
        boatObstructions: 0,
        lighthouse: { beams: 0, angle: 0 }
      };
    }
  };
}
