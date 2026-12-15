"use client";

import { useEffect, useRef } from "react";

/** A Three.js background: a turning network globe, or a rolling field of points. */
export default function ParticleField({ variant = "waves", className = "" }: { variant?: "globe" | "waves"; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};

    // Three.js is only downloaded in the browser, after the page is up.
    import("three").then((THREE) => {
      if (disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return; // no WebGL: the page looks fine without it
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      const group = new THREE.Group();
      scene.add(group);

      const blue = new THREE.Color("#2f6bff");
      const violet = new THREE.Color("#8b5cff");
      const cyan = new THREE.Color("#4fdbff");
      const geometries: { dispose(): void }[] = [];
      const materials: { dispose(): void }[] = [];

      const points = (positions: number[], colors: number[], size: number) => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
        geometries.push(geometry);
        materials.push(material);
        group.add(new THREE.Points(geometry, material));
        return geometry;
      };

      let update: (time: number) => void;

      if (variant === "globe") {
        const radius = 2;
        const count = 1100;
        const all: InstanceType<typeof THREE.Vector3>[] = [];
        const colors: number[] = [];
        for (let i = 0; i < count; i++) {
          // Fibonacci sphere: an even spread of points.
          const y = 1 - (i / (count - 1)) * 2;
          const r = Math.sqrt(1 - y * y);
          const a = i * Math.PI * (3 - Math.sqrt(5));
          all.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(radius));
          const c = blue.clone().lerp(i % 7 ? violet : cyan, (y + 1) / 2);
          colors.push(c.r, c.g, c.b);
        }
        points(all.flatMap((v) => v.toArray()), colors, 0.028);

        const nodes = all.filter((_, i) => i % 9 === 0);
        const links: number[] = [];
        nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 0.75) links.push(...a.toArray(), ...b.toArray()); }));
        const geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(links, 3));
        const material = new THREE.LineBasicMaterial({ color: blue, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
        geometries.push(geometry);
        materials.push(material);
        group.add(new THREE.LineSegments(geometry, material));

        camera.position.z = 6.4;
        group.rotation.z = 0.35;
        update = (time) => { group.rotation.y = time * 0.12; };
      } else {
        const cols = 110;
        const rows = 44;
        const positions: number[] = [];
        const colors: number[] = [];
        for (let x = 0; x < cols; x++) {
          for (let z = 0; z < rows; z++) {
            positions.push((x / (cols - 1) - 0.5) * 22, 0, (z / (rows - 1) - 0.5) * 9);
            const c = blue.clone().lerp(violet, x / cols);
            colors.push(c.r, c.g, c.b);
          }
        }
        const geometry = points(positions, colors, 0.04);
        const attribute = geometry.getAttribute("position");
        camera.position.set(0, 2.4, 6.5);
        camera.lookAt(0, -0.6, 0);
        group.position.y = -1.1;
        update = (time) => {
          for (let i = 0; i < attribute.count; i++) {
            const x = attribute.getX(i);
            const z = attribute.getZ(i);
            attribute.setY(i, Math.sin(x * 0.7 + time * 0.9) * 0.3 + Math.cos(z * 1.1 + time * 0.7) * 0.22);
          }
          attribute.needsUpdate = true;
        };
      }

      const pointer = { x: 0, y: 0 };
      const move = (e: PointerEvent) => { pointer.x = e.clientX / window.innerWidth - 0.5; pointer.y = e.clientY / window.innerHeight - 0.5; };
      window.addEventListener("pointermove", move, { passive: true });

      const resize = new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });
      resize.observe(el);

      let frame = 0;
      const start = performance.now();
      const tilt = group.rotation.x;
      const render = (now: number) => {
        frame = requestAnimationFrame(render);
        update((now - start) / 1000);
        // Ease towards the pointer for a sense of depth.
        scene.rotation.y += (pointer.x * 0.35 - scene.rotation.y) * 0.04;
        group.rotation.x += (tilt + pointer.y * 0.3 - group.rotation.x) * 0.04;
        renderer.render(scene, camera);
      };
      // Draw only while the canvas is on screen.
      const visible = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(render);
      });
      visible.observe(el);
      el.dataset.ready = "";

      cleanup = () => {
        cancelAnimationFrame(frame);
        visible.disconnect();
        resize.disconnect();
        window.removeEventListener("pointermove", move);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    });

    return () => { disposed = true; cleanup(); };
  }, [variant]);

  return <div ref={host} aria-hidden className={`particles pointer-events-none absolute ${className}`} />;
}
