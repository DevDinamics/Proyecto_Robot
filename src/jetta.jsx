import React from 'react'; // No necesitamos { useRef } si solo se usa en App.js
import { useGLTF } from '@react-three/drei';

export function Jetta({ doorRef, ...props }) {
  const { nodes, materials } = useGLTF('/2021_volkwagen_tiguan_x_380_tsi.glb');

  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <group rotation={[0, Math.PI / 2, 0]}>

          {/* LA CLAVE: Asegúrate de que la posición sea [0, 0, 0] */}
          <group ref={doorRef} position={[0, 0, 0]}>
            <mesh geometry={nodes['01_lf_door_metal_fj_chrome_0'].geometry} material={materials.chrome} />
            <mesh geometry={nodes['02_car_body_lf_door_carpaint_1_0'].geometry} material={materials.carpaint_1} />
            <mesh geometry={nodes['08_lf_door_plastic_fj_plastic_0'].geometry} material={materials.plastic} />
            <mesh geometry={nodes['24_lf_door_glass_glass_0'].geometry} material={materials.glass} />
            <mesh geometry={nodes['25_lf_door_plastic_plastic_0'].geometry} material={materials.plastic} />
            <mesh geometry={nodes['25_lf_door_plastic_1_plastic_0'].geometry} material={materials.plastic} />
            <mesh geometry={nodes['26_lf_door_black_plastic_plastic_0'].geometry} material={materials.plastic} />
            <mesh geometry={nodes['27_lf_door_metal_chrome_0'].geometry} material={materials.chrome} />
            <mesh geometry={nodes['28_lf_door_inner_map_c_door_inner_map_0'].geometry} material={materials.door_inner_map} />
            <mesh geometry={nodes['29_lf_door_mirror_mirror_0'].geometry} material={materials.mirror} />
            <mesh geometry={nodes['55_chebiao_lf_door_black_plastic_plastic_0'].geometry} material={materials.plastic} />
            <mesh geometry={nodes['55_chebiao_lf_door_metal_chrome_0'].geometry} material={materials.chrome} />
            <mesh geometry={nodes['58_lf_door_car_body_carpaint_2_0'].geometry} material={materials.carpaint_2} />
          </group>

          {/* El RESTO del coche (asegúrate de que no duplique las piezas de la puerta) */}
          <mesh geometry={nodes['22_inner_map_c_inner_map_0'].geometry} material={materials.inner_map} />
          <mesh geometry={nodes['22_inner_map_c_mirror_0'].geometry} material={materials.mirror} />
          <mesh geometry={nodes['01_car_body_carpaint_1_0'].geometry} material={materials.carpaint_1} />
          <mesh geometry={nodes['02_lr_door_metal_fj_chrome_0'].geometry} material={materials.chrome} />
          {/* ... resto de piezas ... */}
          <mesh geometry={nodes['68_hub_black_plastic_plastic_0'].geometry} material={materials.plastic} />
          <mesh geometry={nodes['68_hub_metal_chrome_0'].geometry} material={materials.chrome} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/2021_volkwagen_tiguan_x_380_tsi.glb');