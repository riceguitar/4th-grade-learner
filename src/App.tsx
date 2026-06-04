import { useScene } from '@/state/sceneStore'
import { SceneFrame } from '@/scenes/SceneFrame'
import { TitleScene } from '@/scenes/TitleScene'
import { VillageMapScene } from '@/scenes/VillageMapScene'
import { ChapterScene } from '@/scenes/ChapterScene'
import { PracticeScene } from '@/scenes/PracticeScene'
import { DecorateScene } from '@/scenes/DecorateScene'
import { RewardScene } from '@/scenes/RewardScene'
import { FinaleScene } from '@/scenes/FinaleScene'
import { DashboardScene } from '@/scenes/DashboardScene'
import type { SceneName } from '@/state/sceneStore'

/**
 * App — the whole game is a scene stack. We switch on the current scene name
 * and render it inside the persistent <SceneFrame> (starfield + companion +
 * paper stage). Keying the active scene by name forces a clean remount as Alana
 * moves between beats, so each scene starts fresh.
 */
export default function App() {
  const name = useScene((s) => s.name)
  return <SceneFrame>{renderScene(name)}</SceneFrame>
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
