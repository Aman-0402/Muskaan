import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type ToothType = "incisor" | "canine" | "premolar" | "molar" | "wisdom";
export type Mode = "healthy" | "cavity" | "filling" | "crown" | "braces" | "implant";

/** One tooth type: its width and depth in the arch, and the side-on outline (radius, height) of its crown and root. */
const SHAPE: Record<ToothType, { w: number; d: number; top: [number, number][] }> = {
  incisor: { w: 0.58, d: 0.5, top: [[0.42, 0.97], [0.2, 0.99], [0, 0.99]] },
  canine: { w: 0.66, d: 0.7, top: [[0.4, 1.0], [0.2, 1.2], [0, 1.3]] },
  premolar: { w: 0.72, d: 0.85, top: [[0.42, 1.0], [0.26, 1.04], [0.12, 0.9], [0, 0.92]] },
  molar: { w: 1.0, d: 1.05, top: [[0.44, 0.98], [0.3, 1.02], [0.14, 0.84], [0, 0.82]] },
  wisdom: { w: 0.92, d: 0.95, top: [[0.44, 0.94], [0.3, 0.98], [0.14, 0.8], [0, 0.78]] },
};

/** Types from the back left to the back right of one jaw. */
const ORDER: ToothType[] = ["wisdom", "molar", "molar", "premolar", "premolar", "canine", "incisor", "incisor", "incisor", "incisor", "canine", "premolar", "premolar", "molar", "molar", "wisdom"];
const A = 4.1;
const B = 3.5;
const BASE = 1.25;
/** Teeth that the treatment views change. */
const TARGET = 2;
const IMPLANT = 13;

function profile(type: ToothType) {
  const pts: [number, number][] = [[0, -1.1], [0.3, -1.1], [0.38, -0.5], [0.5, 0], [0.55, 0.35], [0.5, 0.72], ...SHAPE[type].top];
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 28);
}

