/* ===== NAVBAR 3D LOGO (THREE.JS) ===== */

import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';

(function initNavLogo() {
    const mount = document.getElementById('navLogo3d');
    if (!mount) {
        return;
    }

    if (!window.WebGLRenderingContext) {
        mount.classList.add('fallback');
        mount.textContent = 'SR';
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffe7cf, 1.15);
    key.position.set(3, 2, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.8);
    rim.position.set(-3, -2, -3);
    scene.add(rim);

    const logo = new THREE.Group();
    scene.add(logo);

    const material = new THREE.MeshStandardMaterial({
        color: 0xff6b6b,
        metalness: 0.58,
        roughness: 0.22,
        emissive: 0x2b1023,
        emissiveIntensity: 0.22
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        metalness: 0.52,
        roughness: 0.3,
        emissive: 0x032b34,
        emissiveIntensity: 0.2
    });

    // S monogram pieces
    const sTop = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.22, 14, 36, Math.PI * 1.15),
        material
    );
    sTop.rotation.z = Math.PI * 0.15;
    sTop.position.set(-1.15, 0.88, 0);

    const sBottom = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.22, 14, 36, Math.PI * 1.15),
        material
    );
    sBottom.rotation.z = Math.PI * 1.15;
    sBottom.position.set(-1.15, -0.88, 0);

    const sBridge = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.35, 0.42), material);
    sBridge.rotation.z = Math.PI * 0.17;
    sBridge.position.set(-1.13, 0, 0);

    // R monogram pieces
    const rStem = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.5, 0.45), accentMaterial);
    rStem.position.set(1.0, 0, 0);

    const rTop = new THREE.Mesh(
        new THREE.TorusGeometry(0.7, 0.2, 14, 30, Math.PI * 1.1),
        accentMaterial
    );
    rTop.rotation.z = -Math.PI * 0.55;
    rTop.position.set(1.35, 0.7, 0);

    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.35, 0.35), accentMaterial);
    rLeg.position.set(1.58, -0.95, 0);
    rLeg.rotation.z = -Math.PI * 0.42;

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.65, 0.08, 12, 64),
        new THREE.MeshStandardMaterial({
            color: 0xf8fafc,
            metalness: 0.72,
            roughness: 0.2,
            transparent: true,
            opacity: 0.9
        })
    );
    ring.rotation.x = Math.PI * 0.25;

    logo.add(ring, sTop, sBottom, sBridge, rStem, rTop, rLeg);
    logo.scale.set(0.88, 0.88, 0.88);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
        const size = Math.max(32, Math.min(mount.clientWidth, mount.clientHeight));
        renderer.setSize(size, size, false);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
    }

    resize();

    let rafId = 0;
    let t = 0;

    function animate() {
        t += 0.012;

        if (!prefersReducedMotion) {
            logo.rotation.y = t * 0.75;
            logo.rotation.x = Math.sin(t * 0.7) * 0.14;
            logo.position.y = Math.sin(t * 1.2) * 0.06;
        }

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(rafId);
            return;
        }
        animate();
    });
})();
