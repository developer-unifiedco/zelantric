import * as THREE from "three";
import { type Motion, prints, wheelSlot } from "./fan";

function cardGeometry() {
  const bevel = 0.012;
  const x = 9 / 32 - bevel;
  const y = 0.5 - bevel;
  const r = 0.022;
  const path = new THREE.Shape();
  path.moveTo(-x, -y + r);
  path.quadraticCurveTo(-x, -y, -x + r, -y);
  path.lineTo(x - r, -y);
  path.quadraticCurveTo(x, -y, x, -y + r);
  path.lineTo(x, y - r);
  path.quadraticCurveTo(x, y, x - r, y);
  path.lineTo(-x + r, y);
  path.quadraticCurveTo(-x, y, -x, y - r);
  path.closePath();
  const geometry = new THREE.ExtrudeGeometry(path, {
    depth: 0.021, bevelSize: bevel, bevelThickness: bevel,
    bevelSegments: 4, curveSegments: 6,
  });
  geometry.center();
  const { uv, position } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, position.getX(i) / (2 * x) + 0.5, position.getY(i) / (2 * y) + 0.5);
  }
  return geometry;
}

function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x303849);
  const panel = new THREE.PlaneGeometry();
  const lights = [
    [3, 1.7, 0.3, 0.34, 3.4, 5],
    [3, -1.2, 1.4, 0.18, 3.5, 4],
    [0.4, 3, -0.3, 4, 0.55, 3],
    [-3, 0.3, -0.6, 0.29, 1.8, 3],
    [-1.5, 3, -0.6, 1.5, 0.4, 3],
    [-1.7, -3, -0.65, 1.2, 0.35, 3],
    [-1, -3, 0, 3, 0.28, 2],
  ].map(([x, y, z, width, height, power]) => {
    const material = new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false, color: x > 0 ? 0xffebd7 : 0xd4daed });
    material.color.multiplyScalar(power);
    const strip = new THREE.Mesh(panel, material);
    strip.position.set(x, y, z);
    strip.scale.set(width, height, 1);
    strip.lookAt(0, 0, 0);
    room.add(strip);
    return material;
  });
  const generator = new THREE.PMREMGenerator(renderer);
  const environment = generator.fromScene(room, 0.06, 0.1, 12, { size: 128 });
  generator.dispose();
  panel.dispose();
  lights.forEach(light => light.dispose());
  return environment;
}

export function createWheel(canvas: HTMLCanvasElement, context: WebGL2RenderingContext,
  textures: THREE.Texture[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const environment = studio(renderer);
  const key = new THREE.DirectionalLight(0xffe8d7, 1.85);
  key.position.set(1.8, 2.2, 6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(1024);
  Object.assign(key.shadow.camera, {
    left: -1.5, right: 1.5, top: 1.55, bottom: -1.45, near: 3, far: 9,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.0015;
  key.shadow.radius = 3.5;
  const rim = new THREE.DirectionalLight(0xd6d8ff, 2.1);
  rim.position.set(-4, 3, 1);
  scene.add(key, rim, new THREE.HemisphereLight(0xe1edff, 0x958c99, 0.8));

  const camera = new THREE.PerspectiveCamera(12, 1, 0.1, 12);
  camera.position.z = 5;
  const geometry = cardGeometry();
  const cards = prints.map((_, i) => {
    const face = new THREE.MeshPhysicalMaterial({
      map: textures[i], clearcoat: 1, clearcoatRoughness: 0.17,
      roughness: 0.5, envMap: environment.texture, envMapIntensity: 0.72,
    });
    const edge = new THREE.MeshPhysicalMaterial({
      color: 0xc79160, metalness: 0.81, roughness: 0.21, clearcoat: 1,
      clearcoatRoughness: 0.17, envMap: environment.texture, envMapIntensity: 1.45,
    });
    const card = new THREE.Mesh(geometry, [face, edge]);
    card.castShadow = card.receiveShadow = true;
    scene.add(card);
    return card;
  });
  const raycaster = new THREE.Raycaster();
  // Stationary hit surfaces prevent the raised lower edge from toggling hover.
  const targets = cards.map(card => card.clone());
  let mobile = false;
  let originX = 0;
  let originY = 0;
  return {
    resize(width: number, height: number, small: boolean, pixelRatio: number) {
      mobile = small;
      const radius = small ? Math.min(height * 0.5, width * 0.86) : height;
      originX = (small ? 0.04 : 0.1) * width / radius;
      originY = (small ? -0.07 : -0.5) * height / radius;
      camera.aspect = width / height;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(height / (10 * radius)));
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(pixelRatio, 1.75));
      renderer.setSize(width, height, false);
    },
    hit(pointer: THREE.Vector2) {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(targets, false)[0];
      return hit ? targets.findIndex(target => target === hit.object) : -1;
    },
    draw(state: Motion) {
      for (const [i, card] of cards.entries()) {
        const pose = wheelSlot(i, state, mobile, camera.aspect);
        const target = targets[i];
        card.visible = pose !== null;
        target.layers.mask = pose && pose.opacity > 0.5 ? 1 : 0;
        if (!pose) continue;
        // Compensate for camera distance to keep the projected pivot fixed.
        const factor = (camera.position.z - pose.z) / camera.position.z;
        card.position.set((originX + pose.x) * factor, (originY + pose.y) * factor, pose.z);
        card.scale.setScalar(pose.scale * factor);
        card.rotation.set(pose.pitch, pose.yaw, -pose.angle, "ZXY");
        card.translateX(9 / 32 * pose.scale * factor);
        target.position.copy(card.position);
        target.scale.copy(card.scale);
        target.quaternion.copy(card.quaternion);
        target.translateY(-pose.lift * factor / Math.cos(pose.pitch));
        target.updateMatrixWorld();
        card.castShadow = pose.opacity > 0.5;
        for (const material of card.material) {
          if (material.transparent !== (pose.opacity < 1)) {
            material.transparent = pose.opacity < 1;
            material.needsUpdate = true;
          }
          material.opacity = pose.opacity;
        }
      }
      renderer.render(scene, camera);
    },
    dispose() {
      key.shadow.dispose();
      geometry.dispose();
      cards.forEach(card => card.material.forEach(material => material.dispose()));
      environment.dispose();
      renderer.dispose();
    },
  };
}
