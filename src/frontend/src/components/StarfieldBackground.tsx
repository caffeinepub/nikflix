import { useEffect, useRef } from "react";
import * as THREE from "three";

function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Ocean base
  ctx.fillStyle = "#0a2a5e";
  ctx.fillRect(0, 0, 2048, 1024);

  // Helper to draw filled polygon
  function poly(points: [number, number][], color: string) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++)
      ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  // Africa
  poly(
    [
      [880, 340],
      [940, 320],
      [980, 340],
      [1010, 390],
      [1000, 450],
      [980, 520],
      [960, 580],
      [920, 620],
      [880, 620],
      [840, 580],
      [820, 520],
      [820, 450],
      [840, 390],
    ],
    "#4a7c4f",
  );

  // Europe
  poly(
    [
      [840, 180],
      [920, 160],
      [980, 180],
      [1000, 230],
      [960, 270],
      [900, 290],
      [840, 280],
      [810, 250],
      [820, 210],
    ],
    "#5a8050",
  );

  // Asia main body
  poly(
    [
      [980, 160],
      [1200, 140],
      [1380, 160],
      [1440, 220],
      [1420, 300],
      [1360, 340],
      [1280, 360],
      [1200, 380],
      [1100, 370],
      [1020, 340],
      [990, 290],
      [970, 240],
    ],
    "#4a7c4f",
  );

  // Indian subcontinent – brighter, prominently centered for focus
  // In equirectangular: India is roughly lon 68-98 E, lat 8-37 N
  // Map: x = (lon+180)/360 * 2048, y = (90-lat)/180 * 1024
  // lon 68E -> x=1411, lon 98E -> x=1582, lat 37N -> y=300, lat 8N -> y=466
  poly(
    [
      [1415, 302],
      [1480, 295],
      [1545, 308],
      [1578, 345],
      [1570, 390],
      [1545, 435],
      [1510, 465],
      [1490, 468],
      [1480, 455],
      [1460, 420],
      [1430, 390],
      [1405, 360],
      [1400, 330],
    ],
    "#5aba6a",
  );

  // Sri Lanka
  poly(
    [
      [1510, 478],
      [1525, 472],
      [1535, 485],
      [1525, 498],
      [1510, 492],
    ],
    "#5aba6a",
  );

  // Southeast Asia
  poly(
    [
      [1540, 330],
      [1620, 310],
      [1680, 330],
      [1700, 380],
      [1660, 420],
      [1600, 440],
      [1550, 420],
      [1530, 380],
    ],
    "#4a7c4f",
  );

  // Australia
  poly(
    [
      [1580, 620],
      [1700, 590],
      [1800, 600],
      [1840, 660],
      [1820, 730],
      [1760, 760],
      [1660, 770],
      [1580, 740],
      [1550, 690],
    ],
    "#6b8e5a",
  );

  // North America
  poly(
    [
      [120, 200],
      [300, 170],
      [440, 190],
      [500, 260],
      [480, 340],
      [400, 400],
      [300, 420],
      [200, 400],
      [130, 350],
      [100, 280],
    ],
    "#4a7c4f",
  );

  // South America
  poly(
    [
      [300, 460],
      [420, 440],
      [480, 490],
      [490, 570],
      [460, 650],
      [400, 720],
      [340, 750],
      [290, 720],
      [260, 650],
      [250, 570],
      [260, 490],
    ],
    "#4a7c4f",
  );

  // Cloud wisps
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 2048;
    const y = Math.random() * 1024;
    const rx = 30 + Math.random() * 80;
    const ry = 8 + Math.random() * 20;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  return new THREE.CanvasTexture(canvas);
}

export default function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x010814);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      2000,
    );
    // Position camera so we look at India (slightly to right)
    camera.position.set(0, 0, 3.2);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1500;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 800;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 800;
      starPos[i * 3 + 2] = -100 - Math.random() * 400;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.6,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Earth globe
    const earthTexture = createEarthTexture();
    const earthGeo = new THREE.SphereGeometry(1, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      specular: new THREE.Color(0x224488),
      shininess: 8,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);

    // Rotate so India faces camera
    // India lon ~83E => rotate Y by -(83 deg in radians) from prime meridian
    earth.rotation.y = -Math.PI * (83 / 180);
    // Tilt slightly so India (lat ~23N) is centered vertically
    earth.rotation.x = Math.PI * (23 / 180);

    // Position globe off to the right, large
    earth.position.set(2.2, -0.2, 0);
    scene.add(earth);

    // Atmosphere glow
    const atmoGeo = new THREE.SphereGeometry(1.06, 64, 64);
    const atmoMat = new THREE.MeshPhongMaterial({
      color: 0x3399ff,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    atmo.position.copy(earth.position);
    scene.add(atmo);

    // Outer glow ring
    const glowGeo = new THREE.SphereGeometry(1.15, 64, 64);
    const glowMat = new THREE.MeshPhongMaterial({
      color: 0x1166ff,
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.copy(earth.position);
    scene.add(glow);

    // Lighting
    const ambient = new THREE.AmbientLight(0x334466, 0.6);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(5, 3, 5);
    scene.add(sun);

    let animId: number;
    function animate() {
      animId = requestAnimationFrame(animate);
      earth.rotation.y += 0.0008;
      atmo.rotation.y += 0.0008;
      glow.rotation.y += 0.0008;
      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      earthGeo.dispose();
      earthMat.dispose();
      earthTexture.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}
