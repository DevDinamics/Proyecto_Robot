/*
Tu archivo Robotic_arm.js (El de SOLDAR)
¡VERSIÓN FINAL CORREGIDA Y SIMPLIFICADA!
Este robot no necesita avisar cuando termina,
así que no usa la lógica complicada de 'onAnimacionTerminada'.
*/

// 1. Imports
import React, { useEffect, useMemo, useRef } from 'react';
import { useGraph } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import * as THREE from 'three';

// 2. Props: Este robot es simple.
// ¡Solo necesita 'accion'!
// Borramos 'handRef' y 'onAnimacionTerminada' de aquí.
export function Model({ accion, ...props }) {
  const group = React.useRef();
  const { scene, animations } = useGLTF('/robotic_arm.glb');
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);
  const { actions } = useAnimations(animations, group);

  // 3. Un solo useEffect para TODA la lógica de animación
  useEffect(() => {
    // Añadimos un "guardia" (actions &&) por si acaso
    const anim = actions && actions['Root|RootAction'];
    
    // Si la animación no está lista, no hagas nada.
    if (!anim) {
      return;
    }

    // Detenemos cualquier animación anterior
    Object.values(actions).forEach((a) => a.fadeOut(0.3));

    // 4. Lógica de acciones para ESTE robot
    switch (accion) {
      case 'SOLDAR':
        console.log("Robot Soldador: ¡Soldando!");
        anim.reset().setLoop(THREE.LoopOnce, 1).clampWhenFinished = true;
        anim.timeScale = 1; // Hacia adelante
        anim.fadeIn(0.3).play();
        break;

      case 'DESATORNILLAR':
        console.log("Robot Soldador: ¡Desatornillando!");
        anim.reset().setLoop(THREE.LoopOnce, 1).clampWhenFinished = true;
        anim.timeScale = -1; // En reversa
        anim.fadeIn(0.3).play();
        break;

      case 'POSICION_INICIAL':
      case 'REGRESANDO_A_INICIO': // Reacciona a ambas
        console.log("Robot Soldador: Regresando a inicio (suave)...");
        // Para el regreso "suave" que querías
        anim.reset().setLoop(THREE.LoopOnce, 1).clampWhenFinished = true;
        anim.timeScale = -1; // En reversa
        anim.fadeIn(0.3).play();
        break;
        
      // Si la acción es de 'ENSAMBLAR', este robot no hace nada (se oculta)
      case 'ENSAMBLAR_IR':
      case 'ENSAMBLAR_REGRESAR':
      default:
        // Por defecto, lo dejamos quieto en el frame 0
        anim.stop();
        anim.reset();
        break;
    }
  }, [accion, actions]); // Fin del useEffect


  // 5. ¡EL "GUARDIA DE ACERO"!
  // (Para evitar el error 'geometry')
  // Revisa la primera pieza que se va a dibujar
  if (!nodes || !nodes.Base_RobotArm_0) {
    return null;
  }

  // 6. El Render (El JSX original)
  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="3b98c6e953ea4ea5be91d8a4cd01847ffbx" rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="RobotArnParent" rotation={[-Math.PI / 2, 0, 0]} scale={100}>
                  <group name="Base">
                    {/* Esta es la primera pieza que se dibuja */}
                    <mesh name="Base_RobotArm_0" geometry={nodes.Base_RobotArm_0.geometry} material={materials.RobotArm} />
                  </group>
                </group>
                <group name="Root" rotation={[Math.PI, 0, 0]} scale={6.615}>
                  <group name="Object_8">
                    <primitive object={nodes._rootJoint} />
                    <group name="Object_44" position={[-0.404, 13.05, 0.305]} rotation={[0, 0, Math.PI / 2]} scale={100} />
                    <skinnedMesh name="Object_45" geometry={nodes.Object_45.geometry} material={materials.RobotArm} skeleton={nodes.Object_45.skeleton} />
                  </group>
                </group>
                <group name="Cable" position={[-0.404, 13.05, 0.305]} rotation={[0, 0, Math.PI / 2]} scale={100} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/robotic_arm.glb');