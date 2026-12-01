import { useId, useState } from 'react'
import Reveal from '../Reveal/Reveal.jsx'
import './MoreInfo.css'

// Extra text kept closed under a "more info" toggle. The text comes first and
// the toggle under it, so the button stays right below whatever was read last.
export default function MoreInfo({ children }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <Reveal id={id} open={open}>
        {children}
      </Reveal>
      <button
        type="button"
        className="text-button reveal-toggle more-info-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'less info ▴' : 'more info ▾'}
      </button>
    </>
  )
}
