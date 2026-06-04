import { renderToString } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { HouseView } from '@/decorate/HouseView'
import { ROOM_STICKERS } from '@/decorate/roomArt'
import type { Room } from '@/storage/store'

const kind = ROOM_STICKERS[0].kind
const noop = () => {}

function rooms(): Room[] {
  return [
    { id: 'bedroom', name: 'Bedroom', wallpaperId: 'wp', floorId: 'fl', items: [{ id: 'a', kind, surface: 'floor', x: 50, y: 90, z: 1, scale: 1, rot: 0 }] },
    { id: 'living', name: 'Living Room', wallpaperId: 'wp', floorId: 'fl', items: [] },
    { id: 'kitchen', name: 'Kitchen', wallpaperId: 'wp', floorId: 'fl', items: [] },
    { id: 'bathroom', name: 'Bathroom', wallpaperId: 'wp', floorId: 'fl', items: [] },
  ]
}

describe('HouseView (dollhouse cross-section)', () => {
  it('renders the four rooms as a house without throwing', () => {
    const html = renderToString(
      <HouseView
        rooms={rooms()}
        activeRoomId="bedroom"
        selectedId={null}
        live={null}
        registerRoomRef={noop}
        onSelectItem={noop}
        onRoomTap={noop}
        onRotateStart={noop}
        onResizeStart={noop}
      />,
    )
    for (const name of ['Bedroom', 'Living Room', 'Kitchen', 'Bathroom']) {
      expect(html).toContain(name)
    }
  })

  it('shows resize + rotate handles on the selected piece', () => {
    const html = renderToString(
      <HouseView
        rooms={rooms()}
        activeRoomId="bedroom"
        selectedId="a"
        live={null}
        registerRoomRef={noop}
        onSelectItem={noop}
        onRoomTap={noop}
        onRotateStart={noop}
        onResizeStart={noop}
      />,
    )
    expect(html).toMatch(/aria-label="Spin"/)
    expect(html).toMatch(/aria-label="Resize"/)
  })

  it('shows no handles when nothing is selected', () => {
    const html = renderToString(
      <HouseView
        rooms={rooms()}
        activeRoomId="bedroom"
        selectedId={null}
        live={null}
        registerRoomRef={noop}
        onSelectItem={noop}
        onRoomTap={noop}
        onRotateStart={noop}
        onResizeStart={noop}
      />,
    )
    expect(html).not.toMatch(/aria-label="Spin"/)
  })
})
