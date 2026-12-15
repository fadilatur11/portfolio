import { useState, useRef, useEffect } from 'react'

// Slowly detuned fifths. Only create an audio context on explicit opt-in.
export default function Ambience({ scene }) {
  const sound = useRef()
  const [on, setOn] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(
    () => () => {
      sound.current?.audio.close()
    },
    [],
  )
  useEffect(() => {
    if (!sound.current) return
    const { audio, tones } = sound.current
    tones.forEach(({ osc, hz }) =>
      osc.frequency.setTargetAtTime(
        hz * [1, 1.1892, 1.4983][scene],
        audio.currentTime,
        0.6,
      ),
    )
  }, [scene, on])
  async function toggle() {
    try {
      if (!sound.current) {
        const audio = new AudioContext()
        const volume = audio.createGain()
        volume.gain.value = 0
        volume.connect(audio.destination)
        const tones = [73.42, 110, 146.83, 147.12, 220, 293.66, 440].map(
          (hz, i) => {
            const osc = audio.createOscillator(),
              gain = audio.createGain()
            osc.frequency.value = hz
            gain.gain.value = 0.065 / (1 + i * 0.46)
            osc.connect(gain).connect(volume)
            osc.start()
            return { osc, hz }
          },
        )
        sound.current = { audio, volume, tones }
      }
      const { audio, volume } = sound.current
      await audio.resume()
      volume.gain.setTargetAtTime(
        on ? 0 : 1,
        audio.currentTime,
        on ? 0.07 : 0.55,
      )
      setOn(!on)
    } catch {
      setFailed(true)
    }
  }
  return (
    <button
      className="sound"
      disabled={failed}
      onClick={toggle}
      aria-pressed={on}
    >
      <span aria-hidden="true">
        {[6, 13, 19, 10, 16, 8, 4].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: -i * 0.19 + 's' }} />
        ))}
      </span>
      {failed ? 'Audio unavailable' : on ? 'Sound on' : 'Sound off'}
    </button>
  )
}
