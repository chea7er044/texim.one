/* FONT DECLARATION */
@font-face {
    font-family: 'Futura PT Bold';
    src: url('/file/font/FuturaPTBold.otf') format('opentype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
}

/* CSS RESET & VARIABLES */
*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Futura PT Bold', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

:root {
    --bg-color: #ffffff;
    --text-color: #000000;
    --border-color: #000000;
    --socials-gap: 0.5rem;
    --header-text-size: clamp(0.78rem, 1.05vw, 1rem);
    --content-max-width: 1540px;
    --content-pad-x: clamp(0.6rem, 2vw, 2rem);
    --cover-aspect: 2828 / 828;
    --radius-cover: 14px;
    --radius-cover-mobile: 10px;

    /* Единна скала на отстоянията */
    --section-gap: clamp(0.45rem, 0.75vw, 0.7rem);
    --gap-grid-row: var(--section-gap);
    --gap-grid-col: clamp(0.5rem, 0.9vw, 0.85rem);
    --card-pad-y: clamp(0.35rem, 0.6vw, 0.55rem);
    --card-pad-x: clamp(0.65rem, 1.15vw, 1.05rem);
    --card-gap: clamp(0.7rem, 1.25vw, 1.25rem);
    --thumbs-strip-h: 52px;

    /* Типография на продуктовите детайли (синхронизирана за десктоп и мобилно) */
    --text-info: clamp(0.92rem, 1.04vw, 1rem);
    --text-label: clamp(0.92rem, 1.04vw, 1rem);
    --text-body: clamp(0.8rem, 0.92vw, 0.88rem);
    --text-badge: clamp(0.74rem, 0.84vw, 0.8rem);

    /* Еднакви отстояния за червените и сините маркировки */
    --info-gap: clamp(0.5rem, 0.72vw, 0.68rem);
    --red-gap: var(--info-gap);
    --blue-gap: var(--info-gap);
    --details-heading-gap: 0.24rem;

    /* Съвместимост с променливите */
    --info-block-gap: var(--red-gap);
    --availability-gap: var(--blue-gap);
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    line-height: 1.35;
    overflow-x: clip;
}

/* HEADER & NAVIGATION */
.header {
    background-color: var(--bg-color);
    position: relative;
    z-index: 1000;
}

.navbar {
    max-width: var(--content-max-width);
    width: 100%;
    margin: 0 auto;
    padding: 0.75rem clamp(1rem, 3vw, 3rem);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: clamp(0.75rem, 1.5vw, 1.5rem);
}

.logo {
    display: flex;
    align-items: center;
    text-decoration: none;
    flex-shrink: 0;
    gap: 0.6rem;
}

.logo-img {
    height: 35px;
    width: auto;
    display: block;
}

.logo-text {
    font-family: 'Futura PT Bold', sans-serif;
    font-size: clamp(1.55rem, 2.2vw, 1.9rem);
    font-weight: 800;
    color: var(--text-color);
    letter-spacing: 0.5px;
    line-height: 1;
    white-space: nowrap;
}

.header-center-info {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-width: 0;
    padding: 0 clamp(0.5rem, 1.5vw, 1.5rem);
    font-size: var(--header-text-size);
    font-weight: 700;
    color: #000000;
    font-family: system-ui, -apple-system, sans-serif;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    text-align: center;
    line-height: 1.4;
    overflow-wrap: anywhere;
}

.header-socials {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--socials-gap);
    flex-shrink: 0;
}

.header-order-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: var(--header-text-size);
    font-weight: 700;
    color: #000000;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    white-space: nowrap;
    margin-right: 0.15rem;
}

.social-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    line-height: 1;
    height: 24px;
}

