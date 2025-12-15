import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useState, useEffect } from 'react'
import * as THREE from 'three'

interface NeuralNetworkProps {
  mouseX: number
  mouseY: number
}

function NeuralNetwork({ mouseX, mouseY }: NeuralNetworkProps) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const { size, viewport } = useThree()

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2() },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color('#114A6B') },   // navy-500
        uColorSecondary: { value: new THREE.Color('#E8A784') }, // terra-500
        uColorAccent: { value: new THREE.Color('#DEC0AD') }     // sand-500
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform vec3 uColorPrimary;
        uniform vec3 uColorSecondary;
        uniform vec3 uColorAccent;
        varying vec2 vUv;

        // Noise function
        float hash(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        // Distance to line segment
        float distToSegment(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
          return length(pa - ba * h);
        }

        void main() {
          // Aspect ratio correction
          float aspect = uResolution.x / uResolution.y;
          vec2 uv = vUv;
          uv.x *= aspect;

          vec2 mouse = uMouse;
          mouse.x *= aspect;

          // Neural network grid configuration
          float gridSize = 8.0;
          float layerSpacing = 1.0 / gridSize;

          vec3 finalColor = vec3(0.0);
          float totalAlpha = 0.0;

          // Create neural network layers
          for(float layer = 0.0; layer < gridSize; layer++) {
            float layerX = (layer + 0.5) / gridSize;

            // Nodes per layer (varying - slowed down)
            float nodesInLayer = 4.0 + sin(layer * 0.5 + uTime * 0.1) * 2.0;

            for(float node = 0.0; node < 8.0; node++) {
              if(node >= nodesInLayer) continue;

              float nodeY = (node + 0.5) / nodesInLayer;

              // Add organic movement (slowed down)
              vec2 offset = vec2(
                sin(uTime * 0.1 + layer * 1.5 + node) * 0.015,
                cos(uTime * 0.15 + layer * 2.0 + node * 1.5) * 0.02
              );

              vec2 nodePos = vec2(layerX, nodeY) * vec2(aspect, 1.0) + offset;

              // Distance from pixel to node
              float distToNode = length(uv - nodePos);

              // Distance from node to mouse
              float distNodeMouse = length(nodePos - mouse);

              // Mouse proximity effect (stronger near cursor)
              float mouseInfluence = smoothstep(0.4, 0.0, distNodeMouse);
              float baseVisibility = 0.10 + mouseInfluence * 0.90;

              // Color based on layer depth (slowed color transition)
              float layerProgress = layer / gridSize;
              vec3 nodeColor = mix(
                mix(uColorPrimary, uColorAccent, layerProgress),
                uColorSecondary,
                sin(uTime * 0.2 + layer) * 0.5 + 0.5
              );

              // Draw node
              float nodeSize = 0.006 + mouseInfluence * 0.004;
              float nodeSolid = smoothstep(nodeSize, nodeSize - 0.002, distToNode);
              float nodeGlow = 0.002 / (distToNode + 0.001);

              float nodeAlpha = (nodeSolid + nodeGlow * 0.5) * baseVisibility;
              finalColor += nodeColor * nodeAlpha;
              totalAlpha += nodeAlpha;

              // Connections to next layer
              if(layer < gridSize - 1.0) {
                float nextLayer = layer + 1.0;
                float nextLayerX = (nextLayer + 0.5) / gridSize;
                float nextNodesInLayer = 4.0 + sin(nextLayer * 0.5 + uTime * 0.1) * 2.0;

                for(float nextNode = 0.0; nextNode < 8.0; nextNode++) {
                  if(nextNode >= nextNodesInLayer) continue;

                  // Dropout: 20% chance to skip this connection (neural network regularization!)
                  float connectionHash = hash(vec2(layer * 100.0 + node, nextLayer * 100.0 + nextNode));
                  if(connectionHash < 0.2) continue; // 20% dropout rate

                  float nextNodeY = (nextNode + 0.5) / nextNodesInLayer;
                  vec2 nextOffset = vec2(
                    sin(uTime * 0.1 + nextLayer * 1.5 + nextNode) * 0.015,
                    cos(uTime * 0.15 + nextLayer * 2.0 + nextNode * 1.5) * 0.02
                  );
                  vec2 nextNodePos = vec2(nextLayerX, nextNodeY) * vec2(aspect, 1.0) + nextOffset;

                  // Only draw connections if nodes or connection are near mouse
                  vec2 midPoint = (nodePos + nextNodePos) * 0.5;
                  float distLineMouse = length(midPoint - mouse);
                  float connectionVisibility = smoothstep(0.35, 0.0, distLineMouse);

                  // Base visibility for connection structure (increased for better visibility)
                  float baseConnectionVis = 0.05;
                  connectionVisibility = baseConnectionVis + connectionVisibility * (1.0 - baseConnectionVis);

                  if(connectionVisibility > 0.01) {
                    float d = distToSegment(uv, nodePos, nextNodePos);
                    float lineWidth = 0.0008;
                    float lineAlpha = smoothstep(lineWidth, lineWidth - 0.0003, d);

                    // Data flow pulse along connection
                    vec2 lineDir = nextNodePos - nodePos;
                    float lineLength = length(lineDir);
                    vec2 toPixel = uv - nodePos;
                    float alongLine = dot(toPixel, normalize(lineDir)) / lineLength;

                    // Multiple pulses traveling along the line (slowed down)
                    float pulseSpeed = 0.4;
                    float pulse1 = mod(uTime * pulseSpeed - alongLine * 2.0 + layer * 0.3, 2.0);
                    float pulse2 = mod(uTime * pulseSpeed - alongLine * 2.0 + layer * 0.3 + 1.0, 2.0);

                    float dataPulse = smoothstep(0.0, 0.1, pulse1) * smoothstep(0.3, 0.1, pulse1);
                    dataPulse += smoothstep(0.0, 0.1, pulse2) * smoothstep(0.3, 0.1, pulse2);

                    // Connection color with pulse
                    vec3 connectionColor = mix(nodeColor, uColorSecondary, 0.3);
                    float finalLineAlpha = lineAlpha * connectionVisibility * (0.4 + dataPulse * 1.2);

                    finalColor += connectionColor * finalLineAlpha;
                    totalAlpha += finalLineAlpha * 0.5;
                  }
                }
              }
            }
          }

          // Ambient glow near mouse
          float mouseGlow = smoothstep(0.3, 0.0, length(uv - mouse));
          finalColor += uColorPrimary * mouseGlow * 0.08;
          totalAlpha += mouseGlow * 0.08;

          gl_FragColor = vec4(finalColor, totalAlpha);
        }
      `
    })
  }, [])

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material) {
      const mat = meshRef.current.material as THREE.ShaderMaterial
      mat.uniforms.uTime.value = state.clock.elapsedTime
      mat.uniforms.uResolution.value.set(size.width, size.height)

      const currentMouse = mat.uniforms.uMouse.value
      // Smooth mouse tracking - let shader handle aspect ratio
      const targetX = (mouseX + 1) / 2
      const targetY = (mouseY + 1) / 2

      currentMouse.x += (targetX - currentMouse.x) * 0.1
      currentMouse.y += (targetY - currentMouse.y) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

export const GradientBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: -10, y: -10 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = -(event.clientY / window.innerHeight) * 2 + 1
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Deep background */}
      <div className="absolute inset-0 bg-[#0f0f0f]" />

      {/* Complex gradient background with Tailwind colors */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(17, 74, 107, 0.4) 0%, transparent 40%),
            radial-gradient(circle at 80% 80%, rgba(232, 167, 132, 0.35) 0%, transparent 45%),
            radial-gradient(circle at 60% 40%, rgba(222, 192, 173, 0.25) 0%, transparent 35%),
            radial-gradient(ellipse at 30% 70%, rgba(17, 74, 107, 0.3) 0%, transparent 40%),
            radial-gradient(ellipse at 90% 30%, rgba(232, 167, 132, 0.2) 0%, transparent 50%)
          `
        }}
      />

      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            linear-gradient(135deg,
              rgba(17, 74, 107, 0.15) 0%,
              transparent 30%,
              rgba(232, 167, 132, 0.15) 50%,
              transparent 70%,
              rgba(222, 192, 173, 0.1) 100%
            )
          `,
          backgroundSize: '200% 200%',
          animation: 'gradientShift 20s ease infinite'
        }}
      />

      {/* Three.js Neural Network */}
      <Canvas
        orthographic
        camera={{ position: [0, 0, 5], zoom: 1 }}
        style={{ width: '100%', height: '100%' }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <NeuralNetwork mouseX={mousePosition.x} mouseY={mousePosition.y} />
      </Canvas>
    </div>
  )
}
