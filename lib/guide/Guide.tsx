'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createAvatar, type AvatarHandle } from '@bible-strong/avatar-react'
import limeBlob from './lime-blob.avatar.json'
import './guide.css'

// Fee Manager in-app guide: lime mascot + fixed English text bubble per screen
// + one recorded English clip per line. Same character, renderer and playback
// model as the Universe app. Fixed text only: the guide never reads student data.
export type GuideStep = { text: string; audio?: string }
export type GuideSteps = Record<string, GuideStep>

const LimeBlob = createAvatar(limeBlob as never)
const VKEY = 'guide.voice'
const player: { el: HTMLAudioElement | null } = { el: null }

function stopClip() {
  if (player.el) { player.el.pause(); player.el.currentTime = 0; player.el = null }
}

export function Guide({ screen, steps }: { screen: string; steps: GuideSteps }) {
  const step = steps[screen]
  const [voice, setVoice] = useState<boolean>(() => {
    try { const v = localStorage.getItem(VKEY); if (v) return v === 'on' } catch { /* ignore */ }
    return false // voice defaults OFF until the visitor turns it on
  })
  const [open, setOpen] = useState(true)
  const [host, setHost] = useState<Element | null>(null)
  const avatar = useRef<AvatarHandle>(null)

  // Render in-flow at the end of the main content so the guide reserves its
  // own space and never covers page text or controls.
  useEffect(() => {
    setHost(document.querySelector('.main .content') || document.querySelector('.content'))
  }, [])
  const voiceRef = useRef(voice); voiceRef.current = voice

  const play = (src?: string) => {
    stopClip()
    if (!src || !voiceRef.current) return
    const a = new Audio(src); a.volume = 0.9; player.el = a
    void a.play().catch(() => { /* needs a tap first or clip missing: text still shows */ })
  }

  // New screen: show its bubble again, bounce, play its clip, stop the old one.
  useEffect(() => {
    if (!step) { stopClip(); return }
    let seen = false
    try { seen = sessionStorage.getItem('guide.seen.' + screen) === '1' } catch { /* ignore */ }
    setOpen(!seen)
    if (!seen) {
      avatar.current?.poke('bounce', 1)
      play(step.audio)
      try { sessionStorage.setItem('guide.seen.' + screen, '1') } catch { /* ignore */ }
    }
    return () => stopClip()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen])

  // Autoplay is blocked until a tap: play the current clip on the first gesture if it never started.
  useEffect(() => {
    const first = () => { if (open && voiceRef.current && !player.el && step?.audio) play(step.audio) }
    window.addEventListener('pointerdown', first, { once: true })
    return () => window.removeEventListener('pointerdown', first)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, open])

  const toggleVoice = () => {
    const next = !voice
    setVoice(next); voiceRef.current = next
    try { localStorage.setItem(VKEY, next ? 'on' : 'off') } catch { /* ignore */ }
    if (!next) stopClip(); else play(step?.audio)
  }

  if (!step || !host) return null
  return createPortal(
    <div className="gd-root" role="complementary" aria-label="Guide">
      <button className="gd-mascot" aria-label="Show guide tip" onClick={() => { setOpen(true); avatar.current?.poke('bounce', 1); play(step.audio) }}>
        <LimeBlob ref={avatar} state="idle" size={64} />
      </button>
      <div className="gd-col">
        {open && (
          <div className="gd-bubble" key={screen}>
            {step.text}
            <button className="gd-x" aria-label="Close tip" onClick={() => { setOpen(false); stopClip() }}>&times;</button>
          </div>
        )}
        <button className="gd-voice" aria-pressed={voice} onClick={toggleVoice}>{voice ? 'Voice on' : 'Voice off'}</button>
      </div>
    </div>,
    host
  )
}