.social-icon img {
    width: 24px;
    height: 24px;
    object-fit: contain;
    display: block;
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.social-icon:hover img {
    opacity: 0.6;
    transform: translateY(-1px);
}

/* LANGUAGE SWITCHER */
.lang-switcher {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    margin-left: 0.35rem;
    flex-shrink: 0;
}

.lang-btn {
    appearance: none;
    -webkit-appearance: none;
    background: transparent;
    border: 1px solid #000000;
    border-radius: 4px;
    padding: 0.2rem 0.45rem;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 0.72rem;
    font-weight: 700;
    color: #000000;
    cursor: pointer;
    line-height: 1.1;
    transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-btn.active {
    background: #000000;
    color: #ffffff;
}

/* MAIN CONTENT AREA */
.page-content {
    flex: 1;
    width: 100%;
    display: flex;
    justify-content: center;
}

.products-section {
    max-width: var(--content-max-width);
    width: 100%;
    margin: 0 auto;
    padding: 0 var(--content-pad-x);
}

/* COVER BANNERS — еднакво хоризонтално подравняване и вертикален ритъм */
.cover-banner {
    width: 100%;
    max-width: 100%;
    margin: 0 0 var(--section-gap) 0;
    padding: 0 var(--card-pad-x);
    border-radius: var(--radius-cover);
    overflow: hidden;
    background-color: transparent;
}

.cover-banner-mid {
    grid-column: 1 / -1;
    width: 100%;
    max-width: 100%;
    margin: 0;
    padding: 0 var(--card-pad-x);
}

.cover-banner-hoodie-side {
    width: 100%;
    height: auto;
    margin: 0;
    padding: var(--card-pad-y) var(--card-pad-x);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border-radius: var(--radius-cover);
    overflow: hidden;
}

.cover-banner-hoodie-side .cover-img {
    width: 100%;
    height: auto;
    max-width: 100%;
    aspect-ratio: auto;
    object-fit: contain;
    object-position: center;
    border-radius: var(--radius-cover);
}

.cover-img {
    width: 100%;
    height: auto;
    aspect-ratio: var(--cover-aspect);
    object-fit: contain;
    object-position: center;
    display: block;
    user-select: none;
    border-radius: var(--radius-cover);
}

/* PRODUCTS GRID */
.products-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--gap-grid-col);
    row-gap: var(--gap-grid-row);
    justify-items: stretch;
    align-items: stretch;
    margin-top: 0;
}

@media (min-width: 901px) {
    .cover-banner {
        width: 100%;
        max-width: 100%;
        margin: 0 0 var(--section-gap) 0;
        padding: 0 var(--card-pad-x);
    }

    .cover-banner-mid {
        grid-column: 1 / -1;
        grid-row: 2;
        width: 100%;
        max-width: 100%;
        margin: 0;
        padding: 0 var(--card-pad-x);
    }

    .cover-banner-hoodie-side {
        grid-column: 2;
        grid-row: 4;
        width: 100%;
        height: auto;
        margin: 0;
        padding: var(--card-pad-y) var(--card-pad-x);
        overflow: hidden;
        border-radius: var(--radius-cover);
        justify-self: stretch;
        align-self: center;
        align-items: center;
        transform: none;
    }

    .product-card[data-code="N7200"] { grid-column: 1; grid-row: 1; }
    .product-card[data-code="N7610"] { grid-column: 2; grid-row: 1; }
    .product-card[data-code="N9007"] { grid-column: 1; grid-row: 3; }
    .product-card[data-code="N9087"] { grid-column: 2; grid-row: 3; }
    .product-card[data-code="N9307"] { grid-column: 1; grid-row: 4; }

    .product-media-col {
        gap: 0.25rem;
    }

    .product-thumbs {
        gap: 0.25rem;
        padding: 0 2px 0 0;
        scrollbar-width: thin;
        cursor: grab;
        touch-action: pan-x;
        overscroll-behavior-x: contain;
    }

    .product-thumbs.is-dragging,
    .product-thumbs:active {
        cursor: grabbing;
    }

    .product-thumbs::-webkit-scrollbar {
        height: 3px;
    }

    .product-thumbs .thumb {
        width: 58px;
        height: 44px;
    }

    .zoom-modal-box {
        padding: 2.35rem 1.25rem 1rem;
    }

    .zoom-modal-close {
        top: 6px;
        right: 10px;
        width: 32px;
        height: 32px;
        font-size: 1.7rem;
    }
}

/* PRODUCT CARD */
.product-card {
    width: 100%;
    height: 100%;
    background-color: transparent;
    border-radius: var(--radius-cover);
    padding: var(--card-pad-y) var(--card-pad-x);
    color: var(--text-color);
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: stretch;
    gap: var(--card-gap);
    min-width: 0;
    position: relative;
}

