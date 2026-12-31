import type { ScreenId } from '../data/catalog';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <section className="screen screen--home" aria-labelledby="home-title">
      <div className="home-hero-media">
        <img
          src="./assets/campaign-hero.jpg"
          alt="Two Black women modeling the GymCandi ivory and espresso contour zip-front bra and high-rise contrast-piping leggings in warm studio light"
          className="hero-img"
          width={1086}
          height={1448}
          decoding="async"
        />
      </div>

      <div className="screen-body home-body">
        <p className="eyebrow">01 / The first look</p>
        <h1 className="display-serif screen-title" id="home-title">
          The first look
        </h1>
        <p className="lead-copy">
          Luxury activewear designed around curves. A quieter shopping experience that makes fit easier to understand.
        </p>

        <button
          type="button"
          className="btn-primary btn-block"
          onClick={() => onNavigate('shop')}
        >
          Explore the collection
        </button>

        {/* Small-dose signature stripe divider (no copy or controls on stripe) */}
        <div className="stripe-band" aria-hidden="true" />

        <div className="editorial-pair">
          <img
            src="./assets/campaign-contour.jpg"
            alt="Side profile of the espresso Contour Set with ivory contrast piping during studio movement on a GymCandi yoga block"
            className="editorial-pair-img"
            width={1060}
            height={1484}
            loading="lazy"
            decoding="async"
          />
          <div className="editorial-pair-copy">
            <p className="eyebrow">Luxury in motion</p>
            <h2 className="display-serif editorial-subhead">Details kept in frame</h2>
            <p>
              Warm studio neutrals, matte fabric, and contrast piping — framed so seam placement and fit read clearly without zooming.
            </p>
          </div>
        </div>

        <footer className="screen-footer-note">
          <img
            src="./assets/monogram-gc-gold-trim.png"
            alt="Interlocking GC monogram"
            className="footer-monogram"
            width={1137}
            height={603}
          />
          <p>Supplied campaign references; not inventory or fit confirmation.</p>
        </footer>
      </div>
    </section>
  );
}
