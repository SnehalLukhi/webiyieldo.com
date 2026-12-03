import logo from '../assets/logoo.svg'

// Official Webyieldo logo, used as supplied. The source file has some empty canvas around
// the artwork, so the image sits inside a clipping box matching the artwork's real bounds
// (x 21.1, y 727.7, 5056.1 x 950.3 of a 5349 x 2402 canvas). Proportions are preserved.
const Logo = ({ className = 'h-8' }) => (
  <span
    role="img"
    aria-label="Webyieldo"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '5056.1 / 950.3' }}
  >
    <img
      src={logo}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '105.793%', left: '-0.417%', top: '-76.57%', height: 'auto' }}
    />
  </span>
)

export default Logo