/* LEFT MEDIA COLUMN */
.product-media-col {
    flex: 0 0 clamp(240px, 25.5vw, 365px);
    width: clamp(240px, 25.5vw, 365px);
    max-width: clamp(240px, 25.5vw, 365px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: stretch;
    gap: 0.35rem;
    min-width: 0;
    height: 100%;
    position: relative;
    z-index: 2;
}

.product-image-wrapper {
    position: relative;
    width: 100%;
    flex: 1 1 auto;
    min-height: 220px;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    background-color: #ffffff;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: zoom-in;
}

.product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    user-select: none;
}

.product-img[data-fit="contain"],
.product-img[src*="/model/"],
.product-img[src*="/size/"],
.product-img[src*="/care/"] {
    object-fit: contain;
    object-position: center;
    background-color: #ffffff;
    padding: 10px;
}

/* THUMBNAILS */
.product-thumbs {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 0.35rem;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
    padding: 0 6px 6px 0;
    margin: 0;
    flex-shrink: 0;
    position: relative;
    z-index: 3;
    touch-action: pan-x;
    overscroll-behavior-x: contain;
}

.product-thumbs .thumb {
    width: 64px;
    height: 48px;
    object-fit: contain;
    object-position: center;
    background-color: #ffffff;
    border-radius: var(--radius-cover-mobile);
    cursor: pointer;
    opacity: 0.7;
    border: 2px solid #e5e5e5;
    padding: 2px;
    transition: opacity 0.15s ease, border-color 0.15s ease;
    flex-shrink: 0;
    display: block;
    user-select: none;
    -webkit-user-drag: none;
}

.product-thumbs .thumb:hover {
    opacity: 0.95;
    border-color: #777777;
}

.product-thumbs .thumb.active {
    opacity: 1;
    border-color: #000000;
}

/* RIGHT DETAILS COLUMN — единни отстояния за червени и сини линии */
.product-details-col {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    align-self: stretch;
    height: 100%;
    gap: 0;
    min-width: 0;
    overflow-wrap: break-word;
    position: relative;
    z-index: 2;
}

/* Поле 1: Код + Име + Цена + Характеристики */
.product-info {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.5rem;
    min-width: 0;
}

.product-text {
    display: flex;
    flex-direction: column;
    gap: 0.12rem;
    text-align: left;
    min-width: 0;
    width: 100%;
}

.product-code {
    font-size: var(--text-info);
    font-weight: 800;
    color: #000000;
    line-height: 1.18;
    letter-spacing: 0.25px;
}

.product-title {
    font-size: var(--text-info);
    color: #222222;
    font-weight: 700;
    line-height: 1.18;
    overflow-wrap: break-word;
}

.product-card-price-wrapper {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin: 0;
}

.product-card-price {
    font-size: var(--text-info);
    font-weight: 700;
    color: #d32f2f;
    letter-spacing: 0.2px;
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.18;
}

.product-old-price {
    font-size: var(--text-info);
    font-weight: 700;
    color: #555555;
    text-decoration: line-through;
    letter-spacing: 0.2px;
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.18;
}

.product-specs-inline {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: var(--text-info);
    font-weight: 700;
    color: #666666;
    text-transform: uppercase;
    flex-wrap: wrap;
    line-height: 1.18;
    margin: 0;
}

/* Червено отстояние: след блок 1 (specs) -> Colors: */
.product-info + .color-swatches-block {
    margin-top: var(--red-gap);
}

/* Поле 2: Цветове + Наличност + Описание */
.color-swatches-block {
    margin: 0;
    width: 100%;
    position: relative;
    z-index: 3;
}

.color-swatches-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: var(--text-label);
    font-weight: 700;
    letter-spacing: 0.35px;
    color: #000000;
    margin-bottom: 0.28rem;
    line-height: 1.2;
}

.selected-color-name {
    font-weight: 600;
    color: #333333;
    margin-left: 0.25rem;
}

.color-swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
}

