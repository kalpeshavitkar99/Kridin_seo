"use client";
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer, RenderPass, ShaderPass } from "postprocessing";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Vertex & Fragment shaders for postprocessing (placeholder)
const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D tDiffuse;
uniform float iTime;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  vec4 col = texture2D(tDiffuse, uv);
  gl_FragColor = col;
}
`;

export default function SpiralHeroSection() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [showHeading, setShowHeading] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    // Initial sizes
    let width = window.innerWidth;
    let height = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    mountRef.current?.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Camera setup with mobile responsiveness
    const isMobile = width < 768;
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 50 : 35,
      width / height,
      0.5,
      1000
    );

    // Position camera based on device
    camera.position.set(0, isMobile ? 3 : 6, isMobile ? 15 : 0);

    // Lights
    scene.add(new THREE.AmbientLight(0x404040, 1));
    const directional = new THREE.DirectionalLight(0xffffff, 1);
    directional.position.set(0, 5, 10);
    scene.add(directional);

    // Postprocessing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    const shaderMat = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        iTime: { value: 0 },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
    });

    const wavePass = new ShaderPass(shaderMat, "tDiffuse");
    composer.addPass(wavePass);

    // Load 3D Model
    const loader = new GLTFLoader();
    let mixer: THREE.AnimationMixer | null = null;

    loader.load(
      "/scene.gltf",
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(10, 10, 10);
        model.position.set(0, 0, -50);
        scene.add(model);
        scene.userData.robot = model;

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => {
            mixer!.clipAction(clip).play();
          });
        }

        // Timed appearance
        setTimeout(() => setShowHeading(true), 8000);
        setTimeout(() => setShowSubtitle(true), 14000);
      },
      undefined,
      (error) => {
        console.error("Failed to load model:", error);
      }
    );

    // Responsive resize handler
    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;

      // Adjust FOV and camera position on resize for mobile
      if (width < 768) {
        camera.fov = 50;
        camera.position.set(0, 3, 15);
      } else {
        camera.fov = 35;
        camera.position.set(0, 6, 0);
      }

      camera.updateProjectionMatrix();
      composer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.elapsedTime;

      if (mixer) mixer.update(delta);

      if (scene.userData.robot) {
        scene.userData.robot.rotation.y += 0.001;
      }

      shaderMat.uniforms.iTime.value = elapsed;
      composer.render();
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", onResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "#000",
        zIndex: 0,
      }}
    >
      <div ref={mountRef} style={{ position: "absolute", inset: 0 }} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
          fontFamily: "var(--font-space-grotesk), sans-serif",
          fontWeight: "bold",
          zIndex: 10,
          textAlign: "center",
        }}
      >
        {showHeading && (
          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              transition: "opacity 1s ease",
              opacity: showHeading ? 1 : 0,
              color: "#71ca62",
              
            }}
          >
            One development. One marketing.
            <br />
            One team. All from one platform.
          </h1>
        )}

        {showSubtitle && (
          <div
            className="scrolling-subtitle"
            style={{
              position: "absolute",
              bottom: "8rem",
              width: "100vw",
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            <p
              style={{
                display: "inline-block",
                paddingLeft: "100%",
                animation: "scroll-left-spiral 20s linear infinite",
                color: "#a259ff",
                fontSize: "1.8rem",
              }}
            >
              We help startups go from concept to IRL MVP launch with unified
              development & digital marketing, cutting dependencies on multiple
              vendors so you can launch faster and scale smarter.
            </p>
          </div>
        )}
      </div>

      {/* Scoped Keyframes for scrolling animation */}
      <style>{`
        @keyframes scroll-left-spiral {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
