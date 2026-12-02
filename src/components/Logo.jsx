import logoLight from '../assets/Webiyieldo_5.svg'
import logoOnDark from '../assets/Webiyieldo_5_ondark.svg'

// Official Webiyieldo logo, used as supplied. The source file has some empty canvas around
// the artwork, so the image sits inside a clipping box matching the artwork's real bounds
// (x 21.1, y 727.7, 5320.5 x 950.3 of a 5349 x 2402 canvas). Proportions are preserved.
// The file's dark letters are near-black, so tone="dark" (graphite backgrounds, e.g. the
// footer) swaps in a copy with only those letters recoloured to the site's off-white.
const Logo = ({ tone = 'light', className = 'h-8' }) => (
  <span
    role="img"
    aria-label="Webiyieldo"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '5320.5 / 950.3' }}
  >
    <img
      src={tone === 'dark' ? logoOnDark : logoLight}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '100.536%', left: '-0.397%', top: '-76.58%', height: 'auto' }}
    />
  </span>
)

export default Logo
