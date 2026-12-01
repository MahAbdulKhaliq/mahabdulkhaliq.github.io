import { profile } from '../../content/profile.js'
import { education } from '../../content/education.js'
import Section from '../../components/Section/Section.jsx'
import Photo from '../../components/Photo/Photo.jsx'
import Icon from '../../components/Icon/Icon.jsx'
import Fold from '../../components/Fold/Fold.jsx'
import './About.css'

// Turns **phrase** into bold text. Splitting on the capture group leaves the
// bold phrases at the odd positions.
function emphasize(text) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

export default function About({ tab }) {
  return (
    <Section tab={tab}>
      <div className="about">
        {/* Above the text on a phone; in the right-hand column on a wide screen. */}
        {profile.aboutPortrait && (
          <figure className="about-figure">
            <Photo
              src={profile.aboutPortrait}
              alt={profile.aboutAlt || `${profile.firstName} ${profile.lastName}`}
              className="portrait about-photo"
            />
            {profile.aboutCaption && <figcaption className="meta about-caption">{profile.aboutCaption}</figcaption>}
          </figure>
        )}
        {/* Each part of the story, then education, opens on its own. Only
            the first starts open, so the page is a short list of titles on a
            phone but a visitor who clicks nothing still reads the opening. */}
        <div className="about-folds">
          {profile.about.map((group, index) => (
            <Fold key={group.heading} heading="h3" className="about-fold" title={group.heading} startOpen={index === 0}>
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
      </div>
    </Section>
  )
}
