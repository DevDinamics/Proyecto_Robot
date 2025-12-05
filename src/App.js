import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles, Environment, ContactShadows } from '@react-three/drei';
// Importamos iconos extra: Settings (engrane) y Clock (reloj)
import { Flame, Box as BoxIcon, Eye, Zap, Activity, Scale, Settings, Clock, BarChart3, ShieldCheck, Cpu, Wifi, Gauge } from 'lucide-react';

// --- IMPORTAMOS TUS MODELOS ---
import { Model as BrazoRobot } from './Robot_arm_caja';       
import { Model as RobotSoldador } from './Robotic_arm';    
import { Jetta } from './jetta';                           
import { Loader } from './Loader';                         

// --- CONFIGURACIÓN ---
const SCALE_ROBOT_AMARILLO = 0.03; 
const SCALE_ROBOT_ROJO = 35; 
const PUNTO_DE_SOLDADURA = [1.5, 0.5, 0.5]; 

// --- ESTILOS (Fondo Oscuro Pro) ---
const styles = {
  // Fondo casi negro (#050505) para resaltar la UI
  contenedor: { width: '100vw', height: '100vh', background: '#050505', overflow: 'hidden', position: 'relative' },
  uiOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '30px' },
  botonera: { pointerEvents: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' },
  boton: (color, activo) => ({
    display: 'flex', alignItems: 'center', gap: '15px', padding: '15px 25px', width: '260px',
    border: 'none', borderRadius: '12px', 
    // Gradiente más oscuro cuando activo para elegancia
    background: activo ? `linear-gradient(90deg, ${color} 0%, rgba(10,10,10,0.9) 100%)` : 'rgba(20,20,25,0.6)', 
    borderLeft: `5px solid ${color}`,
    color: 'white', fontWeight: 'bold', fontSize: '14px', fontFamily: 'Segoe UI, sans-serif', 
    cursor: 'pointer',
    transform: activo ? 'scale(1.05) translateX(10px)' : 'scale(1)', 
    transition: 'all 0.3s ease',
    boxShadow: activo ? `0 0 20px ${color}40` : '0 4px 10px rgba(0,0,0,0.5)', // Sombra más oscura
    backdropFilter: 'blur(8px)'
  }),
  // Estilo especial para el botón de configuración
  botonConfig: (activo) => ({
    pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 15px',
    background: activo ? 'rgba(255, 165, 0, 0.1)' : 'rgba(30,30,30,0.6)', 
    border: activo ? '1px solid orange' : '1px solid #444', 
    borderRadius: '20px',
    color: activo ? 'orange' : '#888', 
    fontSize: '12px', cursor: 'pointer', width: 'fit-content', marginTop: '10px',
    backdropFilter: 'blur(5px)',
    transition: 'all 0.3s ease'
  }),
  panelEstado: {
    // Fondo oscuro translúcido
    pointerEvents: 'auto', background: 'rgba(10, 12, 16, 0.9)', backdropFilter: 'blur(15px)',
    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '15px', padding: '25px', width: '350px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.8)', // Sombra profunda
  },
  tituloPanel: {
    borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px', marginBottom: '15px',
    color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'space-between', letterSpacing: '1px'
  },
  datoRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '13px', borderBottom: '1px dashed rgba(255,255,255,0.05)', paddingBottom: '8px' },
  label: { color: '#64748b', display: 'flex', alignItems: 'center', gap: '8px' }, // Texto gris azulado
  valor: (color) => ({ color: color, fontWeight: 'bold', fontFamily: 'monospace', fontSize: '14px' }),
  statusBadge: { fontSize: '10px', background: '#22c55e', color: 'black', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }
};

const Boton = ({ label, color, icon: Icon, onClick, activo }) => (
  <button onClick={onClick} style={styles.boton(color, activo)}>
    <Icon size={24} color={activo ? 'white' : color} />
    <span>{label}</span>
  </button>
);

