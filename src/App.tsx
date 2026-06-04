import { lazy, Suspense, useEffect, useState } from 'react'
import { useScene, type SceneName } from '@/state/sceneStore'
import { getPlayer } from '@/sync/identity'
import { startAutoSync, stopAutoSync } from '@/sync/sync'
import { PlayerGate } from '@/scenes/PlayerGate'
import { SceneFrame } from '@/scenes/SceneFrame'
import { TitleScene } from '@/scenes/TitleScene'
import { VillageMapScene } from '@/scenes/VillageMapScene'
import { ChapterScene } from '@/scenes/ChapterScene'
import { PracticeScene } from '@/scenes/PracticeScene'
import { DecorateScene } from '@/scenes/DecorateScene'
import { RewardScene } from '@/scenes/RewardScene'
import { FinaleScene } from '@/scenes/FinaleScene'
import { DashboardScene } from '@/scenes/DashboardScene'

// The dollhouse carries ~500 inline-SVG pieces — lazy-load it so the main app
// stays light and that chunk only arrives when she steps inside a house.
const InteriorScene = lazy(() => import('@/scenes/InteriorScene').then((m) => ({ default: m.InteriorScene })))

/**
 * App — first, identify the player (nickname + age) so their village can sync to
 * the server and follow them across devices. Once we have a player, the whole
 * game is a scene stack rendered inside the persistent <SceneFrame>, and a
 * best-effort background autosave keeps the server copy up to date.
 */
export default function App() {
  const [player, setPlayerState] = useState(() => getPlayer())
  const name = useScene((s) => s.name)

  useEffect(() => {
    if (player) startAutoSync()
    return () => stopAutoSync()
  }, [player])

  if (!player) {
    return <PlayerGate onReady={() => setPlayerState(getPlayer())} />
  }

  return (
    <SceneFrame>
      <Suspense fallback={<div className="p-10 text-center font-serif text-inksoft">Opening the dollhouse…</div>}>
        {renderScene(name)}
      </Suspense>
    </SceneFrame>
  )
}

function renderScene(name: SceneName) {
  switch (name) {
    case 'title':
      return <TitleScene key="title" />
    case 'map':
      return <VillageMapScene key="map" />
    case 'chapter':
      return <ChapterScene key="chapter" />
    case 'practice':
      return <PracticeScene key="practice" />
    case 'decorate':
      return <DecorateScene key="decorate" />
    case 'interior':
      return <InteriorScene key="interior" />
    case 'reward':
      return <RewardScene key="reward" />
    case 'finale':
      return <FinaleScene key="finale" />
    case 'dashboard':
      return <DashboardScene key="dashboard" />
    default:
      return <TitleScene key="title-fallback" />
  }
}
