import React, { useRef, useEffect, useState } from 'react';
import { Scan, AlertOctagon, Activity, Database, Crosshair } from 'lucide-react';
import * as THREE from 'three';

interface AnomalyData {
  id: string;
  name: string;
  type: string;
  size: string;
  desc: string;
  color: number;
  pos: { x: number; y: number; z: number };
  geometry: string;
}

export default function UniversalSimulation() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeAnomaly, setActiveAnomaly] = useState<AnomalyData | null>(null);

  // --- DADOS DAS ANOMALIAS (GLITCHES DO UNIVERSO) ---
  const ANOMALIES_DATA = [
    {
      id: 'HERCULES_WALL',
      name: "HERCULES-CORONA BOREALIS",
      type: "MURALHA GALÁCTICA",
      size: "10 Gly (Bilhão Anos-Luz)",
      desc: "Estrutura massiva que viola o limite de tempo do Big Bang. Um erro de compilação gravitacional.",
      color: 0xff4444, // Vermelho Alerta
      pos: { x: 0, y: 0, z: 0 },
      geometry: 'WALL'
    },
    {
      id: 'GRB_RING',
      name: "THE GIANT GRB RING",
      type: "ANEL DE RAIOS GAMA",
      size: "5.6 Gly",
      desc: "Padrão circular perfeito de explosões cataclísmicas. Probabilidade estatística nula.",
      color: 0x4488ff, // Azul Energético
      pos: { x: -60, y: 30, z: -40 },
      geometry: 'RING'
    },
    {
      id: 'HUGE_LQG',
      name: "HUGE-LQG",
      type: "LARGE QUASAR GROUP",
      size: "4.0 Gly",
      desc: "Cluster de núcleos ativos com densidade de energia impossível.",
      color: 0xffaa00, // Laranja/Ouro
      pos: { x: 60, y: -20, z: 40 },
      geometry: 'CLUSTER'
    }
  ];

  useEffect(() => {
    initSimulation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initSimulation = () => {

    // 1. SETUP DE CENA (O VÁCUO)
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020205, 0.0015); // Profundidade atmosférica escura

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
    camera.position.set(0, 40, 180);

    const renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true, 
        powerPreference: "high-performance" 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    if (mountRef.current) {
        mountRef.current.innerHTML = '';
        mountRef.current.appendChild(renderer.domElement);
    }

    // 2. GERAR A TEIA CÓSMICA (MATÉRIA ESCURA & GALÁXIAS)
    // Usaremos um algoritmo de ruído fractal para criar filamentos realistas
    const particleCount = 8000;
    const galaxyGeo = new THREE.BufferGeometry();
    const galaxyPos = new Float32Array(particleCount * 3);
    const galaxySizes = new Float32Array(particleCount);
    
    for(let i=0; i<particleCount; i++) {
        // Algoritmo de "Filamentos" (Simulado via atratores trigonométricos)
        const u = Math.random();
        const v = Math.random();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        
        // Raio variável para criar "Vazios Cósmicos" (Voids) e "Filamentos"
        let r = 200 + Math.random() * 200;
        
        // Perturbação para criar aglomerados
        const noise = Math.sin(theta * 5) * Math.cos(phi * 5);
        r += noise * 50; 

        // Coordenadas
        const x = r * Math.sin(phi) * Math.cos(theta);
        const z = r * Math.cos(phi);
        let y = r * Math.sin(phi) * Math.sin(theta);

        // Achatar um pouco (Universo não é perfeitamente esférico na simulação visual)
        y *= 0.6;

        galaxyPos[i*3] = x;
        galaxyPos[i*3+1] = y;
        galaxyPos[i*3+2] = z;
        
        // Tamanho varia: Super-aglomerados são maiores
        galaxySizes[i] = Math.random() * 1.5;
    }

    galaxyGeo.setAttribute('position', new THREE.BufferAttribute(galaxyPos, 3));
    galaxyGeo.setAttribute('size', new THREE.BufferAttribute(galaxySizes, 1));

    // Material da Matéria Bariônica (Galáxias Normais)
    const galaxyMat = new THREE.PointsMaterial({
        color: 0xaaddff, // Azul Pálido
        size: 1.5,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending
    });
    const cosmicWeb = new THREE.Points(galaxyGeo, galaxyMat);
    scene.add(cosmicWeb);

    // 3. ESTRUTURA DE FILAMENTOS (LINHAS DE GRAVIDADE)
    // Conecta nós próximos para visualizar a rede
    const wireGeo = new THREE.BufferGeometry();
    // (Otimização: Criamos linhas apenas para uma amostra para não travar a GPU)
    const wirePoints = [];
    const sampleSize = 1000; 
    
    for(let i=0; i<sampleSize; i++) {
        const x1 = galaxyPos[i*3];
        const y1 = galaxyPos[i*3+1];
        const z1 = galaxyPos[i*3+2];

        // Procurar vizinhos
        for(let j=i+1; j<sampleSize; j++) {
            const x2 = galaxyPos[j*3];
            const y2 = galaxyPos[j*3+1];
            const z2 = galaxyPos[j*3+2];
            
            const dist = Math.sqrt((x1-x2)**2 + (y1-y2)**2 + (z1-z2)**2);
            
            if (dist < 30) { // Distância de conexão
                wirePoints.push(x1, y1, z1);
                wirePoints.push(x2, y2, z2);
            }
        }
    }
    wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePoints, 3));
    const wireMat = new THREE.LineBasicMaterial({
        color: 0x334466, // Azul Escuro (Matéria Escura)
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });
    const filaments = new THREE.LineSegments(wireGeo, wireMat);
    scene.add(filaments);


    // 4. INJETAR ANOMALIAS (OS ERROS DO SISTEMA)
    const anomalyMeshes: THREE.Object3D[] = [];

    ANOMALIES_DATA.forEach(data => {
        let mesh;
        
        if (data.geometry === 'WALL') {
            // Nuvem densa e alongada
            const count = 3000;
            const geo = new THREE.BufferGeometry();
            const pos = [];
            for(let k=0; k<count; k++) {
                const x = (Math.random()-0.5) * 150; // Longo
                const y = (Math.random()-0.5) * 30;  // Estreito
                const z = (Math.random()-0.5) * 30;
                pos.push(x, y, z);
            }
            geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
            const mat = new THREE.PointsMaterial({ color: data.color, size: 2, sizeAttenuation: true, opacity: 0.8, transparent: true });
            mesh = new THREE.Points(geo, mat);
        
        } else if (data.geometry === 'RING') {
            // Anel perfeito
            const count = 1500;
            const geo = new THREE.BufferGeometry();
            const pos = [];
            for(let k=0; k<count; k++) {
                const theta = Math.random() * Math.PI * 2;
                const r = 40 + (Math.random()-0.5)*5; // Raio 40 +/- dispersão
                const x = Math.cos(theta) * r;
                const y = (Math.random()-0.5) * 5; // Plano
                const z = Math.sin(theta) * r;
                pos.push(x, y, z);
            }
            geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
            const mat = new THREE.PointsMaterial({ color: data.color, size: 2.5, sizeAttenuation: true, opacity: 0.9, transparent: true, blending: THREE.AdditiveBlending });
            mesh = new THREE.Points(geo, mat);

        } else {
            // Cluster (Esfera Densa)
            const geo = new THREE.SphereGeometry(25, 32, 32);
            // Usando Wireframe para parecer um "nó de rede"
            const mat = new THREE.MeshBasicMaterial({ color: data.color, wireframe: true, transparent: true, opacity: 0.3 });
            mesh = new THREE.Mesh(geo, mat);
            
            // Adicionar núcleo brilhante
            const coreGeo = new THREE.SphereGeometry(10, 16, 16);
            const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });
            const core = new THREE.Mesh(coreGeo, coreMat);
            mesh.add(core);
        }

        mesh.position.set(data.pos.x, data.pos.y, data.pos.z);
        mesh.userData = data; // Dados para Raycasting
        scene.add(mesh);
        anomalyMeshes.push(mesh);
    });


    // --- INPUTS ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let mouseX = 0, mouseY = 0;
    
    const onMouseMove = (e: MouseEvent) => {
        // Normalizado para Raycaster
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        
        // Bruto para Rotação
        mouseX = (e.clientX - window.innerWidth/2) * 0.0005;
        mouseY = (e.clientY - window.innerHeight/2) * 0.0005;
    };
    window.addEventListener('mousemove', onMouseMove);


    // --- LOOP DE RENDERIZAÇÃO ---
    let time = 0;
    let animationId: number;
    
    const animate = () => {
        animationId = requestAnimationFrame(animate);
        time += 0.005;

        // Rotação Cósmica (O universo gira lentamente)
        cosmicWeb.rotation.y = time * 0.5;
        filaments.rotation.y = time * 0.5;

        // Rotação da Câmera (Mouse)
        camera.position.x += (mouseX * 300 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 300 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        // Animação das Anomalias
        anomalyMeshes.forEach(mesh => {
            // Elas giram em contra-rotação ou pulsam para destacar
            mesh.rotation.y -= 0.01; 
            mesh.rotation.x += 0.005;
            
            // Pulso
            const pulse = 1 + Math.sin(time * 5) * 0.05;
            mesh.scale.setScalar(pulse);
        });

        // Detecção de Hover
        raycaster.setFromCamera(mouse, camera);
        // Intersectar objetos anômalos
        // Nota: Raycasting em Points pode ser difícil, usamos esferas invisíveis ou proximidade
        const intersects = raycaster.intersectObjects(anomalyMeshes, true); // true para recursivo (filhos)

        if (intersects.length > 0) {
            // Encontrar o objeto pai que tem os dados
            let obj = intersects[0].object;
            while(!obj.userData.id && obj.parent) obj = obj.parent;
            
            if (obj.userData.id) {
                setActiveAnomaly(obj.userData);
                document.body.style.cursor = 'crosshair';
            }
        } else {
            setActiveAnomaly(null);
            document.body.style.cursor = 'default';
        }

        renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      
      // Dispose Three.js resources
      galaxyGeo.dispose();
      galaxyMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      
      anomalyMeshes.forEach(mesh => {
        if (mesh instanceof THREE.Mesh || mesh instanceof THREE.Points) {
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach(m => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
        // Dispose children
        mesh.traverse((child) => {
          if (child instanceof THREE.Mesh || child instanceof THREE.Points) {
            child.geometry.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach(m => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
      });
      
      renderer.dispose();
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-mono text-cyan-500 select-none">
      <div ref={mountRef} className="absolute inset-0 z-0" />

      {/* HUD SUPERIOR - SCANNER */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-cyan-400">
                <Scan size={20} className="animate-pulse" />
                <span className="text-sm font-bold tracking-[0.3em]">COSMIC_KERNEL_V1</span>
            </div>
            <div className="text-[10px] text-slate-500">
                RENDER: LSS (Large Scale Structure) // DATASET: ANOMALY_DETECT
            </div>
        </div>
        
        <div className="text-right">
            <div className="text-xs text-red-500 font-bold border border-red-900 bg-red-900/20 px-3 py-1 rounded animate-pulse">
                ALERTA DE HOMOGENEIDADE
            </div>
        </div>
      </div>

      {/* PAINEL DE DADOS DA ANOMALIA (DIREITA) */}
      <div className={`absolute top-1/2 right-10 transform -translate-y-1/2 w-80 transition-all duration-300 ${activeAnomaly ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
        {activeAnomaly && (
            <div className="bg-slate-900/90 border-l-4 p-6 backdrop-blur-xl shadow-2xl border-white/10" style={{ borderLeftColor: '#' + activeAnomaly.color.toString(16).padStart(6, '0') }}>
                <div className="flex justify-between items-start mb-4">
                    <AlertOctagon className="animate-bounce" size={24} color={'#' + activeAnomaly.color.toString(16).padStart(6, '0')} />
                    <span className="text-[10px] text-slate-400 tracking-widest border border-slate-700 px-2 py-0.5 rounded">
                        GLITCH DETECTADO
                    </span>
                </div>
                
                <h2 className="text-2xl font-black text-white leading-tight mb-1">{activeAnomaly.name}</h2>
                <div className="text-sm font-bold mb-4" style={{ color: '#' + activeAnomaly.color.toString(16).padStart(6, '0') }}>
                    TAMANHO: {activeAnomaly.size}
                </div>
                
                <div className="space-y-3 text-xs text-slate-300">
                    <p className="leading-relaxed border-l-2 border-slate-700 pl-3">
                        {activeAnomaly.desc}
                    </p>
                    <div className="bg-black/50 p-2 rounded text-slate-500 font-mono">
                        &gt; VIOLAÇÃO: Princípio Cosmológico<br/>
                        &gt; PROBABILIDADE: &lt; 0.00001%
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* MIRA CENTRAL */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-30 text-white">
        <Crosshair size={40} strokeWidth={1} />
      </div>

      {/* RODAPÉ DE STATUS */}
      <div className="absolute bottom-8 left-8 flex flex-col gap-2 pointer-events-none opacity-60">
        <div className="flex items-center gap-2 text-xs text-slate-400">
            <Database size={14} />
            <span>OBJETOS RENDERIZADOS: 8.000+</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
            <Activity size={14} />
            <span>SIMULAÇÃO: TEMPO REAL</span>
        </div>
      </div>

    </div>
  );
}