export function startJaw(host: HTMLElement, onPick: (type: ToothType | null) => void) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 4.2, 15);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.append(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xf2c9c0, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(4, 8, 9);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xffd9cf, 0.8);
  rim.position.set(-6, 2, -4);
  scene.add(rim);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, -0.3, 1.2);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.enableDamping = true;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 2.3;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  controls.autoRotate = !still;
  controls.autoRotateSpeed = 0.9;
  controls.addEventListener("start", () => { controls.autoRotate = false; });

  const toothMat = () => new THREE.MeshStandardMaterial({ color: 0xfbf5ea, roughness: 0.3 });
  const gumMat = new THREE.MeshStandardMaterial({ color: 0xe8767f, roughness: 0.55 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xc4ccd6, metalness: 0.9, roughness: 0.25 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe9b94c, metalness: 0.85, roughness: 0.25 });
  const geos = new Map<ToothType, THREE.LatheGeometry>();
  const geo = (type: ToothType) => geos.get(type) ?? (geos.set(type, profile(type)), geos.get(type)!);

  type Tooth = { mesh: THREE.Mesh; type: ToothType; jaw: "upper" | "lower"; index: number; at: THREE.Vector3; angle: number };
  const teeth: Tooth[] = [];
  const total = ORDER.reduce((sum, type) => sum + SHAPE[type].w, 0);
  const place = (jaw: "upper" | "lower") => {
    const up = jaw === "upper";
    const points: THREE.Vector3[] = [];
    let used = 0;
    ORDER.forEach((type, index) => {
      const s = SHAPE[type];
      const angle = Math.PI * (1 - (used + s.w / 2) / total);
      used += s.w;
      const x = A * Math.cos(angle);
      const z = B * Math.sin(angle);
      const y = up ? BASE : -BASE;
      const mesh = new THREE.Mesh(geo(type), toothMat());
      mesh.position.set(x, y, z);
      // The tooth lies along the arch; its crown points toward the bite.
      mesh.rotation.set(up ? Math.PI : 0, Math.atan2(-B * Math.cos(angle), -A * Math.sin(angle)), 0, "YXZ");
      mesh.scale.set(s.w / 1.1, 1, s.d / 1.1);
      mesh.userData = { type };
      scene.add(mesh);
      teeth.push({ mesh, type, jaw, index, at: new THREE.Vector3(x, y, z), angle });
      points.push(new THREE.Vector3(x, y + (up ? 0.45 : -0.45), z));
    });
    const gum = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 80, 0.62, 14), gumMat);
    scene.add(gum);
  };
  place("upper");
  place("lower");

  // Treatment views.
  const extras: THREE.Object3D[] = [];
  const clearExtras = () => { extras.splice(0).forEach((o) => { scene.remove(o); }); };
  const add = (o: THREE.Object3D) => { scene.add(o); extras.push(o); return o; };
  const tooth = (jaw: "upper" | "lower", index: number) => teeth.find((x) => x.jaw === jaw && x.index === index)!;
  const resetTeeth = () => teeth.forEach((x) => { x.mesh.visible = true; x.mesh.material = toothMat(); });
  gumMat.transparent = false;

  function setMode(mode: Mode) {
    clearExtras();
    resetTeeth();
    gumMat.opacity = 1;
    gumMat.transparent = false;
    const target = tooth("lower", TARGET);
    // The patch sits on the cheek side of the tooth, where it can be seen from the front.
    const out = new THREE.Vector2(target.at.x / (A * A), target.at.z / (B * B)).normalize();
    const face = new THREE.Vector3(target.at.x + out.x * (SHAPE[target.type].d * 0.5 - 0.02), target.at.y + 0.6, target.at.z + out.y * (SHAPE[target.type].d * 0.5 - 0.02));
    if (mode === "cavity") {
      (target.mesh.material as THREE.MeshStandardMaterial).color.set(0xf1e2c0);
      const spot = add(new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), new THREE.MeshStandardMaterial({ color: 0x3b2418, roughness: 0.9 }))) as THREE.Mesh;
      spot.position.copy(face);
      spot.rotation.y = target.mesh.rotation.y;
      spot.scale.set(1, 1, 0.35);
    } else if (mode === "filling") {
      const patch = add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), steel)) as THREE.Mesh;
      patch.position.copy(face);
      patch.rotation.y = target.mesh.rotation.y;
      patch.scale.set(1, 1, 0.35);
    } else if (mode === "crown") {
      target.mesh.material = gold;
    } else if (mode === "braces") {
      (["upper", "lower"] as const).forEach((jaw) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 3; i <= 12; i++) {
          const t = tooth(jaw, i);
          const nx = t.at.x / (A * A);
          const nz = t.at.z / (B * B);
          const n = new THREE.Vector2(nx, nz).normalize();
          const p = new THREE.Vector3(t.at.x + n.x * (SHAPE[t.type].d * 0.5 + 0.1), t.at.y + (jaw === "upper" ? -0.5 : 0.5), t.at.z + n.y * (SHAPE[t.type].d * 0.5 + 0.1));
          pts.push(p);
          const bracket = add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.16), steel)) as THREE.Mesh;
          bracket.position.copy(p);
          bracket.rotation.y = t.mesh.rotation.y;
        }
        add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.04, 6), steel));
      });
    } else if (mode === "implant") {
      const t = tooth("lower", IMPLANT);
      t.mesh.visible = false;
      gumMat.transparent = true;
      gumMat.opacity = 0.45;
      const post = add(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 1.7, 20), steel)) as THREE.Mesh;
      post.position.set(t.at.x, t.at.y - 0.65, t.at.z);
      for (let i = 0; i < 6; i++) {
        const ring = add(new THREE.Mesh(new THREE.TorusGeometry(0.235 - i * 0.012, 0.035, 8, 20), steel)) as THREE.Mesh;
        ring.rotation.x = Math.PI / 2;
        ring.position.set(t.at.x, t.at.y - 1.3 + i * 0.26, t.at.z);
      }
      const abut = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.35, 16), gold)) as THREE.Mesh;
      abut.position.set(t.at.x, t.at.y + 0.3, t.at.z);
      const crown = add(new THREE.Mesh(geo("molar"), toothMat())) as THREE.Mesh;
      crown.position.set(t.at.x, t.at.y + 0.42, t.at.z);
      crown.rotation.copy(t.mesh.rotation);
      crown.scale.copy(t.mesh.scale);
      crown.scale.y = 0.9;
    }
    applyHighlight();
  }

  // Picking: a tap that did not drag picks a tooth type and lights every tooth of that type.
  let selected: ToothType | null = null;
  let hover: THREE.Object3D | null = null;
  const applyHighlight = () => {
    teeth.forEach((x) => {
      const m = x.mesh.material as THREE.MeshStandardMaterial;
      if (!m.emissive) return;
      const on = selected === x.type;
      m.emissive.set(on ? 0xc42f22 : x.mesh === hover ? 0x7a2a22 : 0x000000);
      m.emissiveIntensity = on ? 0.55 : x.mesh === hover ? 0.35 : 0;
    });
  };
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const hit = (e: PointerEvent) => {
    const box = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(teeth.filter((x) => x.mesh.visible).map((x) => x.mesh), false)[0]?.object ?? null;
  };
  let down: [number, number] | null = null;
  const dom = renderer.domElement;
  dom.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY]; });
  dom.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const found = hit(e);
    selected = found ? (found.userData.type as ToothType) : null;
    applyHighlight();
    onPick(selected);
  });
  dom.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.buttons) return;
    const found = hit(e);
    if (found !== hover) { hover = found; dom.style.cursor = found ? "pointer" : "grab"; applyHighlight(); }
  });

  // Size follows the box; drawing stops while the box is off screen.
  let visible = true;
  let frame = 0;
  let stopped = false;
  const size = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1.2 ? 46 : 36;
    camera.updateProjectionMatrix();
  };
  const resize = new ResizeObserver(size);
  resize.observe(host);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  seen.observe(host);
  size();
  setMode("healthy");

  const loop = () => {
    if (stopped) return;
    frame = requestAnimationFrame(loop);
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  };
  loop();

  return {
    setMode,
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      controls.dispose();
      geos.forEach((g) => g.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