.color-swatch {
    appearance: none;
    -webkit-appearance: none;
    display: inline-block;
    width: 21px;
    height: 21px;
    padding: 0;
    border: 1px solid rgba(0, 0, 0, 0.35);
    border-radius: 4px;
    background: var(--swatch-color, #cccccc) none;
    background-color: var(--swatch-color, #cccccc);
    cursor: pointer;
    flex-shrink: 0;
    transition: transform 0.15s ease, border-color 0.15s ease;
}

.color-swatch:hover {
    transform: translateY(-1px);
    border-color: #000000;
}

.color-swatch.active {
    border: 2px solid #000000;
    box-shadow: 0 0 0 1px #ffffff inset;
}

/* Сини отстояния: компактна капсула с точка до текста */
.product-availability {
    display: inline-flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0.42rem;
    width: fit-content;
    max-width: 100%;
    margin: var(--blue-gap) 0;
    padding: 0.24rem 0.65rem;
    border-radius: 999px;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: var(--text-badge);
    font-weight: 700;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    line-height: 1.25;
}

.product-availability::before {
    content: "";
    flex: 0 0 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
}

.product-availability.is-in-stock {
    color: #166534;
    background-color: rgba(22, 101, 52, 0.1);
    border: 1px solid rgba(22, 101, 52, 0.28);
}

.product-availability.is-in-stock::before {
    background-color: #16a34a;
}

.product-availability.is-import {
    color: #991b1b;
    background-color: rgba(153, 27, 27, 0.1);
    border: 1px solid rgba(153, 27, 27, 0.28);
}

.product-availability.is-import::before {
    background-color: #dc2626;
}

/* Поле 3: Детайли за продукта */
.product-sub-heading {
    font-size: var(--text-label);
    font-weight: 800;
    color: #000000;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    line-height: 1.2;
    margin: 0;
}

.product-description {
    font-size: var(--text-body);
    color: #444444;
    font-family: system-ui, -apple-system, sans-serif;
    line-height: 1.32;
    white-space: pre-line;
    margin: 0;
    overflow-wrap: break-word;
}

/* Червено отстояние: след описанието -> PRODUCT DETAILS */
.product-description + .product-sub-heading {
    margin-top: var(--red-gap);
}

/* Плътно отстояние между заглавието „PRODUCT DETAILS“ и списъка */
.product-sub-heading + .product-description {
    margin-top: var(--details-heading-gap);
}

/* ZOOM MODAL */
.zoom-modal {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(3px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    z-index: 9999;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    cursor: pointer;
    transition: opacity 0.18s ease, visibility 0.18s ease;
}

.zoom-modal.active {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    overscroll-behavior: contain;
}

#teximZoomViewerModal .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 1;
    cursor: pointer;
}

.zoom-modal-box {
    position: relative;
    z-index: 2;
    background: #ffffff;
    border-radius: var(--radius-cover);
    width: min(94vw, 1060px);
    height: min(92dvh, 880px);
    max-height: 92dvh;
    padding: 2.35rem 1.25rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35);
    overflow: visible;
    cursor: default;
}

.zoom-modal-close {
    position: absolute;
    top: 6px;
    right: 10px;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none !important;
    border-radius: 0 !important;
    outline: none !important;
    box-shadow: none !important;
    background: transparent !important;
    color: rgba(0, 0, 0, 0.65);
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 1.7rem;
    font-weight: 300;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 30;
    transition: color 0.15s ease, opacity 0.15s ease;
    -webkit-tap-highlight-color: transparent;
}

.zoom-modal-close:hover,
.zoom-modal-close:active,
.zoom-modal-close:focus,
.zoom-modal-close:focus-visible {
    background: transparent !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    color: #000000;
    opacity: 1;
    transform: none;
}

.zoom-stage-wrap {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    flex: 1 1 auto;
    min-height: 0;
    overflow: hidden;
    border-radius: 8px;
}

.zoom-nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: auto;
    height: auto;
    padding: 0.25rem 0.5rem;
    border: none !important;
    border-radius: 0 !important;
    outline: none !important;
    box-shadow: none !important;
    background: transparent !important;
    color: rgba(0, 0, 0, 0.55);
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 2.4rem;
    font-weight: 300;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 12;
    transition: color 0.16s ease, transform 0.16s ease;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
}

.zoom-nav-btn:hover,
.zoom-nav-btn:active,
.zoom-nav-btn:focus,
.zoom-nav-btn:focus-visible {
    background: transparent !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    color: #000000;
}

