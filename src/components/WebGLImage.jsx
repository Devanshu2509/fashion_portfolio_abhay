import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SETTINGS = { grid: 20, mouse: 0.22, strength: 0.08, relaxation: 0.93 };

/**
 * A premium WebGL Image component that replaces standard <img> tags.
 * Recreates the interactive mouse-distortion shader wave effect from negative-films.
 * Features automatic sizing, responsive coordinates, and memory cleanup.
 */
export default function WebGLImage({ src, alt = "WebGL Image", className = "" }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const materialRef = useRef(null);
  const textureRef = useRef(null);
  const dataTextureRef = useRef(null);
  const animationFrameId = useRef(null);

  const mouse = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, vX: 0, vY: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.offsetWidth;
    let height = container.offsetHeight;

    // 1. Initialize Scene and Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    // 2. Setup Data Texture (for mouse velocity grid)
    const gridSize = SETTINGS.grid;
    const totalSize = gridSize * gridSize * 4;
    const dataArray = new Float32Array(totalSize);
    
    // Fill alpha with 255 (opaque)
    for (let i = 3; i < totalSize; i += 4) {
      dataArray[i] = 255;
    }

    const dataTexture = new THREE.DataTexture(
      dataArray,
      gridSize,
      gridSize,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    dataTexture.magFilter = dataTexture.minFilter = THREE.NearestFilter;
    dataTextureRef.current = dataTexture;

    // 3. Load Main Texture
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(src, () => {
      setImageLoaded(true);
      // Trigger resize to fix aspect ratio once image is loaded
      handleResize();
    });
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    textureRef.current = texture;

    // 4. Custom Shaders (Mouse Wave/Distortion)
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D uDataTexture;
      uniform sampler2D uTexture;
      varying vec2 vUv;
      void main() {
        // Sample displacement grid (red and green channels represent offset)
        vec4 displacement = texture2D(uDataTexture, vUv);
        
        // Displace coordinate vector slightly based on mouse movement velocity
        vec2 distortedUv = vUv - 0.015 * displacement.rg;
        
        // Boundary clamping to prevent wrap-around lines
        distortedUv = clamp(distortedUv, 0.001, 0.999);
        
        gl_FragColor = texture2D(uTexture, distortedUv);
      }
    `;

    // 5. Create Material and Plane
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uDataTexture: { value: dataTexture },
      },
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false
    });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 6. Setup Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // 7. Mouse Event Handler
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const newX = (e.clientX - rect.left) / rect.width;
      const newY = (e.clientY - rect.top) / rect.height;

      mouse.current.vX = newX - mouse.current.prevX;
      mouse.current.vY = newY - mouse.current.prevY;
      mouse.current.prevX = mouse.current.x;
      mouse.current.prevY = mouse.current.y;
      mouse.current.x = newX;
      mouse.current.y = newY;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // 8. Grid Data Update Logic (Runs in animation loop)
    const updateDataTexture = () => {
      const data = dataTexture.image.data;
      const size = SETTINGS.grid;
      const relaxation = SETTINGS.relaxation;

      // Slowly decay existing grid velocity
      for (let i = 0; i < data.length; i += 4) {
        data[i] *= relaxation;
        data[i + 1] *= relaxation;
      }

      // Check if mouse movement is substantial
      if (Math.abs(mouse.current.vX) > 0.0001 || Math.abs(mouse.current.vY) > 0.0001) {
        const gridMouseX = size * mouse.current.x;
        const gridMouseY = size * (1 - mouse.current.y); // invert Y
        const maxDist = size * SETTINGS.mouse;
        const maxDistSq = maxDist * maxDist;
        const aspect = height / width;
        const strengthFactor = SETTINGS.strength * 100;

        for (let i = 0; i < size; i++) {
          for (let j = 0; j < size; j++) {
            const distance = (gridMouseX - i) ** 2 / aspect + (gridMouseY - j) ** 2;
            if (distance < maxDistSq) {
              const index = 4 * (i + size * j);
              const power = Math.min(10, maxDist / Math.sqrt(distance));
              data[index] += strengthFactor * mouse.current.vX * power;
              data[index + 1] -= strengthFactor * mouse.current.vY * power; // invert screen Y force
            }
          }
        }

        // Dampen velocity triggers
        mouse.current.vX *= 0.85;
        mouse.current.vY *= 0.85;
      }
      
      dataTexture.needsUpdate = true;
    };

    // 9. Main Loop
    const render = () => {
      updateDataTexture();
      renderer.render(scene, camera);
      animationFrameId.current = requestAnimationFrame(render);
    };
    render();

    // 10. Resize handler
    const handleResize = () => {
      if (!container || !renderer) return;
      width = container.offsetWidth;
      height = container.offsetHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    let resizeTimeout;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 100);
    };
    window.addEventListener('resize', onResize);

    // 11. Cleanup
    return () => {
      window.removeEventListener('resize', onResize);
      container.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId.current);

      renderer.dispose();
      material.dispose();
      geometry.dispose();
      texture.dispose();
      dataTexture.dispose();
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden w-full h-full select-none ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0" />
      {/* Fallback image for accessibility and during WebGL load */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 z-10 relative pointer-events-none ${
          imageLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
