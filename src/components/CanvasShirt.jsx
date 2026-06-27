import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

export default function CanvasShirt({
  color = '#FFFFFF',
  fabric = 'cotton',
  collarStyle = 'spread',
  cuffStyle = 'french',
  buttonMaterial = 'pearl',
  pocket = true,
  exploded = false,
  wireframe = false,
  monogramText = '',
  monogramPos = 'cuff'
}) {
  const shirtGroupRef = useRef();

  // Auto rotate the shirt slowly
  useFrame((state) => {
    if (shirtGroupRef.current && !exploded) {
      // Gentle auto-rotation
      shirtGroupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.25;
      shirtGroupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.08;
    }
  });

  // Material settings based on fabric choice
  const getFabricProps = () => {
    if (wireframe) {
      return {
        wireframe: true,
        color: '#C5A880',
        emissive: '#8F7142',
        emissiveIntensity: 0.8
      };
    }

    switch (fabric) {
      case 'silk': // Midnight Silk
        return {
          color: new THREE.Color(color),
          roughness: 0.15,
          metalness: 0.05,
          clearcoat: 0.8,
          clearcoatRoughness: 0.1,
          sheen: 1.0,
          sheenColor: new THREE.Color('#FFFFFF'),
          sheenRoughness: 0.2
        };
      case 'linen': // Imperial Linen
        return {
          color: new THREE.Color(color),
          roughness: 0.75,
          metalness: 0.0,
          clearcoat: 0.0,
          sheen: 0.2,
          sheenColor: new THREE.Color(color)
        };
      case 'cotton': // Egyptian Cotton
      default:
        return {
          color: new THREE.Color(color),
          roughness: 0.45,
          metalness: 0.0,
          clearcoat: 0.2,
          clearcoatRoughness: 0.4,
          sheen: 0.6,
          sheenColor: new THREE.Color('#FFFFFF')
        };
    }
  };

  // Button materials
  const getButtonProps = () => {
    if (wireframe) {
      return {
        wireframe: true,
        color: '#C5A880',
        emissive: '#C5A880'
      };
    }

    switch (buttonMaterial) {
      case 'gold':
        return {
          color: '#C5A880',
          roughness: 0.1,
          metalness: 0.9,
          clearcoat: 0.5
        };
      case 'obsidian':
        return {
          color: '#111111',
          roughness: 0.05,
          metalness: 0.2,
          clearcoat: 0.9
        };
      case 'pearl':
      default:
        return {
          color: '#F4F0EA',
          roughness: 0.2,
          metalness: 0.1,
          clearcoat: 0.8,
          transmission: 0.1 // semi translucent pearl look
        };
    }
  };

  // Displacement offsets for Exploded View
  const torsoOffset = 0;
  const sleeveLOffset = exploded ? -1.0 : 0;
  const sleeveROffset = exploded ? 1.0 : 0;
  const cuffLOffset = exploded ? -1.5 : 0;
  const cuffROffset = exploded ? 1.5 : 0;
  const collarOffset = exploded ? 0.7 : 0;
  const buttonsOffset = exploded ? 0.4 : 0;
  const placketOffset = exploded ? 0.25 : 0;
  const pocketOffset = exploded ? 0.3 : 0;

  const fabricProps = getFabricProps();
  const buttonProps = getButtonProps();

  return (
    <group ref={shirtGroupRef}>
      {/* 1. TORSO (Center Body) */}
      <mesh position={[0, torsoOffset, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 0.95, 2.4, 32]} />
        <meshPhysicalMaterial {...fabricProps} />
      </mesh>

      {/* 2. PLACKET (Front button band) */}
      <mesh position={[0, torsoOffset, 0.93 + placketOffset]} castShadow>
        <boxGeometry args={[0.15, 2.3, 0.05]} />
        <meshPhysicalMaterial {...fabricProps} />
      </mesh>

      {/* 3. BUTTONS (Arranged along the placket) */}
      {[-0.8, -0.4, 0, 0.4, 0.8].map((yVal, idx) => (
        <mesh
          key={idx}
          position={[0, yVal + torsoOffset, 0.97 + placketOffset + buttonsOffset]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
          <meshPhysicalMaterial {...buttonProps} />
        </mesh>
      ))}

      {/* 4. COLLAR */}
      <group position={[0, 1.2 + collarOffset, 0]}>
        {/* Main Neck Band */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.45, 0.25, 32]} />
          <meshPhysicalMaterial {...fabricProps} />
        </mesh>
        
        {/* Collar Points Left & Right */}
        {collarStyle === 'spread' && (
          <>
            <mesh position={[-0.24, -0.06, 0.38]} rotation={[0.2, -0.4, -0.25]} castShadow>
              <coneGeometry args={[0.16, 0.4, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
            <mesh position={[0.24, -0.06, 0.38]} rotation={[0.2, 0.4, 0.25]} castShadow>
              <coneGeometry args={[0.16, 0.4, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
          </>
        )}
        {collarStyle === 'classic' && (
          <>
            <mesh position={[-0.18, -0.08, 0.42]} rotation={[0.1, -0.2, -0.15]} castShadow>
              <coneGeometry args={[0.13, 0.45, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
            <mesh position={[0.18, -0.08, 0.42]} rotation={[0.1, 0.2, 0.15]} castShadow>
              <coneGeometry args={[0.13, 0.45, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
          </>
        )}
        {collarStyle === 'cutaway' && (
          <>
            <mesh position={[-0.32, -0.04, 0.32]} rotation={[0.3, -0.7, -0.4]} castShadow>
              <coneGeometry args={[0.18, 0.38, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
            <mesh position={[0.32, -0.04, 0.32]} rotation={[0.3, 0.7, 0.4]} castShadow>
              <coneGeometry args={[0.18, 0.38, 4]} />
              <meshPhysicalMaterial {...fabricProps} />
            </mesh>
          </>
        )}
      </group>

      {/* 5. SLEEVES */}
      {/* Left Sleeve */}
      <group position={[-0.9 + sleeveLOffset, 0.6, 0]} rotation={[0, 0, 0.6]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.22, 1.8, 16]} />
          <meshPhysicalMaterial {...fabricProps} />
        </mesh>
        {/* Left Cuff */}
        <mesh position={[0, -0.9 + cuffLOffset, 0]} rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.25, 0.25, 16]} />
          <meshPhysicalMaterial {...fabricProps} />
        </mesh>
        {/* Cuff Button */}
        {cuffStyle === 'french' && (
          <mesh position={[0.24, -0.9 + cuffLOffset, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.03, 16]} />
            <meshPhysicalMaterial {...buttonProps} />
          </mesh>
        )}
        {/* Monogram on left cuff */}
        {monogramText && monogramPos === 'cuff' && (
          <Text
            position={[0, -0.9 + cuffLOffset, 0.26]}
            rotation={[0, 0, 0]}
            fontSize={0.06}
            color="#C5A880"
            font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_53EsEs83WY3-Cd9unXgIT02bNY.woff"
          >
            {monogramText.toUpperCase()}
          </Text>
        )}
      </group>

      {/* Right Sleeve */}
      <group position={[0.9 + sleeveROffset, 0.6, 0]} rotation={[0, 0, -0.6]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.22, 1.8, 16]} />
          <meshPhysicalMaterial {...fabricProps} />
        </mesh>
        {/* Right Cuff */}
        <mesh position={[0, -0.9 + cuffROffset, 0]} rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.25, 0.25, 16]} />
          <meshPhysicalMaterial {...fabricProps} />
        </mesh>
        {/* Cuff Button */}
        {cuffStyle === 'french' && (
          <mesh position={[-0.24, -0.9 + cuffROffset, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.03, 16]} />
            <meshPhysicalMaterial {...buttonProps} />
          </mesh>
        )}
      </group>

      {/* 6. POCKET */}
      {pocket && (
        <group position={[-0.4, 0.3, 0.88 + pocketOffset]}>
          <mesh castShadow>
            <boxGeometry args={[0.35, 0.42, 0.03]} />
            <meshPhysicalMaterial {...fabricProps} />
          </mesh>
          {/* Monogram on chest pocket */}
          {monogramText && monogramPos === 'pocket' && (
            <Text
              position={[0, 0.05, 0.021]}
              fontSize={0.055}
              color="#C5A880"
              font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_53EsEs83WY3-Cd9unXgIT02bNY.woff"
            >
              {monogramText.toUpperCase()}
            </Text>
          )}
        </group>
      )}
    </group>
  );
}
