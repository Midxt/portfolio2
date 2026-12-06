import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { Link } from "react-router-dom";
import { orbitalAreas, type OrbitalArea } from "../../data/orbitalAreas";

type OrbitalView = "overview" | "skills" | "projects" | "exploring";
const views: { id: OrbitalView; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "exploring", label: "Exploring" },
];

const CORE_R = 0.78;
const NODE_RATIO = 8;
const NODE_R = CORE_R / NODE_RATIO;
const MAX_ORBIT = Math.max(...orbitalAreas.map((area) => area.radius));
const FIT_MARGIN = 1.1;

function emphasisFor(area: OrbitalArea, view: OrbitalView) {
  if (view === "projects") return area.projects.length > 0 ? 1 : 0.2;
  if (view === "exploring") return area.exploring ? 1 : 0.2;
  if (view === "skills")
    return (
      0.35 +
      Math.min(1, (area.skills.length + area.technologies.length) / 9) * 0.65
    );
  return 1;
}

function makeTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { texture, canvas, ctx };
}

function glowSprite(color: THREE.Color, size: number, opacity: number) {
  const rgb = color.getStyle();
  const { texture } = makeTexture(128, 128, (ctx, w) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, rgb);
    g.addColorStop(1, rgb.replace("rgb(", "rgba(").replace(")", ",0)"));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  });
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  sprite.scale.set(size, size, 1);
  return sprite;
}

