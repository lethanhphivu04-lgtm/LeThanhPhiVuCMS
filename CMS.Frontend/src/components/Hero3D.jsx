import { useRef, useEffect } from "react";
// Nạp Three.js trực tiếp từ CDN (ESM) — không cần `npm install three`.
// Nếu muốn dùng bản local: `npm install three` rồi đổi thành: import * as THREE from "three";
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";

/**
 * Hero3D — khung cảnh 3D thật bằng Three.js:
 *  - một khối "torus knot" bóng bẩy xoay nhẹ
 *  - các quả cầu vệ tinh lơ lửng
 *  - ánh sáng màu thương hiệu, phản hồi theo chuột (parallax)
 * Tự dọn dẹp (dispose) khi unmount, tôn trọng prefers-reduced-motion.
 */
export default function Hero3D({ height = 460 }) {
    const mountRef = useRef(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let w = mount.clientWidth, h = mount.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
        camera.position.set(0, 0, 9);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        // Khối trung tâm: torus knot bóng
        const knotGeo = new THREE.TorusKnotGeometry(1.7, 0.52, 220, 32);
        const knotMat = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a, metalness: 0.85, roughness: 0.18,
        });
        const knot = new THREE.Mesh(knotGeo, knotMat);
        group.add(knot);

        // Vòng mảnh bao quanh
        const ringGeo = new THREE.TorusGeometry(3.1, 0.03, 16, 120);
        const ringMat = new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 1, roughness: 0.25 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.3;
        group.add(ring);

        // Các quả cầu vệ tinh
        const spheres = [];
        const palette = [0xff3d68, 0xff8a4c, 0x7c3aed, 0xffffff];
        for (let i = 0; i < 5; i++) {
            const r = 0.18 + Math.random() * 0.22;
            const geo = new THREE.SphereGeometry(r, 32, 32);
            const mat = new THREE.MeshStandardMaterial({
                color: palette[i % palette.length], metalness: 0.4, roughness: 0.25,
            });
            const s = new THREE.Mesh(geo, mat);
            const ang = (i / 5) * Math.PI * 2;
            const rad = 3.4 + Math.random();
            s.userData = { ang, rad, speed: 0.2 + Math.random() * 0.3, y: (Math.random() - 0.5) * 2.4 };
            s.position.set(Math.cos(ang) * rad, s.userData.y, Math.sin(ang) * rad);
            spheres.push(s);
            group.add(s);
        }

        // Ánh sáng
        scene.add(new THREE.AmbientLight(0xffffff, 0.55));
        const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(5, 6, 5); scene.add(key);
        const p1 = new THREE.PointLight(0xff3d68, 60, 30); p1.position.set(-5, 3, 4); scene.add(p1);
        const p2 = new THREE.PointLight(0x7c3aed, 55, 30); p2.position.set(5, -3, 3); scene.add(p2);

        // Parallax theo chuột
        const target = { x: 0, y: 0 };
        const onMove = (e) => {
            const r = mount.getBoundingClientRect();
            target.x = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
            target.y = ((e.clientY - r.top) / r.height - 0.5) * 0.6;
        };
        mount.addEventListener("mousemove", onMove);

        const clock = new THREE.Clock();
        let raf;
        const animate = () => {
            const t = clock.getElapsedTime();
            if (!reduce) {
                knot.rotation.x = t * 0.25;
                knot.rotation.y = t * 0.32;
                ring.rotation.z = t * 0.15;
                spheres.forEach((s) => {
                    const u = s.userData;
                    s.position.x = Math.cos(u.ang + t * u.speed) * u.rad;
                    s.position.z = Math.sin(u.ang + t * u.speed) * u.rad;
                    s.position.y = u.y + Math.sin(t * u.speed * 2) * 0.3;
                });
            }
            // áp parallax mượt lên camera
            camera.position.x += (target.x * 2 - camera.position.x) * 0.05;
            camera.position.y += (-target.y * 2 - camera.position.y) * 0.05;
            camera.lookAt(0, 0, 0);
            renderer.render(scene, camera);
            raf = requestAnimationFrame(animate);
        };
        animate();

        const onResize = () => {
            w = mount.clientWidth; h = mount.clientHeight;
            camera.aspect = w / h; camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
            mount.removeEventListener("mousemove", onMove);
            knotGeo.dispose(); knotMat.dispose(); ringGeo.dispose(); ringMat.dispose();
            spheres.forEach((s) => { s.geometry.dispose(); s.material.dispose(); });
            renderer.dispose();
            if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} style={{ width: "100%", height, cursor: "grab" }} aria-hidden="true" />;
}
