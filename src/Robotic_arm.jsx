import React, { useEffect, useMemo } from 'react';
import { useGraph } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import * as THREE from 'three';

export function Model({ accion, ...props }) {
  const group = React.useRef();
  const { scene, animations } = useGLTF('/robotic_arm.glb');
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const anim = actions && actions['Root|RootAction'];
    
    if (!anim) return;

    Object.values(actions).forEach((a) => a.fadeOut(0.3));

    switch (accion) {
      case 'SOLDAR':
        anim.reset().setLoop(THREE.LoopOnce, 1).clampWhenFinished = true;
        anim.timeScale = 1; 
        anim.fadeIn(0.3).play();
        break;

      case 'DESATORNILLAR':
      case 'POSICION_INICIAL':
      case 'REGRESANDO_A_INICIO':
        anim.reset().setLoop(THREE.LoopOnce, 1).clampWhenFinished = true;
        anim.timeScale = -1; 
        anim.fadeIn(0.3).play();
        break;
        
      default:
        anim.stop().reset();
        break;
    }
  }, [accion, actions]);

  if (!nodes || !nodes.Base_RobotArm_0) {
    return null;
  }

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="3b98c6e953ea4ea5be91d8a4cd01847ffbx" rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="RobotArnParent" rotation={[-Math.PI / 2, 0, 0]} scale={100}>
                  <group name="Base">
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