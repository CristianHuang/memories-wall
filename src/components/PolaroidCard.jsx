import { useState } from 'react'
import './PolaroidCard.css'

export default function PolaroidCard({
  image,
  caption = '',
  text = '',
  rotation = 0,
}) {
  const [flipped, setFlipped] = useState(false)

  const handleClick = () => {
    if (window.matchMedia('(hover: none)').matches) {
      setFlipped((prev) => !prev)
    }
  }

  return (
    <article
      className={`polaroid-wrapper${flipped ? ' is-flipped' : ''}`}
      style={{ '--rotation': `${rotation}deg` }}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Foto: ${caption || 'polaroid'}. Toca para ver el mensaje.`}
    >
      <div className="polaroid-tape" aria-hidden="true" />

      <div className="polaroid-card">
        <div className="polaroid-inner">
          <div className="polaroid-face polaroid-front">
            <div className="polaroid-frame">
              <div className="polaroid-photo">
                <img src={image} alt={caption || 'Recuerdo'} loading="lazy" />
              </div>
              {caption && <p className="polaroid-caption">{caption}</p>}
            </div>
          </div>

          <div className="polaroid-face polaroid-back">
            <div className="polaroid-frame polaroid-frame--back">
              <div className="polaroid-message">
                <p>{text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
