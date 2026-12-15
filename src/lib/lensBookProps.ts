import * as THREE from 'three';
import {
  createBusinessCardTexture,
  createLatteArtTexture,
} from './lensBookTextures';

/**
 * Builds all 4 procedural desk props in Three.js code:
 * 1. Cappuccino (ceramic cup + handle + saucer + latte art foam)
 * 2. Graphite pencil (hexagonal lacquered shaft + sharpened cedar cone + graphite + brass ferrule + eraser)
 * 3. Business cards stack (Ophtalmic Compagnie printed deck)
 * 4. Small succulent plant (matte pot + soil + 24 curved Fibonacci rosette leaves)
 */
export function buildDeskProps(): THREE.Group {
  const group = new THREE.Group();

  // ── 1. CAPPUCCINO (Top-Right of Desk) ──────────────────────────────────
  const coffeeGroup = new THREE.Group();
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: '#f2ede4',
    roughness: 0.22,
    metalness: 0.04,
  });

  // Saucer
  const saucerPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.42, 0),
    new THREE.Vector2(0.62, 0.04),
    new THREE.Vector2(0.7, 0.095),
    new THREE.Vector2(0.66, 0.105),
    new THREE.Vector2(0.36, 0.032),
    new THREE.Vector2(0, 0.032),
  ];
  const saucer = new THREE.Mesh(
    new THREE.LatheGeometry(saucerPoints, 48),
    ceramicMat
  );
  saucer.castShadow = true;
  saucer.receiveShadow = true;
  coffeeGroup.add(saucer);

  // Cup body
  const cupPoints = [
    new THREE.Vector2(0, 0.03),
    new THREE.Vector2(0.28, 0.03),
    new THREE.Vector2(0.4, 0.2),
    new THREE.Vector2(0.46, 0.48),
    new THREE.Vector2(0.43, 0.49),
    new THREE.Vector2(0.37, 0.2),
    new THREE.Vector2(0.25, 0.06),
    new THREE.Vector2(0, 0.06),
  ];
  const cup = new THREE.Mesh(
    new THREE.LatheGeometry(cupPoints, 48),
    ceramicMat
  );
  cup.castShadow = true;
  cup.receiveShadow = true;
  coffeeGroup.add(cup);

  // Cup handle
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.035, 14, 28, Math.PI * 1.15),
    ceramicMat
  );
  handle.position.set(0.44, 0.29, 0);
  handle.rotation.z = -Math.PI * 0.55;
  handle.castShadow = true;
  coffeeGroup.add(handle);

  // Latte art surface
  const foam = new THREE.Mesh(
    new THREE.CircleGeometry(0.415, 40),
    new THREE.MeshStandardMaterial({
      map: createLatteArtTexture(),
      roughness: 0.45,
      metalness: 0.02,
    })
  );
  foam.rotation.x = -Math.PI / 2;
  foam.position.y = 0.435;
  coffeeGroup.add(foam);

  coffeeGroup.position.set(2.92, 0.0, -1.08);
  coffeeGroup.rotation.y = -0.55;
  group.add(coffeeGroup);

  // ── 2. GRAPHITE PENCIL (Left of Book) ──────────────────────────────────
  const pencilGroup = new THREE.Group();
  const barrelLen = 1.65;
  const barrelMat = new THREE.MeshStandardMaterial({
    color: '#1b1a19',
    roughness: 0.35,
    metalness: 0.12,
  });
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, barrelLen, 6),
    barrelMat
  );
  barrel.castShadow = true;
  pencilGroup.add(barrel);

  // Sharpened wood cone
  const woodCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.042, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: '#d5b28a', roughness: 0.78 })
  );
  woodCone.position.y = barrelLen / 2 + 0.11;
  woodCone.castShadow = true;
  pencilGroup.add(woodCone);

  // Graphite tip
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.015, 0.075, 10),
    new THREE.MeshStandardMaterial({ color: '#1e1e22', roughness: 0.3, metalness: 0.35 })
  );
  tip.position.y = barrelLen / 2 + 0.19;
  pencilGroup.add(tip);

  // Brass ferrule
  const ferrule = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.13, 18),
    new THREE.MeshStandardMaterial({ color: '#c8a96e', roughness: 0.28, metalness: 0.82 })
  );
  ferrule.position.y = -barrelLen / 2 - 0.065;
  ferrule.castShadow = true;
  pencilGroup.add(ferrule);

  // Eraser
  const eraser = new THREE.Mesh(
    new THREE.CylinderGeometry(0.041, 0.041, 0.09, 18),
    new THREE.MeshStandardMaterial({ color: '#d9a49c', roughness: 0.85 })
  );
  eraser.position.y = -barrelLen / 2 - 0.155;
  pencilGroup.add(eraser);

  pencilGroup.rotation.z = Math.PI / 2;
  pencilGroup.rotation.y = 1.24;
  pencilGroup.position.set(-2.78, 0.044, 0.26);
  group.add(pencilGroup);

  // ── 3. BUSINESS CARDS STACK (Bottom-Left of Desk) ──────────────────────
  const cardsGroup = new THREE.Group();
  const cardTex = createBusinessCardTexture();
  const cardSideMat = new THREE.MeshStandardMaterial({ color: '#e8e2d7', roughness: 0.8 });
  const cardTopMat = new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.65 });

  // Lower deck
  for (let i = 0; i < 6; i++) {
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.012, 0.56),
      [cardSideMat, cardSideMat, cardTopMat, cardSideMat, cardSideMat, cardSideMat]
    );
    card.position.set(
      (Math.random() - 0.5) * 0.018,
      0.006 + i * 0.0125,
      (Math.random() - 0.5) * 0.015
    );
    card.rotation.y = (Math.random() - 0.5) * 0.04;
    card.castShadow = i === 5;
    card.receiveShadow = true;
    cardsGroup.add(card);
  }

  // Top fanned showcase card
  const topCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.012, 0.56),
    [cardSideMat, cardSideMat, cardTopMat, cardSideMat, cardSideMat, cardSideMat]
  );
  topCard.position.set(0.08, 0.085, 0.05);
  topCard.rotation.y = 0.24;
  topCard.castShadow = true;
  topCard.receiveShadow = true;
  cardsGroup.add(topCard);

  cardsGroup.position.set(-2.95, 0, 1.38);
  cardsGroup.rotation.y = 0.24;
  group.add(cardsGroup);

  // ── 4. SMALL SUCCULENT PLANT (Top-Left of Desk) ────────────────────────
  const plantGroup = new THREE.Group();

  // Matte charcoal-stone ceramic pot
  const potPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.32, 0),
    new THREE.Vector2(0.41, 0.54),
    new THREE.Vector2(0.37, 0.56),
    new THREE.Vector2(0.34, 0.48),
    new THREE.Vector2(0, 0.48),
  ];
  const pot = new THREE.Mesh(
    new THREE.LatheGeometry(potPoints, 36),
    new THREE.MeshStandardMaterial({
      color: '#252423',
      roughness: 0.78,
      metalness: 0.06,
    })
  );
  pot.castShadow = true;
  pot.receiveShadow = true;
  plantGroup.add(pot);

  // Dark soil
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.34, 0.04, 24),
    new THREE.MeshStandardMaterial({ color: '#1b1714', roughness: 0.95 })
  );
  soil.position.y = 0.48;
  plantGroup.add(soil);

  // 24 Sculpted Fibonacci rosette succulent petals
  const leafGeo = new THREE.SphereGeometry(0.14, 14, 10);
  leafGeo.scale(0.75, 0.34, 1.45);
  const goldenAngle = 2.39996;
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const angle = i * goldenAngle;
    const radius = 0.04 + t * 0.24;
    const leafMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(0.36 - t * 0.04, 0.26, 0.28 + (1 - t) * 0.14),
      roughness: 0.55,
      metalness: 0.03,
    });
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    const scale = 0.5 + t * 0.75;
    leaf.scale.setScalar(scale);
    leaf.position.set(
      Math.cos(angle) * radius,
      0.55 + (1 - t) * 0.16,
      Math.sin(angle) * radius
    );
    leaf.rotation.y = -angle + Math.PI / 2;
    leaf.rotation.x = 0.28 + t * 0.62;
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    plantGroup.add(leaf);
  }

  plantGroup.position.set(-2.95, 0, -1.22);
  group.add(plantGroup);

  return group;
}