export default function App() {
  const [accion, setAccion] = useState('SUPERVISION'); 
  const [pesoSeleccionado, setPesoSeleccionado] = useState(10); 
  
  // Estado para controlar la "pausa de calibración"
  const [configurando, setConfigurando] = useState(false);

  const [estadoRobot, setEstadoRobot] = useState({
    velocidad: 0,
    carga: 0,
    consumo: 0,
    temperatura: 25,
  });

  const [datosFabrica, setDatosFabrica] = useState({
    oee: 94.2, calidad: 99.98, vibracion: 0.002, ciclosHora: 145, latencia: 12
  });
  
  const [rotacionCoche, setRotacionCoche] = useState([0, 0, 0]);
  const carRef = useRef();         
  const doorRef = useRef(); 

  // --- FUNCIÓN MODIFICADA: PAUSA REALISTA ---
  const togglePeso = () => {
    if (configurando) return; 

    setConfigurando(true); 
    
    setTimeout(() => {
      setPesoSeleccionado(prev => prev === 10 ? 15 : 10);
      setConfigurando(false); 
    }, 1500);
  };

  const activarAccion = (nuevaAccion) => {
    setAccion(nuevaAccion);
    if (!configurando) {
        actualizarDatosRobot(nuevaAccion, pesoSeleccionado);
    }
  };

  // Función auxiliar para calcular datos físicos
  const actualizarDatosRobot = (act, peso) => {
      switch (act) {
      case 'SOLDAR':
        setEstadoRobot({ velocidad: 120, carga: 0, consumo: 3.5, temperatura: 850 });
        setRotacionCoche([0, 0.5, 0]); 
        break;
      case 'ENSAMBLAR': 
        const esPesado = peso === 15;
        setEstadoRobot({ 
          velocidad: esPesado ? 30 : 60, 
          carga: peso, 
          consumo: esPesado ? 1.4 : 0.8, 
          temperatura: 65 
        });
        setRotacionCoche([0, 0, 0]);
        break;
      case 'SUPERVISION': 
      default:
        setEstadoRobot({ velocidad: 0, carga: 0, consumo: 0.2, temperatura: 24 });
        setRotacionCoche([0, 0, 0]);
        break;
    }
  }

  // Efecto para actualizar datos cuando termina la calibración
  useEffect(() => {
    if (accion === 'ENSAMBLAR' && !configurando) {
      actualizarDatosRobot('ENSAMBLAR', pesoSeleccionado); 
    }
  }, [pesoSeleccionado, configurando]);

  // Simulación de datos vivos
  useEffect(() => {
    const interval = setInterval(() => {
      if (accion !== 'SUPERVISION') {
        setEstadoRobot(prev => ({
          ...prev,
          temperatura: prev.temperatura + (Math.random() * 2 - 1),
          consumo: prev.consumo + (Math.random() * 0.05 - 0.025)
        }));
      }
      if (accion === 'SUPERVISION') {
         setDatosFabrica(prev => ({
            ...prev,
            oee: Math.min(99.9, Math.max(90, prev.oee + (Math.random() * 0.1 - 0.05))),
            vibracion: Math.abs(0.002 + (Math.random() * 0.001 - 0.0005)),
            latencia: Math.floor(12 + Math.random() * 5)
         }));
      }
    }, 500);
    return () => clearInterval(interval);
  }, [accion]);

  return (
    <div style={styles.contenedor}>
      <div style={styles.uiOverlay}>
        <div style={styles.botonera}>
          <Boton label="MODO SUPERVISIÓN" color="#06b6d4" icon={Eye} onClick={() => activarAccion('SUPERVISION')} activo={accion === 'SUPERVISION'} />
          <Boton label="SOLDAR CHASIS" color="#ef4444" icon={Flame} onClick={() => activarAccion('SOLDAR')} activo={accion === 'SOLDAR'} />
          <Boton label={`CARGAR CAJA (${pesoSeleccionado} KG)`} color="#3b82f6" icon={BoxIcon} onClick={() => activarAccion('ENSAMBLAR')} activo={accion === 'ENSAMBLAR'} />
          
          {/* Botón Configurar (Solo visible en ENSAMBLAR) */}
          {accion === 'ENSAMBLAR' && (
            <button 
                style={styles.botonConfig(configurando)} 
                onClick={togglePeso}
                disabled={configurando}
            >
                <Settings size={14} className={configurando ? "spin-icon" : ""} /> 
                {configurando ? "CALIBRANDO..." : `PESO DE CARGA: ${pesoSeleccionado} KG`}
            </button>
          )}
          <style>{`
            .spin-icon { animation: spin 1s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>
        </div>

        <div style={styles.panelEstado}>
          <div style={styles.tituloPanel}>
            {accion === 'SUPERVISION' ? (<><span>CENTRO DE COMANDO</span><span style={styles.statusBadge}>EN LÍNEA</span></>) : (<><span>TELEMETRÍA ROBOT</span><Activity size={18} color="#22c55e"/></>)}
          </div>

          {accion === 'SUPERVISION' ? (
            <>
               <div style={styles.datoRow}><span style={styles.label}><BarChart3 size={16}/> Indice OEE (Global)</span><span style={styles.valor('#06b6d4')}>{datosFabrica.oee.toFixed(2)}%</span></div>
               <div style={styles.datoRow}><span style={styles.label}><ShieldCheck size={16}/> Calidad Prod.</span><span style={styles.valor('#4ade80')}>{datosFabrica.calidad}%</span></div>
               <div style={styles.datoRow}><span style={styles.label}><Gauge size={16}/> Vibración Estructural</span><span style={styles.valor('#fbbf24')}>{datosFabrica.vibracion.toFixed(4)} G</span></div>
               <div style={styles.datoRow}><span style={styles.label}><Cpu size={16}/> Ciclos por Hora</span><span style={styles.valor('white')}>{datosFabrica.ciclosHora}</span></div>
               <div style={styles.datoRow}><span style={styles.label}><Wifi size={16}/> Latencia Red</span><span style={styles.valor('#94a3b8')}>{datosFabrica.latencia} ms</span></div>
               <div style={{marginTop: '15px', height: '4px', width: '100%', background: '#333', borderRadius: '2px', overflow: 'hidden'}}><div style={{height: '100%', width: '94%', background: 'linear-gradient(90deg, #06b6d4, #3b82f6)'}}></div></div>
               <div style={{textAlign: 'right', fontSize: '10px', color: '#666', marginTop: '5px'}}>EFICIENCIA OBJETIVO</div>
            </>
          ) : (
            <>
              <div style={styles.datoRow}>
                <span style={styles.label}><Zap size={16}/> Velocidad Eje</span>
                <span style={styles.valor('#60a5fa')}>
                    {configurando ? "---" : `${estadoRobot.velocidad} mm/s`}
                </span>
              </div>
              <div style={styles.datoRow}>
                <span style={styles.label}><Scale size={16}/> Carga Actual</span>
                <span style={styles.valor('#fbbf24')}>
                    {configurando ? "---" : `${estadoRobot.carga} kg`}
                </span>
              </div>
              <div style={styles.datoRow}>
                <span style={styles.label}><Activity size={16}/> Consumo</span>
                <span style={styles.valor('#c084fc')}>
                    {configurando ? "---" : `${estadoRobot.consumo.toFixed(2)} kW`}
                </span>
              </div>
              <div style={styles.datoRow}><span style={styles.label}><Flame size={16}/> Temperatura</span><span style={styles.valor(estadoRobot.temperatura > 500 ? '#ef4444' : '#4ade80')}>{Math.floor(estadoRobot.temperatura)}°C</span></div>
            </>
          )}
        </div>
      </div>

      <Canvas shadows camera={{ position: [6, 5, 9], fov: 45 }}> 
        <Suspense fallback={<Loader />}>
          
          {/* --- FONDO PROFUNDO PRO --- */}
          {/* Color de fondo del canvas para que no se vea nada "cortado" */}
          <color attach="background" args={['#101010']} />
          
          {/* Niebla para darle profundidad infinita (como un estudio) */}
          <fog attach="fog" args={['#101010', 10, 35]} />

          {/* Entorno para reflejos, pero esta vez sin 'background' para usar nuestro color sólido y niebla */}
          <Environment preset="warehouse" />

          <ambientLight intensity={0.4} />
          <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
          
          {accion === 'SOLDAR' && (
            <pointLight position={PUNTO_DE_SOLDADURA} intensity={2} color="orange" distance={4} decay={2} />
          )}

          <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} autoRotate={accion === 'SUPERVISION'} autoRotateSpeed={0.5} />

          {/* --- ROBOTS --- */}
          {(accion === 'SOLDAR' || accion === 'SUPERVISION') && (
            <RobotSoldador scale={SCALE_ROBOT_ROJO} position={accion === 'SUPERVISION' ? [7, -1, 1] : [-2, -1, 1]} rotation={[0, -2, 0]} accion={accion === 'SUPERVISION' ? 'POSICION_INICIAL' : accion} />
          )}

          {(accion === 'SUPERVISION' || accion === 'ENSAMBLAR') && (
            <BrazoRobot 
                scale={SCALE_ROBOT_AMARILLO} 
                position={accion === 'SUPERVISION' ? [-7, -1.2, -2] : [-1, -1.2, -1]} 
                rotation={[0, -1.5, 0]} 
                accion={configurando ? 'POSICION_INICIAL' : (accion === 'SUPERVISION' ? 'POSICION_INICIAL' : accion)} 
                textoCaja={`${pesoSeleccionado} KG`} 
            />
          )}

          {/* --- COCHE --- */}
          {accion !== 'ENSAMBLAR' && (
            <Jetta ref={carRef} scale={1.8} position={[1.5, -1, 0.5]} rotation={rotacionCoche} doorRef={doorRef} />
          )}

          {/* EFECTOS */}
          {accion === 'SOLDAR' && (
            <group position={PUNTO_DE_SOLDADURA}> 
              <Sparkles count={80} scale={4} size={6} speed={2} opacity={1} color="#ffaa00" noise={0.5} />
              <Sparkles count={20} scale={2} size={10} speed={0.4} opacity={0.5} color="white" />
            </group>
          )}


        </Suspense>
      </Canvas>
    </div>
  );
}