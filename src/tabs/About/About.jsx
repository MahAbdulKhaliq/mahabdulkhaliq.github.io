import { useId, useState } from 'react'
import { profile } from '../../content/profile.js'
import { education } from '../../content/education.js'
import Section from '../../components/Section/Section.jsx'
import Photo from '../../components/Photo/Photo.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Fold from '../../components/Fold/Fold.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import './About.css'

// Turns **phrase** into bold text. Splitting on the capture group leaves the
// bold phrases at the odd positions.
function emphasize(text) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

// The portrait and its caption. It's rendered twice: at the top of the first
// part of the story on a phone (so it's the first thing you see), and in the
// right-hand column on a wide screen. CSS hides whichever doesn't apply, so
// only one is ever seen or read out. The phone one (`shrinkable`) has a
// magnifying-glass button that enlarges it and shows the caption. It starts
// as a thumbnail, so it takes little room above the text.
function AboutFigure({ className, shrinkable = false }) {
  const [small, setSmall] = useState(shrinkable)
  const captionId = useId()
  if (!profile.aboutPortrait) return null
  const caption = profile.aboutCaption && (
    <figcaption className="meta caption about-caption">{profile.aboutCaption}</figcaption>
  )
  return (
    <figure className={`about-figure ${className}`} data-small={small || undefined}>
      <div className="about-photo-frame">
        <Photo
          src={profile.aboutPortrait}
          alt={profile.aboutAlt || `${profile.firstName} ${profile.lastName}`}
          className="portrait about-photo"
        />
        {shrinkable && (
          <button
            type="button"
            className="about-zoom"
            aria-label={small ? 'Enlarge photo' : 'Shrink photo'}
            aria-controls={caption ? captionId : undefined}
            aria-expanded={caption ? !small : undefined}
            onClick={() => setSmall((value) => !value)}
          >
            <Icon name={small ? 'zoom-in' : 'zoom-out'} />
          </button>
        )}
      </div>
      {shrinkable && caption ? (
        <Reveal id={captionId} open={!small}>
          {caption}
        </Reveal>
      ) : (
        caption
      )}
    </figure>
  )
}

export default function About({ tab }) {
  return (
    <Section tab={tab}>
      <div className="about">
        {/* Each part of the story, then education, opens on its own. Only
            the first starts open, so the page is a short list of titles on a
            phone but a visitor who clicks nothing still reads the opening. */}
        <div className="about-folds">
          {profile.about.map((group, index) => (
            <Fold key={group.heading} heading="h3" className="about-fold" title={group.heading} startOpen={index === 0}>
              {index === 0 && <AboutFigure className="about-figure-inline" shrinkable />}
              {group.paragraphs.map((paragraph) => (
                <p key={paragraph} className="prose">
                  {emphasize(paragraph)}
                </p>
              ))}
            </Fold>
          ))}

          <Fold heading="h3" className="about-fold" title="education">
            <ul className="plain">
              {education.map((item) => (
                <li key={item.school + item.credential} className="school">
                  <Icon name="cap" className="school-icon" />
                  <span>
                    <strong>{item.school}</strong>, {item.credential}
                    {item.dates && <span className="meta"> ({item.dates})</span>}
                  </span>
                </li>
              ))}
            </ul>
          </Fold>
        </div>
        {/* In the right-hand column on a wide screen. */}
        <AboutFigure className="about-figure-side" />
      </div>
    </Section>
  )
}
