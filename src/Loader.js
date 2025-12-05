import React, { useState, useEffect } from 'react';
import { Html, useProgress } from '@react-three/drei';

export function Loader() {
  const { progress } = useProgress();
  const [loadingText, setLoadingText] = useState('INICIALIZANDO MÓDULOS');

  // Efecto para cambiar el texto técnico mientras carga
  useEffect(() => {
    const textos = [
      'CARGANDO GEOMETRÍA...',
      'CALIBRANDO SENSORES...',
      'ESTABILIZANDO NÚCLEO...',
      'SINCRONIZANDO SERVOS...',
      'OPTIMIZANDO VRAM...',
      'CONECTANDO A LA MATRIZ...',
      'VERIFICANDO INTEGRIDAD...',
      'COMPILANDO SHADERS...'
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLoadingText(textos[i % textos.length]);
      i++;
    }, 2500); // Texto cambia cada 2.5 segundos (más lento)
    return () => clearInterval(interval);
  }, []);

  return (
    <Html center>
      {/* Contenedor Principal con efecto Glassmorphism y Borde Neón */}
      <div style={{
        width: '400px',
        padding: '30px',
        background: 'rgba(10, 15, 30, 0.85)',
        backdropFilter: 'blur(12px)',
        borderRadius: '4px', // Bordes más rectos para look industrial
        border: '1px solid rgba(6, 182, 212, 0.3)', // Borde cyan sutil
        boxShadow: '0 0 30px rgba(6, 182, 212, 0.15), inset 0 0 20px rgba(0,0,0,0.5)',
        fontFamily: "'Courier New', Courier, monospace", // Fuente técnica
        color: '#06b6d4', // Color Cyan principal
        position: 'relative',
        overflow: 'hidden'
      }}>
        
        {/* Decoraciones de Esquina (Estilo HUD) */}
        <div style={{position:'absolute', top:0, left:0, width:15, height:15, borderTop:'2px solid #06b6d4', borderLeft:'2px solid #06b6d4'}}/>
        <div style={{position:'absolute', top:0, right:0, width:15, height:15, borderTop:'2px solid #06b6d4', borderRight:'2px solid #06b6d4'}}/>
        <div style={{position:'absolute', bottom:0, left:0, width:15, height:15, borderBottom:'2px solid #06b6d4', borderLeft:'2px solid #06b6d4'}}/>
        <div style={{position:'absolute', bottom:0, right:0, width:15, height:15, borderBottom:'2px solid #06b6d4', borderRight:'2px solid #06b6d4'}}/>

        {/* Título del Sistema */}
        <div style={{
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '15px',
          fontSize: '12px',
          letterSpacing: '2px',
          color: '#94a3b8'
        }}>
          <span>SISTEMA KUKA-R9</span>
          <span style={{color: progress === 100 ? '#4ade80' : '#facc15'}}>
            {progress === 100 ? 'LISTO' : 'CARGANDO...'}
          </span>
        </div>

        {/* Barra de Progreso Exterior (Marco) */}
        <div style={{
          width: '100%',
          height: '6px',
          background: 'rgba(6, 182, 212, 0.1)',
          borderRadius: '2px',
          position: 'relative',
          marginBottom: '15px',
          overflow: 'hidden'
        }}>
          {/* Barra de Progreso Interior (Relleno) */}
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: '#06b6d4',
            boxShadow: '0 0 15px #06b6d4', // Resplandor neón
            transition: 'width 0.5s ease-out', // Transición más suave
            position: 'relative'
          }}>
            {/* Efecto de brillo que recorre la barra */}
            <div style={{
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
              transform: 'translateX(-100%)',
              animation: 'shimmer 3s infinite' // Animación más lenta (3s)
            }} />
          </div>
        </div>

        {/* Datos Técnicos Abajo */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          <span style={{textShadow: '0 0 5px rgba(6, 182, 212, 0.5)'}}>
            {loadingText}
          </span>
          <span>{Math.floor(progress)}%</span>
        </div>

        {/* Estilos de animación inyectados */}
        <style>
          {`
            @keyframes shimmer {
              100% { transform: translateX(100%); }
            }
          `}
        </style>

      </div>
    </Html>
  );
}