function drawCoreLabel(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(190,215,255,.16)";
  ctx.beginPath();
  ctx.arc(256, 150, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(256, 300, 100, 90, 0, Math.PI, 0);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#f2f7ff";
  ctx.shadowColor = "#6aa6ff";
  ctx.shadowBlur = 24;
  ctx.font = '800 142px Manrope, "Segoe UI", Arial, sans-serif';
  ctx.fillText("MLI", 256, 330);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#9fc4ff";
  ctx.font = '700 27px "Source Sans 3", "Segoe UI", Arial, sans-serif';
  ctx.fillText("COMPUTER ENGINEERING", 256, 385);
}

type NodeEntry = {
  area: OrbitalArea;
  group: THREE.Group;
  body: THREE.Mesh;
  band: THREE.Mesh;
  orbit: THREE.LineLoop;
  material: THREE.MeshPhysicalMaterial;
  halo: THREE.Sprite;
  icon: THREE.Sprite;
  hit: THREE.Mesh;
  spin: number;
  scale: number;
  level: number;
  fade: number;
};

export function OrbitalSystem() {
  const floatRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const selectedIdRef = useRef<string | null>(null);
  const activeViewRef = useRef<OrbitalView>("overview");
  const expandedRef = useRef(false);
  const emptyClickRef = useRef<() => void>(() => undefined);
  const resetCameraRef = useRef<() => void>(() => undefined);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<OrbitalView>("overview");
  const [expanded, setExpanded] = useState(false);
  const [floatHeight, setFloatHeight] = useState<number | undefined>();
  const [webglAvailable, setWebglAvailable] = useState(true);
  const selectedArea =
    orbitalAreas.find((area) => area.id === selectedId) ?? null;

  const enterExpanded = () => {
    setFloatHeight(floatRef.current?.offsetHeight);
    setExpanded(true);
  };
  const exitExpanded = () => setExpanded(false);

  useEffect(() => {
    selectedIdRef.current = selectedId;
    activeViewRef.current = activeView;
    expandedRef.current = expanded;
    emptyClickRef.current = () => {
      if (!expandedRef.current) enterExpanded();
      else setSelectedId(null);
    };
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && expandedRef.current) setExpanded(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      window.setTimeout(() => setWebglAvailable(false), 0);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "orbital-scene__canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.tabIndex = -1;
    host.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 11.3);
    const system = new THREE.Group();
    scene.add(system);

    scene.add(new THREE.AmbientLight(0x9dbbff, 1.35));
    const keyLight = new THREE.PointLight(0x7aa9ff, 24, 20);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x59d7e5, 11, 16);
    fillLight.position.set(4, -2, -4);
    scene.add(fillLight);

    /* stars */
    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(360 * 3);
    let seed = 124;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < starPositions.length; i += 3) {
      starPositions[i] = (random() - 0.5) * 18;
      starPositions[i + 1] = (random() - 0.5) * 12;
      starPositions[i + 2] = -1 - random() * 10;
    }
    starsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(starPositions, 3),
    );
    const stars = new THREE.Points(
      starsGeometry,
      new THREE.PointsMaterial({
        color: 0xb6c9ff,
        size: 0.025,
        transparent: true,
        opacity: 0.65,
      }),
    );
    scene.add(stars);

    /* core */
    const core = new THREE.Group();
    system.add(core);
    core.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(CORE_R, 48, 48),
        new THREE.MeshPhysicalMaterial({
          color: 0x14294f,
          emissive: 0x183f8a,
          emissiveIntensity: 0.75,
          roughness: 0.25,
          metalness: 0.36,
          clearcoat: 0.95,
          clearcoatRoughness: 0.18,
        }),
      ),
    );
    const coreWire = new THREE.Mesh(
      new THREE.SphereGeometry(CORE_R * 1.07, 24, 18),
      new THREE.MeshBasicMaterial({
        color: 0x80aaff,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
      }),
    );
    core.add(coreWire);
    core.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(CORE_R * 1.2, 32, 32),
        new THREE.MeshBasicMaterial({
          color: 0x4c7ff0,
          transparent: true,
          opacity: 0.07,
          side: THREE.BackSide,
          depthWrite: false,
        }),
      ),
    );
    system.add(glowSprite(new THREE.Color(0x5a96ff), CORE_R * 5.2, 0.5));

    /* "CE" label drawn on a sprite so nodes in front of the core correctly cover it */
    const label = makeTexture(512, 512, drawCoreLabel);
    const labelSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: label.texture,
        transparent: true,
        depthWrite: false,
      }),
    );
    labelSprite.scale.set(CORE_R * 1.95, CORE_R * 1.95, 1);
    labelSprite.position.z = CORE_R + 0.02;
    scene.add(labelSprite);
    void document.fonts?.ready.then(() => {
      if (label.ctx) {
        drawCoreLabel(label.ctx, 512, 512);
        label.texture.needsUpdate = true;
      }
    });

    /* shared surface pattern: makes each sphere’s own rotation visible */
    const surface = makeTexture(256, 128, (ctx, w, h) => {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(0,0,0,.22)";
      [26, 58, 92].forEach((y, i) => ctx.fillRect(0, y, w, 6 + i * 3));
      ctx.strokeStyle = "rgba(0,0,0,.28)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i += 1) {
        ctx.beginPath();
        ctx.moveTo(i * 32, 0);
        ctx.lineTo(i * 32, h);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,0,0,.4)";
      [
        [40, 40],
        [130, 78],
        [200, 34],
        [90, 104],
      ].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.fill();
      });
    }).texture;

    /* nodes and orbits generated from orbitalAreas */
    const nodes: NodeEntry[] = orbitalAreas.map((area, index) => {
      const color = new THREE.Color(area.color);
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(...area.inclination);
      system.add(orbitGroup);

      const curve = new THREE.EllipseCurve(
        0,
        0,
        area.radius,
        area.radius,
        0,
        Math.PI * 2,
        false,
        0,
      );
      const orbit = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(
          curve.getPoints(150).map((p) => new THREE.Vector3(p.x, 0, p.y)),
        ),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 }),
      );
      orbitGroup.add(orbit);

      const group = new THREE.Group();
      orbitGroup.add(group);

      const material = new THREE.MeshPhysicalMaterial({
        color,
        map: surface,
        emissive: color,
        emissiveMap: surface,
        emissiveIntensity: 0.4,
        roughness: 0.22,
        metalness: 0.35,
        clearcoat: 1,
        transparent: true,
      });
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(NODE_R, 32, 32),
        material,
      );
      body.rotation.order = "ZYX";
      body.rotation.z = 0.3 + index * 0.35;
      const band = new THREE.Mesh(
        new THREE.RingGeometry(NODE_R * 1.5, NODE_R * 1.72, 48),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      band.rotation.x = Math.PI / 2;
      body.add(band);
      group.add(body);

      const iconTexture = makeTexture(128, 128, (ctx) => {
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff";
        ctx.shadowColor = "rgba(0,0,0,.6)";
        ctx.shadowBlur = 6;
        ctx.font = '700 44px "Segoe UI", Arial, sans-serif';
        ctx.fillText(area.symbol, 64, 78);
      }).texture;
      const icon = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: iconTexture,
          transparent: true,
          depthTest: false,
          depthWrite: false,
        }),
      );
      icon.scale.set(NODE_R * 3.4, NODE_R * 3.4, 1);
      icon.renderOrder = 3;
      group.add(icon);

      const halo = glowSprite(color, NODE_R * 6, 0.35);
      group.add(halo);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(NODE_R * 3.5, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      group.add(hit);

      const customSpin = (area as OrbitalArea & { spin?: number }).spin;
      return {
        area,
        group,
        body,
        band,
        orbit,
        material,
        halo,
        icon,
        hit,
        spin: customSpin ?? (0.5 + (index % 3) * 0.25) * (index % 2 ? -1 : 1),
        scale: 1,
        level: 1,
        fade: 1,
      };
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const hitMeshes = nodes.map((n) => n.hit);
    const pick = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      for (const hit of raycaster.intersectObjects(hitMeshes, false)) {
        const node = nodes.find((n) => n.hit === hit.object);
        if (node && node.fade > 0.6) return node.area.id;
      }
      return null;
    };

    let animationFrame = 0;
    let elapsed = 0;
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let pinchDistance = 0;
    const pointers = new Map<number, { x: number; y: number }>();
    let rotationX = -0.18;
    let rotationY = 0.15;
    let targetRotationX = rotationX;
    let targetRotationY = rotationY;
    let baseZoom = 11.3;
    let zoom = baseZoom;
    let targetZoom = zoom;
    let hoveredId: string | null = null;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const onResize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const fit =
        ((MAX_ORBIT + NODE_R * 2) * FIT_MARGIN) /
        (Math.tan(halfFov) * Math.min(1, camera.aspect));
      baseZoom = Math.max(6, fit);
      targetZoom = baseZoom;
      zoom = baseZoom;
      camera.position.z = baseZoom;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(host);
    onResize();

    resetCameraRef.current = () => {
      targetRotationX = -0.18;
      targetRotationY =
        Math.round((rotationY - 0.15) / (Math.PI * 2)) * Math.PI * 2 + 0.15;
      targetZoom = baseZoom;
    };

    const setHover = (id: string | null, x = 0, y = 0) => {
      if (id !== hoveredId) {
        hoveredId = id;
        renderer.domElement.style.cursor = id ? "pointer" : "grab";
        const tip = tipRef.current;
        const area = orbitalAreas.find((a) => a.id === id);
        if (tip) {
          if (area) {
            const title = document.createElement("strong");
            title.textContent = area.name;
            const text = document.createElement("span");
            text.textContent = area.description;
            tip.replaceChildren(title, text);
            tip.style.opacity = "1";
          } else {
            tip.style.opacity = "0";
          }
        }
      }
      const tip = tipRef.current;
      if (tip && id) {
        const rect = host.getBoundingClientRect();
        tip.style.left = `${Math.max(8, Math.min(x - rect.left + 16, rect.width - 248))}px`;
        tip.style.top = `${Math.max(8, Math.min(y - rect.top + 16, rect.height - 110))}px`;
      }
    };

    const distance = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("button, a")) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      host.setPointerCapture(event.pointerId);
      if (pointers.size === 1) {
        dragging = true;
        moved = false;
        lastX = event.clientX;
        lastY = event.clientY;
      } else if (pointers.size === 2) {
        moved = true;
        pinchDistance = distance();
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      if (pointers.has(event.pointerId))
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        const next = distance();
        if (pinchDistance)
          targetZoom = Math.max(
            baseZoom * 0.65,
            Math.min(baseZoom * 1.3, targetZoom * (pinchDistance / next)),
          );
        pinchDistance = next;
        return;
      }
      if (dragging) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 1)
          moved =
            moved ||
            Math.hypot(event.clientX - lastX, event.clientY - lastY) > 0;
        targetRotationY += dx * 0.006;
        targetRotationX = Math.max(
          -0.9,
          Math.min(0.9, targetRotationX + dy * 0.005),
        );
        lastX = event.clientX;
        lastY = event.clientY;
        setHover(null);
        return;
      }
      if (event.pointerType === "mouse")
        setHover(
          pick(event.clientX, event.clientY),
          event.clientX,
          event.clientY,
        );
    };
    let travelled = 0;
    const onPointerDownTrack = (event: PointerEvent) => {
      travelled = 0;
      void event;
    };
    const onPointerMoveTrack = (event: PointerEvent) => {
      if (dragging)
        travelled += Math.abs(event.movementX) + Math.abs(event.movementY);
    };
    const onPointerUp = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      pinchDistance = 0;
      if (pointers.size > 0) return;
      const wasDragging = dragging;
      dragging = false;
      if (!wasDragging || event.type === "pointercancel") return;
      if (travelled < 6 && !(moved && travelled >= 6)) {
        const id = pick(event.clientX, event.clientY);
        if (id) setSelectedId(id);
        else emptyClickRef.current();
      }
    };
    const onLeave = () => setHover(null);
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      targetZoom = Math.max(
        baseZoom * 0.65,
        Math.min(baseZoom * 1.3, targetZoom + event.deltaY * 0.006),
      );
    };
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointerdown", onPointerDownTrack);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointermove", onPointerMoveTrack);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("wheel", onWheel, { passive: false });

    const world = new THREE.Vector3();
    const ray = new THREE.Vector3();
    const closest = new THREE.Vector3();
    let lastTime = performance.now();
    const clockDelta = () => {
      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      return delta;
    };

    const animate = () => {
      animationFrame = window.requestAnimationFrame(animate);
      const delta = Math.min(clockDelta(), 0.05);
      elapsed += delta;
      if (!reduceMotion && !dragging) targetRotationY += delta * 0.018;
      rotationX += (targetRotationX - rotationX) * 0.06;
      rotationY += (targetRotationY - rotationY) * 0.06;
      zoom += (targetZoom - zoom) * 0.1;
      system.rotation.set(rotationX, rotationY, 0);
      system.updateMatrixWorld(true);
      core.rotation.y = reduceMotion ? 0 : elapsed * 0.04;
      coreWire.rotation.y = -core.rotation.y * 0.7;
      stars.rotation.y = reduceMotion ? 0 : elapsed * 0.002;

      const view = activeViewRef.current;
      nodes.forEach((node) => {
        const { area } = node;
        const angle = area.phase + (reduceMotion ? 0 : elapsed * area.speed);
        node.group.position.set(
          Math.cos(angle) * area.radius,
          0,
          Math.sin(angle) * area.radius,
        );
        node.body.rotation.y = reduceMotion ? 0 : elapsed * node.spin;

        /* a node whose centre sits behind the CE sphere fades out completely */
        node.group.getWorldPosition(world);
        ray.copy(world).sub(camera.position);
        const length = ray.length();
        ray.divideScalar(length);
        const t = -camera.position.dot(ray);
        let fade = 1;
        if (t > 0 && t < length) {
          closest.copy(camera.position).addScaledVector(ray, t);
          fade = THREE.MathUtils.clamp(
            (closest.length() - CORE_R * 0.75) / (CORE_R * 0.3),
            0,
            1,
          );
        }
        node.fade = fade;
        node.group.visible = fade > 0.01;

        const selected = area.id === selectedIdRef.current;
        const hovered = area.id === hoveredId;
        const emphasis = emphasisFor(area, view);
        const targetScale =
          (selected ? 1.35 : hovered ? 1.2 : 1) * (0.85 + 0.25 * emphasis);
        node.scale += (targetScale - node.scale) * 0.15;
        node.level +=
          ((selected || hovered ? 1 : 0.3 + 0.7 * emphasis) - node.level) *
          0.12;
        node.group.scale.setScalar(node.scale);
        node.material.opacity = node.level * fade;
        node.material.emissiveIntensity =
          selected || hovered ? 0.95 : 0.3 + 0.2 * node.level;
        (node.halo.material as THREE.SpriteMaterial).opacity =
          (0.14 + 0.3 * node.level + (selected || hovered ? 0.25 : 0)) * fade;
        (node.icon.material as THREE.SpriteMaterial).opacity =
          Math.min(1, 0.4 + 0.6 * node.level) * fade;
        (node.band.material as THREE.MeshBasicMaterial).opacity =
          (0.12 + 0.4 * node.level) * fade;
        (node.orbit.material as THREE.LineBasicMaterial).opacity = selected
          ? 0.8
          : hovered
            ? 0.65
            : 0.09 + 0.2 * node.level;
      });

      camera.position.z += (zoom - camera.position.z) * 0.1;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else {
        lastTime = performance.now();
        if (!animationFrame) animate();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();
      resetCameraRef.current = () => undefined;
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerdown", onPointerDownTrack);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointermove", onPointerMoveTrack);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("wheel", onWheel);
      scene.traverse((object) => {
        const item = object as THREE.Object3D & {
          geometry?: THREE.BufferGeometry;
          material?: THREE.Material | THREE.Material[];
        };
        if (!(object instanceof THREE.Sprite)) item.geometry?.dispose();
        const materials = Array.isArray(item.material)
          ? item.material
          : item.material
            ? [item.material]
            : [];
        materials.forEach((material) => {
          const textured = material as THREE.Material & {
            map?: THREE.Texture | null;
            emissiveMap?: THREE.Texture | null;
          };
          textured.map?.dispose();
          textured.emissiveMap?.dispose();
          material.dispose();
        });
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [expanded]);

  const resetView = () => {
    setActiveView("overview");
    setSelectedId(null);
    resetCameraRef.current();
  };

  const renderFrameContents = () => (
    <>
      <div className="orbital-system__toolbar">
        <div
          className="orbital-system__views"
          role="group"
          aria-label="Orbital map view"
        >
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              aria-pressed={activeView === view.id}
              onClick={() => setActiveView(view.id)}
            >
              {view.label}
            </button>
          ))}
        </div>
        <div className="orbital-system__actions">
          {expanded ? (
            <button
              className="orbital-system__reset"
              type="button"
              onClick={exitExpanded}
            >
              Close
            </button>
          ) : null}
          <button
            className="orbital-system__reset"
            type="button"
            onClick={resetView}
          >
            Reset view
          </button>
        </div>
      </div>

      <div ref={hostRef} className="orbital-scene" aria-hidden="true">
        <div ref={tipRef} className="orbital-tip" />
      </div>

      {!webglAvailable ? (
        <p className="orbital-system__fallback">
          The 3D view is unavailable on this device. Choose an area below to
          explore it.
        </p>
      ) : null}

      {selectedArea ? (
        <section
          className="orbital-panel"
          aria-live="polite"
          aria-labelledby="orbital-panel-title"
        >
          <button
            className="orbital-panel__close"
            type="button"
            onClick={() => setSelectedId(null)}
            aria-label="Close area details"
          >
            ×
          </button>
          <p className="orbital-panel__status">{selectedArea.status}</p>
          <h3 id="orbital-panel-title">{selectedArea.name}</h3>
          <p>{selectedArea.description}</p>
          {selectedArea.skills.length ? (
            <>
              <h4>Skills and activities</h4>
              <ul>
                {selectedArea.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </>
          ) : null}
          {selectedArea.technologies.length ? (
            <>
              <h4>Technologies</h4>
              <ul>
                {selectedArea.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </>
          ) : null}
          {selectedArea.projects.length ? (
            <>
              <h4>Related projects</h4>
              <ul className="orbital-panel__projects">
                {selectedArea.projects.map((project) => (
                  <li key={project.slug}>
                    <Link to={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                    <span>{project.description}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <Link className="orbital-panel__cta" to={selectedArea.sectionHref}>
            {selectedArea.sectionLabel}
          </Link>
        </section>
      ) : null}

      <div
        className="orbital-area-list"
        aria-label="Computer Engineering areas"
      >
        {orbitalAreas.map((area) => (
          <button
            key={area.id}
            type="button"
            aria-pressed={selectedId === area.id}
            onClick={() =>
              setSelectedId(selectedId === area.id ? null : area.id)
            }
          >
            <span
              aria-hidden="true"
              style={{ "--area-color": area.color } as CSSProperties}
            >
              {area.symbol}
            </span>
            {area.name}
          </button>
        ))}
      </div>
      <p className="orbital-system__note">
        <span>
          {expanded
            ? "Press Esc or click outside to close."
            : "Click empty space to enlarge."}
        </span>{" "}
        <span>
          Orbital spacing is visual only; it does not indicate proficiency.
        </span>
      </p>
    </>
  );

  return (
    <div
      ref={floatRef}
      className={`orbital-float${expanded ? " orbital-float--expanded" : ""}`}
      style={expanded && floatHeight ? { minHeight: floatHeight } : undefined}
    >
      {expanded ? (
        createPortal(
          <>
            <div
              className="orbital-backdrop"
              onClick={exitExpanded}
              aria-hidden="true"
            />
            <div
              ref={frameRef}
              className="orbital-system orbital-system--expanded"
              aria-label="Interactive orbital map of Muhammed Lawal Idris and his technical disciplines"
              role="dialog"
              aria-modal="true"
            >
              {renderFrameContents()}
            </div>
          </>,
          document.body,
        )
      ) : (
        <div
          ref={frameRef}
          className="orbital-system"
          aria-label="Interactive orbital map of Muhammed Lawal Idris and his technical disciplines"
        >
          {renderFrameContents()}
        </div>
      )}
    </div>
  );
}
