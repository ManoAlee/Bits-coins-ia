'use client'

/**
 * ANOMALIAS COSMOLÓGICAS
 * =======================
 * 
 * Visualização 3D de anomalias e glitches do universo:
 * 1. Hercules-Corona Borealis Great Wall
 * 2. Giant GRB Ring
 * 3. Huge-LQG (Large Quasar Group)
 * 
 * "O universo tem bugs no código fonte."
 */

import dynamic from 'next/dynamic'

// Dynamic import para evitar problemas de SSR com Three.js
const UniversalSimulation = dynamic(
  () => import('@/components/canvas/UniversalSimulation'),
  { ssr: false }
)

export default function AnomaliesPage() {
  return <UniversalSimulation />
}
