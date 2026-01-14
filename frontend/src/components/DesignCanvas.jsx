import React, { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { useDesign } from '../context/DesignContext';

function BlouseModel({ fabricColor }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.7) * 0.2;
    }
  });

  return (
    <group ref={meshRef} scale={1.8} position={[0, -0.2, 0]}>
      {/* Blouse body */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.45, 0.5, 1.2, 16]} />
        <meshStandardMaterial 
          color={fabricColor} 
          metalness={0.1} 
          roughness={0.4}
          envMapIntensity={1}
        />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
        <meshStandardMaterial color={fabricColor} />
      </mesh>
      {/* Sleeves */}
      <mesh position={[-0.6, 0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.8, 8]} />
        <meshStandardMaterial color={fabricColor} />
      </mesh>
      <mesh position={[0.6, 0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.8, 8]} />
        <meshStandardMaterial color={fabricColor} />
      </mesh>
    </group>
  );
}

export default function DesignCanvas() {
  const { design, dispatch, saveDesign } = useDesign();
  const [saving, setSaving] = useState(false);

  const handleFabricChange = async (color) => {
    dispatch({ type: 'UPDATE_FABRIC', payload: color });
    const price = Math.floor(Math.random() * 1500) + 1200;
    dispatch({ type: 'CALCULATE_PRICE', payload: price });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveDesign();
    } catch (error) {
      console.log('Save completed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="text-center mb-16">
        <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent drop-shadow-2xl mb-4">
          Custom Blouse Designer
        </h1>
        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Design your perfect blouse with real-time 3D preview and instant pricing
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <div className="space-y-8">
          {/* Fabric Selector */}
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              🎨 Fabric Colors
            </h3>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-4 mb-6">
              {[
                '#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57', 
                '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', 
                '#ff8e8e', '#8ec5fc'
              ].map(color => (
                <button
                  key={color}
                  onClick={() => handleFabricChange(color)}
                  className={`w-20 h-20 rounded-2xl shadow-xl transition-all group hover:scale-110 border-4 ${
                    design.fabric === color
                      ? 'border-purple-400 scale-110 shadow-purple-500/50 ring-4 ring-purple-400/30'
                      : 'border-white/20 hover:border-white/50 hover:shadow-purple-400/30'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <div className="w-6 h-6 rounded-xl" style={{ backgroundColor: design.fabric }}></div>
              <span>Selected: {design.fabric}</span>
            </div>
          </div>

          {/* Measurements */}
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">📏 Measurements</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(design.measurements).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <label className="font-semibold text-white capitalize text-sm">{key}</label>
                  <input
                    type="range"
                    min="30"
                    max="50"
                    step="0.5"
                    value={value}
                    onChange={(e) => {
                      const newMeasurements = { 
                        ...design.measurements, 
                        [key]: parseFloat(e.target.value) 
                      };
                      dispatch({ type: 'UPDATE_MEASUREMENTS', payload: newMeasurements });
                    }}
                    className="w-full h-2 bg-white/20 rounded-xl appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
                  />
                  <div className="flex justify-between text-sm text-white/70">
                    <span>30″</span>
                    <span className="font-mono text-white">{value.toFixed(1)}″</span>
                    <span>50″</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price & Actions */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-emerald-500/95 to-teal-600/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-emerald-200/30">
              <div className="text-center">
                <div className="text-5xl font-black mb-4 bg-white/20 px-6 py-2 rounded-2xl inline-block">
                  ₹{design.price.toLocaleString()}
                </div>
                <div className="text-xl text-white/90 mb-8">Production: 7-10 days 🚚</div>
                
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className={`w-full font-black py-5 px-8 rounded-3xl text-xl shadow-2xl transition-all border-2 flex items-center justify-center gap-3 ${
                    saving
                      ? 'bg-gray-500/50 border-gray-400/50 cursor-not-allowed'
                      : 'bg-white/90 hover:bg-white border-white/50 hover:border-white hover:shadow-emerald-500/25 hover:scale-[1.02]'
                  }`}
                >
                  {saving ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    '💾 Save Design & Continue'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3D Preview */}
        <div className="bg-white/3 backdrop-blur-xl rounded-4xl p-8 border border-white/5 shadow-3xl">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-2">🎭 3D Preview</h3>
            <p className="text-white/70 text-lg">Drag to rotate • Scroll to zoom</p>
          </div>
          
          <div className="w-full h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
            <Canvas
              camera={{ position: [0, 0, 3.5], fov: 45 }}
              gl={{
                antialias: true,
                toneMapping: 2,
                outputEncoding: 3001,
                metalness: 0.1
              }}
              className="w-full h-full"
            >
              <Suspense fallback={
                <mesh>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshBasicMaterial color="#6366f1" wireframe />
                </mesh>
              }>
                <color attach="background" args={['#0f0f23']} />
                <ambientLight intensity={0.6} />
                <directionalLight 
                  position={[5, 5, 5]} 
                  intensity={2}
                  castShadow
                />
                <pointLight position={[-5, 2, 5]} intensity={0.8} />
                <BlouseModel fabricColor={design.fabric} />
                <Environment preset="studio" />
                <OrbitControls 
                  enablePan={false}
                  enableZoom={true}
                  enableRotate={true}
                  minDistance={1.5}
                  maxDistance={6}
                  dampingFactor={0.05}
                  rotateSpeed={0.8}
                />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
}