.zoom-nav-prev { left: 10px; }
.zoom-nav-next { right: 10px; }

.zoom-nav-prev:hover { transform: translateY(-50%) translateX(-3px); }
.zoom-nav-next:hover { transform: translateY(-50%) translateX(3px); }

.zoom-stage {
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow: hidden;
    border-radius: 0;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: zoom-in;
    touch-action: manipulation;
}

.zoom-stage.zoomed,
.zoom-stage.is-zoomed {
    cursor: zoom-out;
    touch-action: none;
}

.zoom-stage img {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    transform-origin: center center;
    transition: transform 0.14s ease-out;
    will-change: transform;
    user-select: none;
    -webkit-user-drag: none;
    border-radius: 0;
}

.zoom-stage.zoomed img,
.zoom-stage.is-zoomed img {
    transform: scale(2);
    max-width: none;
    max-height: none;
    width: 100%;
    height: 100%;
}

.zoom-thumbs {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-start;
    gap: 0.45rem;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
    padding: 0.25rem 0.25rem 8px;
    scrollbar-gutter: stable;
    width: 100%;
    max-width: 100%;
    flex-shrink: 0;
    scrollbar-width: thin;
}

.zoom-thumbs .zoom-thumb {
    flex: 0 0 58px;
    width: 58px;
    min-width: 58px;
    height: 46px;
    min-height: 46px;
    max-height: 46px;
    object-fit: contain;
    object-position: center;
    background: #ffffff;
    border: 2px solid #e5e5e5;
    border-radius: 6px;
    padding: 2px;
    cursor: pointer;
    opacity: 0.72;
    display: block;
    user-select: none;
    -webkit-user-drag: none;
}

.zoom-thumbs .zoom-thumb.active {
    opacity: 1;
    border-color: #000000;
}

.zoom-caption {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    color: #222222;
    text-align: center;
    flex-shrink: 0;
    line-height: 1.2;
}

/* FOOTER */
.footer {
    background-color: var(--bg-color);
    padding: var(--section-gap) 1rem 0.75rem;
    margin-top: auto;
    width: 100%;
    position: relative;
    z-index: 500;
}

.footer-legal {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: clamp(0.75rem, 1.5vw, 1.5rem);
    flex-wrap: wrap;
}

.legal-link {
    font-size: clamp(0.85rem, 1.05vw, 1rem);
    font-weight: 700;
    color: #000000;
    text-decoration: none;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    transition: opacity 0.2s ease;
    cursor: pointer;
}

.legal-link:hover {
    opacity: 0.5;
}

.legal-link.active {
    opacity: 1;
    text-decoration: underline;
    font-weight: 800;
}

/* LAPTOP / LOW-HEIGHT SCREENS */
@media (min-width: 901px) and (max-height: 760px) {
    .zoom-modal-box {
        height: 94dvh;
        max-height: 94dvh;
        padding: 2.1rem 0.9rem 0.75rem;
        gap: 0.45rem;
    }

    .zoom-thumbs .zoom-thumb {
        flex: 0 0 50px;
        width: 50px;
        min-width: 50px;
        height: 38px;
        min-height: 38px;
        max-height: 38px;
    }
}

