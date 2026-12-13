import { createContext, useContext } from 'react'

export type SoundCue = 'click' | 'switch' | 'copy' | 'open' | 'close'

export interface SoundContextValue {
  enabled: boolean
  toggle: () => void
  play: (cue?: SoundCue) => void
}

export const SoundContext = createContext<SoundContextValue>({
  enabled: true,
  toggle: () => {},
  play: () => {},
})

export function useSound() {
  return useContext(SoundContext)
}
