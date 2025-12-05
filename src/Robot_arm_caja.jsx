/*
Tu archivo Robot_arm_caja.js (Robot Amarillo)
¡AHORA CON TEXTO EDITABLE EN LA CAJA!
*/

import React, { useRef, useEffect } from 'react'
import { useGLTF, useAnimations, Text } from '@react-three/drei' // <-- Importamos Text
import * as THREE from 'three'

export function Model({ accion, textoCaja = "2 TON", ...props }) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/robot_arm_caja.glb')
  const { actions } = useAnimations(animations, group)

  // 1. LOG DE ANIMACIONES
  useEffect(() => {
    if (actions) {
      // console.log('--- ANIMACIONES ROBOT CAJA ---', Object.keys(actions));
    }
  }, [actions]);

  // 2. CONTROL DE ANIMACIÓN INTELIGENTE
  useEffect(() => {
    let anim = null;
    if (actions) {
      const nombres = Object.keys(actions);
      if (nombres.length > 0) {
        anim = actions[nombres[0]]; 
      }
    }

    if (!anim) return;

    Object.values(actions).forEach((a) => {
      if (a !== anim) a.fadeOut(0.3);
    });

    switch (accion) {
      case 'ENSAMBLAR': // Cargar
        anim.reset().setLoop(THREE.LoopRepeat, Infinity).timeScale = 1;
        anim.fadeIn(0.3).play();
        break;

      case 'POSICION_INICIAL':
      default:
        anim.stop().reset();
        break;
    }
  }, [accion, actions]);

  if (!nodes) return null;

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="50c85fbcdbeb4b29b9e0fe7c7a4f8e64fbx" rotation={[Math.PI / 2, 0, 0]}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="Circle001" position={[-4.225, -25.158, 1.377]} rotation={[-Math.PI / 2, 0, 0]}>
                  
                  {/* --- AQUÍ ESTÁ EL CAMBIO --- */}
                  {/* Ocultamos el texto original y ponemos el nuestro */}
                  
                  {/* Original (Oculto): <group name="Text006" ...> ... </group> */}
                  
                  {/* Nuevo Texto 3D */}
                  <group position={[-75.16, -1.01, 3.86]} rotation={[0, 0, -Math.PI / 2]} scale={0.365}>
                     <Text
                        color="#FFD700" // Color Dorado
                        fontSize={35}   // Tamaño ajustado para tapar el original
                        position={[0, 0, 1]} // Un poquito salido para que no se traslape
                        anchorX="center"
                        anchorY="middle"
                        font="https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff" // Fuente estándar
                     >
                        {textoCaja}
                     </Text>
                  </group>

                  <mesh name="Circle001_08_-_Default_0" geometry={nodes['Circle001_08_-_Default_0'].geometry} material={materials['08_-_Default']} />
                </group>
                
                {/* ... Resto del modelo sin cambios ... */}
                <group name="Circle003" position={[-4.225, -19.174, 1.377]} rotation={[-Math.PI / 2, 0, 0]}>
                  <mesh name="Circle003_tech_pedestal_tech_pedestal_mat_0" geometry={nodes.Circle003_tech_pedestal_tech_pedestal_mat_0.geometry} material={materials.tech_pedestal_tech_pedestal_mat} />
                </group>
                <group name="Base" position={[-4.225, 1.754, 1.377]} rotation={[-Math.PI / 2, 0, 0]}>
                  <group name="Shoulder" position={[0.39, -0.391, 17.089]}>
                    <group name="UpperArm" position={[17.363, 0.581, 7.448]} rotation={[0, -0.016, 0]}>
                      <group name="ForeArm" position={[-0.316, 12.886, 48.232]} rotation={[0, 0.03, 0]}>
                        <group name="Hand" position={[41.145, -0.02, 8.614]}>
                          <group name="Finger" position={[12.328, 4.238, -0.945]} rotation={[0, -0.014, 0]}>
                            <group name="Box001" position={[4.401, -3.916, -81.426]}>
                              
                              {/* --- OTRO TEXTO EN LA CAJA (LADO 2) --- */}
                              <group position={[15.01, 0.03, 12.416]} rotation={[Math.PI / 2, 1.571, 0]} scale={0.078}>
                                <Text
                                    color="#FFD700"
                                    fontSize={120}
                                    position={[0, 0, 2]}
                                    anchorX="center"
                                    anchorY="middle"
                                 >
                                    {textoCaja}
                                 </Text>
                              </group>

                              <mesh name="Box001_09_-_Default_0" geometry={nodes['Box001_09_-_Default_0'].geometry} material={materials['09_-_Default']} />
                            </group>
                            <group name="Object_20" position={[-39.554, 12.929, -50.54]}>
                              <mesh name="Finger_Robot_obj_Finger_0" geometry={nodes.Finger_Robot_obj_Finger_0.geometry} material={materials.Robot_obj_Finger} />
                            </group>
                          </group>
                          <group name="Object_17" position={[-27.227, 17.167, -51.485]}>
                            <mesh name="Hand_Robot_obj_Hand_0" geometry={nodes.Hand_Robot_obj_Hand_0.geometry} material={materials.Robot_obj_Hand} />
                          </group>
                        </group>
                        <group name="Object_14" position={[13.918, 17.147, -42.871]}>
                          <mesh name="ForeArm_Robot_obj_ForeArm_0" geometry={nodes.ForeArm_Robot_obj_ForeArm_0.geometry} material={materials.Robot_obj_ForeArm} />
                        </group>
                      </group>
                      <group name="Object_11" position={[13.602, 30.033, 5.361]}>
                        <mesh name="UpperArm_Robot_obj_UpperArm_0" geometry={nodes.UpperArm_Robot_obj_UpperArm_0.geometry} material={materials.Robot_obj_UpperArm} />
                      </group>
                    </group>
                    <group name="Cylinder" position={[-6.648, -1.143, 6.552]}>
                      <group name="Object_27" position={[37.614, 31.756, 6.257]}>
                        <mesh name="Cylinder_Robot_obj_Cylinder_0" geometry={nodes.Cylinder_Robot_obj_Cylinder_0.geometry} material={materials.Robot_obj_Cylinder} />
                      </group>
                    </group>
                    <group name="Object_8" position={[30.966, 30.614, 12.809]}>
                      <mesh name="Shoulder_Robot_obj_Shoulder_0" geometry={nodes.Shoulder_Robot_obj_Shoulder_0.geometry} material={materials.Robot_obj_Shoulder} />
                    </group>
                  </group>
                  <group name="Object_5" position={[30.896, 30.621, 29.898]}>
                    <mesh name="Base_Robot_obj_Base_0" geometry={nodes.Base_Robot_obj_Base_0.geometry} material={materials.Robot_obj_Base} />
                  </group>
                </group>
                <group name="Circle002" position={[-4.225, -27.126, 1.377]} rotation={[-Math.PI / 2, 0, 0]} scale={1.135}>
                  <mesh name="Circle002_07_-_Default_0" geometry={nodes['Circle002_07_-_Default_0'].geometry} material={materials['07_-_Default']} />
                </group>
                <group name="Box002" position={[73.526, 0, 1.377]} rotation={[-Math.PI / 2, 0, 0]}>
                  <mesh name="Box002_15_-_Default_0" geometry={nodes['Box002_15_-_Default_0'].geometry} material={materials['15_-_Default']} />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/robot_arm_caja.glb')