/* RESPONSIVE DESIGN */
@media (max-width: 900px) {
    :root {
        --section-gap: 0.55rem;
        --gap-grid-row: var(--section-gap);
        --text-info: 0.94rem;
        --text-label: 0.94rem;
        --text-body: 0.84rem;
        --text-badge: 0.72rem;
        --info-gap: 0.5rem;
        --red-gap: var(--info-gap);
        --blue-gap: var(--info-gap);
        --info-block-gap: var(--red-gap);
        --availability-gap: var(--blue-gap);
    }

    .navbar {
        --header-text-size: 0.68rem;
        padding: 0.65rem 0.75rem;
        flex-direction: column;
        gap: 0.25rem;
    }

    .logo-img { height: 30px; }
    .logo-text { font-size: 1.55rem; }
    .header-center-info { padding: 0; line-height: 1.25; }
    .header-socials { margin-left: 0; gap: 0.4rem; flex-wrap: wrap; justify-content: center; }
    .social-icon, .social-icon img { width: 24px; height: 24px; }
    .lang-switcher { margin-left: 0.25rem; }
    .products-section { padding: 0 0.55rem; }

    .cover-banner,
    .cover-banner-mid,
    .cover-banner-hoodie-side {
        width: calc(100% - 0.8rem);
        margin-left: 0.4rem;
        margin-right: 0.4rem;
        border-radius: var(--radius-cover-mobile);
    }

    .cover-banner { margin-bottom: var(--section-gap); padding: 0; }
    .cover-banner-mid { margin-bottom: 0; padding: 0; }

    .cover-banner-hoodie-side {
        order: 0;
        height: auto;
        margin-top: var(--section-gap);
        margin-bottom: var(--section-gap);
        padding: 0.2rem 0;
        transform: none;
    }

    .cover-banner-hoodie-side .cover-img {
        height: auto;
        max-height: none;
        aspect-ratio: auto;
        object-fit: contain;
        border-radius: var(--radius-cover-mobile);
    }

    .cover-img { width: 100%; height: auto; object-fit: contain; border-radius: var(--radius-cover-mobile); }

    .products-grid {
        grid-template-columns: minmax(0, 1fr);
        row-gap: var(--section-gap);
        column-gap: 0.4rem;
        width: 100%;
    }

    .product-card {
        flex-direction: column;
        height: auto;
        align-items: stretch;
        gap: 0.55rem;
        padding: 0.5rem 0.55rem 0.7rem;
        border-radius: var(--radius-cover-mobile);
        width: 100%;
    }

    .product-media-col {
        order: 1;
        flex: 0 0 auto;
        height: auto;
        width: 100%;
        max-width: 100%;
        gap: 0.32rem;
    }

    .product-image-wrapper {
        width: 100%;
        flex: 0 0 auto;
        min-height: 0;
        aspect-ratio: 4 / 5;
        cursor: pointer;
    }

    .product-thumbs {
        width: 100%;
        gap: 0.28rem;
        padding: 0 6px 7px 0;
        margin-bottom: 0;
        touch-action: pan-x;
    }

    .product-thumbs .thumb {
        width: 54px;
        height: 40px;
        object-fit: contain;
        object-position: center;
        background-color: #ffffff;
        border-radius: var(--radius-cover-mobile);
        border-width: 1.5px;
        padding: 2px;
        touch-action: pan-x;
    }

    .product-details-col {
        order: 2;
        flex: 0 0 auto;
        height: auto;
        width: 100%;
        max-width: 100%;
        align-items: flex-start;
        align-self: stretch;
        gap: 0;
        padding-top: 0.15rem;
    }

    .product-info { width: 100%; gap: 0.25rem; }
    .product-text { width: 100%; gap: 0.12rem; }
    .product-code { font-size: var(--text-info); line-height: 1.18; letter-spacing: 0.25px; }
    .product-title { font-size: var(--text-info); font-weight: 700; color: #222222; line-height: 1.18; }
    .product-card-price-wrapper { gap: 0.45rem; margin: 0; }
    .product-card-price { font-size: var(--text-info); line-height: 1.18; }
    .product-old-price { font-size: var(--text-info); line-height: 1.18; }
    .product-specs-inline { font-size: var(--text-info); gap: 0.45rem; margin: 0; line-height: 1.18; }
    .product-info + .color-swatches-block { margin-top: var(--red-gap); }
    .color-swatches-block { margin: 0; }
    .color-swatches-label { font-size: var(--text-label); margin-bottom: 0.28rem; line-height: 1.2; }
    .color-swatch { width: 20px; height: 20px; }
    .product-availability {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        width: fit-content;
        max-width: 100%;
        margin: var(--blue-gap) 0;
        padding: 0.24rem 0.65rem;
        font-size: var(--text-badge);
        line-height: 1.25;
    }
    .product-sub-heading { font-size: var(--text-label); margin: 0; line-height: 1.2; }
    .product-description { font-size: var(--text-body); line-height: 1.32; margin: 0; }
    .product-description + .product-sub-heading { margin-top: var(--red-gap); }
    .product-sub-heading + .product-description { margin-top: var(--details-heading-gap); }

    .zoom-modal { padding: 0.75rem; }
    .zoom-modal-box {
        height: auto;
        max-height: 90dvh;
        justify-content: flex-start;
        padding: 2.25rem 0.75rem 0.85rem;
        gap: 0.55rem;
    }
    .zoom-modal-close {
        top: 6px;
        right: 8px;
        width: 30px;
        height: 30px;
        border: none !important;
        border-radius: 0 !important;
        background: transparent !important;
        font-size: 1.6rem;
        z-index: 30;
    }
    .zoom-stage-wrap { flex: 0 1 auto; width: 100%; }
    .zoom-stage {
        height: auto;
        aspect-ratio: 4 / 5;
        max-height: 62dvh;
        border-radius: 0;
        cursor: default;
        touch-action: manipulation;
    }
    .zoom-stage.zoomed, .zoom-stage.is-zoomed { touch-action: none; }
    .zoom-stage img, .zoom-stage.zoomed img, .zoom-stage.is-zoomed img {
        border-radius: 0;
        transform-origin: center center;
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
    }
    .zoom-thumbs {
        gap: 0.35rem;
        padding: 0.25rem 0.15rem 8px;
        scrollbar-gutter: stable;
        touch-action: pan-x;
    }
    .zoom-thumbs .zoom-thumb {
        flex: 0 0 52px;
        width: 52px;
        min-width: 52px;
        height: 42px;
        min-height: 42px;
        max-height: 42px;
        border-width: 1.5px;
        touch-action: pan-x;
    }
    .zoom-nav-btn { display: none !important; }

    .footer { padding: var(--section-gap) 1rem 0.65rem; }
    .footer-legal { flex-direction: column; gap: 0.45rem; align-items: center; width: 100%; }
    .legal-link { width: 100%; text-align: center; font-size: 0.82rem; }
}

@media (max-width: 420px) {
    .product-thumbs .thumb { width: 50px; height: 38px; }
}

/* ===== ПОПРАВКИ ПО ВИЗИЯТА ===== */

:root {
    --text-body: 0.93rem;
    --details-heading-gap: 0.4rem;
}

/* Въздух между секциите */
.cover-banner { margin-bottom: 1rem; }
.cover-banner-mid { margin: 2.5rem 0 1rem; }
.footer { padding-top: 2.5rem; }

/* Йерархия: код < име < цена */
.product-code { font-size: 0.8rem; color: #777; }
.product-title { font-size: 1.15rem; color: #000; margin: 0.1rem 0 0.25rem; }
.product-card-price { font-size: 1.3rem; }
.product-old-price { font-size: 0.95rem; color: #777; }
.product-specs-inline { font-size: 0.85rem; }

/* Описание и детайли */
.product-description { line-height: 1.5; }
.product-description + .product-sub-heading { margin-top: 1rem; }
.bullet { display: block; position: relative; padding-left: 0.9rem; }
.bullet::before { content: "•"; position: absolute; left: 0; }

/* Етикет за наличност на един ред */
.product-availability {
    text-transform: none;
    letter-spacing: 0;
    font-size: 0.8rem;
}

/* По-дискретен скролбар под миниатюрите */
.product-thumbs { scrollbar-color: #ccc transparent; }

@media (min-width: 901px) {
    /* По-ниски банери: реже се само от долната страна */
    .cover-banner:not(.cover-banner-hoodie-side) .cover-img {
        aspect-ratio: 2828 / 680;
        object-fit: cover;
        object-position: center top;
    }

    /* Всички цветове на един ред при широк екран */
    .color-swatches { gap: 5px; }

    /* Снимката да не се разтяга според дължината на текста */
    .product-media-col { height: auto; align-self: flex-start; }
    .product-image-wrapper { flex: 0 0 auto; }
}

/* Донастройка: еднакви отстояния и по-спокоен текст */
:root { --text-body: 0.88rem; }
.product-description { line-height: 1.45; }
.product-specs-inline { margin-top: 0.35rem; }
.color-swatches-label { margin-bottom: 0.45rem; }
.product-availability { margin: 0.75rem 0; }

@media (min-width: 901px) {
    .products-grid { row-gap: 2.5rem; }
    .cover-banner { margin-bottom: 2.5rem; }
    .cover-banner-mid { margin: 0; }
    .footer { padding-top: 2.5rem; }
}
