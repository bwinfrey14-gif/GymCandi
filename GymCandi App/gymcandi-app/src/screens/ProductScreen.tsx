import {
  COLORWAYS,
  GALLERY_VIEWS,
  STORE_URL,
  type ColorwayId,
  type FitTabId,
  type GalleryViewId,
  type InseamOptionId,
  type SampleSize
} from '../data/catalog';
import { ExternalArrowIcon } from '../components/Icons';

interface ProductScreenProps {
  colorway: ColorwayId;
  onColorwayChange: (color: ColorwayId) => void;
  activeView: GalleryViewId;
  onViewChange: (view: GalleryViewId) => void;
  selectedSize: SampleSize;
  selectedInseam: InseamOptionId;
  onOpenFitGuide: (tab: FitTabId) => void;
  onStoreClick: () => void;
}

export function ProductScreen({
  colorway,
  onColorwayChange,
  activeView,
  onViewChange,
  selectedSize,
  selectedInseam,
  onOpenFitGuide,
  onStoreClick
}: ProductScreenProps) {
  const colorSpec = COLORWAYS[colorway];
  const viewSpec = GALLERY_VIEWS.find((v) => v.id === activeView) ?? GALLERY_VIEWS[0];

  const mainImageSrc =
    activeView === 'front'
      ? colorSpec.frontImg
      : activeView === 'side'
        ? './assets/view-side-contour.jpg'
        : activeView === 'detail'
          ? './assets/view-detail-piping.jpg'
          : '';

  const mainImageAlt =
    activeView === 'front'
      ? colorSpec.frontAlt
      : activeView === 'side'
        ? 'Side profile of the espresso Contour Set with contrast piping along hip and leg'
        : activeView === 'detail'
          ? 'Close-up detail of the brushed gold front zipper, ivory contrast piping, and V-waistband seam'
          : '';

  return (
    <section className="screen screen--shop" aria-labelledby="shop-title">
      <div className="screen-topbar">
        <p className="eyebrow">Product preview</p>
        <span className="demo-pill">Demo product</span>
      </div>

      {/* Multi-view gallery: Front / Side / Back / Close-up Detail */}
      <div className="gallery" aria-label="Contour Set product angles">
        <div className="gallery-stage">
          {activeView === 'back' ? (
            <div className="gallery-back-placeholder">
              <img
                src="./assets/monogram-gc-gold-trim.png"
                alt=""
                className="placeholder-monogram"
                aria-hidden="true"
                width={1137}
                height={603}
              />
              <p className="eyebrow">Back view · Pending photo</p>
              <p className="placeholder-copy">
                Dedicated rear view showing high-rise V-back seam placement and matte finish will display here once selected.
              </p>
            </div>
          ) : (
            <img
              src={mainImageSrc}
              alt={mainImageAlt}
              className={
                activeView === 'detail'
                  ? 'gallery-img gallery-img--detail'
                  : activeView === 'side'
                    ? 'gallery-img gallery-img--contain'
                    : 'gallery-img'
              }
            />
          )}
          <span className="gallery-view-badge">{viewSpec.label}</span>
        </div>

        <div className="gallery-thumbs" role="tablist" aria-label="Select product angle">
          {GALLERY_VIEWS.map((view) => {
            const isSelected = view.id === activeView;
            const thumbSrc = view.id === 'front' ? colorSpec.frontImg : view.thumbSrc;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={isSelected ? 'thumb-btn is-active' : 'thumb-btn'}
                onClick={() => onViewChange(view.id)}
              >
                {view.id === 'back' ? (
                  <span className="thumb-back-icon" aria-hidden="true">
                    GC
                  </span>
                ) : (
                  <img src={thumbSrc} alt="" />
                )}
                <span>{view.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* All shopping and fit info strictly on solid Ivory surface */}
      <div className="screen-body shop-body">
        <h1 className="display-serif screen-title" id="shop-title">
          Contour Set
        </h1>
        <p className="product-sub">Demo product · Sculpted matte finish with contrast piping</p>

        {/* Minimal colorway switcher */}
        <div className="control-group">
          <div className="control-label-row">
            <span className="control-label">Colorway</span>
            <span className="control-value">{colorSpec.display}</span>
          </div>
          <div className="swatch-row" role="radiogroup" aria-label="Select colorway">
            {(['espresso', 'ivory'] as ColorwayId[]).map((id) => {
              const selected = colorway === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={selected ? 'swatch-btn is-selected' : 'swatch-btn'}
                  onClick={() => {
                    onColorwayChange(id);
                    onViewChange('front');
                  }}
                >
                  <span className={`swatch-dot swatch-dot--${id}`} aria-hidden="true" />
                  <span>{COLORWAYS[id].label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Exact PDF Page 06 row: Fit guide / Inseam / Size */}
        <div className="fit-strip" aria-label="Fit and sizing guidance">
          <button
            type="button"
            className="fit-strip-btn"
            onClick={() => onOpenFitGuide('size')}
          >
            <span className="fit-strip-label">Fit guide</span>
            <span className="fit-strip-val">Size chart</span>
          </button>
          <button
            type="button"
            className="fit-strip-btn"
            onClick={() => onOpenFitGuide('inseam')}
          >
            <span className="fit-strip-label">Inseam</span>
            <span className="fit-strip-val">{selectedInseam}</span>
          </button>
          <button
            type="button"
            className="fit-strip-btn"
            onClick={() => onOpenFitGuide('finder')}
          >
            <span className="fit-strip-label">Size</span>
            <span className="fit-strip-val">{selectedSize} (sample)</span>
          </button>
        </div>
        <p className="fit-caption">Sample sizes only — tap any column to open fit and inseam guidance.</p>

        {/* Primary store handoff action */}
        <a
          className="btn-primary btn-block"
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onStoreClick}
        >
          View on GymCandi.com
          <ExternalArrowIcon />
        </a>
        <p className="cta-footnote">Opens the current store landing page. Checkout happens on GymCandi.com.</p>

        {/* Secondary notes collapsed cleanly with native <details> */}
        <details className="details-disclosure">
          <summary>Seam placement, finish &amp; prototype notes</summary>
          <dl className="details-dl">
            <div>
              <dt>Seam &amp; finish</dt>
              <dd>Contrast piping along bust, waist V-band, and outer leg with brushed gold front zipper.</dd>
            </div>
            <div>
              <dt>Imagery note</dt>
              <dd>Supplied campaign references; not confirmed inventory, grading, or fit claims.</dd>
            </div>
            <div>
              <dt>Store handoff</dt>
              <dd>No separate cart or checkout inside this prototype. Current website remains the place to purchase.</dd>
            </div>
          </dl>
        </details>
      </div>
    </section>
  );
}
