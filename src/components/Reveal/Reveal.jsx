import './Reveal.css'

// A region that slides open and closed. It is always rendered so it can
// animate; the button that controls it points here with aria-controls.
export default function Reveal({ id, open, children }) {
  return (
    <div id={id} className="reveal" data-open={open || undefined}>
      <div className="reveal-body">{children}</div>
    </div>
  )
}
