const IN_STOCK_CODES = new Set(['N7200', 'N7610']); // унисекс и дамски тениски

const TRANSLATIONS = {
    en: {
        metaTitle: 'TEXIM ONE | COLLECTION',
        metaDescription: 'TEXIM ONE - T-Shirt, Sweatshirt and Hoodie',
        ogTitle: 'TEXIM ONE - Collection',
        ogDescription: 'The American Original Blank Apparel for Europe',
        'header.promo': 'FREE BOX NOW DELIVERY & FREE 14-DAY RETURNS',
        'header.orderOn': 'ORDER ON:',
        'ui.colors': 'Colors:',
        'ui.details': 'PRODUCT DETAILS',
        'spec.oversized': 'OVERSIZED FIT',
        'spec.gsm230': '230 G/M²',
        'spec.gsm340': '340 G/M²',
        'stock.inStock': 'In stock · Delivery up to 2-3 business days',
        'stock.import': 'Imported on order · Delivery up to 14 days',
        'footer.privacy': 'PRIVACY POLICY',
        'footer.delivery': 'DELIVERY & RETURNS',
        'footer.contact': 'CONTACT INFORMATION',
        'footer.terms': 'GENERAL TERMS & CONDITIONS',
        'modal.ariaLabel': 'Image zoom viewer',
        'modal.close': 'Close',
        'modal.prev': 'Previous image',
        'modal.next': 'Next image',
        'modal.sizeGuide': 'Size Guide',
        'modal.careInstructions': 'Care Instructions',
        products: {
            N7200: {
                title: 'Unisex Heavyweight T-Shirt',
                desc: 'Heavyweight unisex T-Shirt with an oversized fit for the perfect relaxed style. The 100% combed cotton yarn provides a long lasting soft surface and a perfect base for printing.',
                bullets: `- 100% ring-spun combed cotton; single jersey (Heather Gray: 90% cotton, 10% polyester)
- dropped shoulder
- relaxed, modern shape
- tear-away size and care label in neckline
- wide rib collar and cuffs
- taped shoulder to shoulder
- side seams`
            },
            N7610: {
                title: 'Womens Heavyweight Boxy T-Shirt',
                desc: 'Fashionable cropped T-Shirt for women, made from 100% heavy, ring-spun combed cotton for a soft, long lasting and smooth surface that serves as a perfect printing base.',
                bullets: `- 100% ring-spun combed cotton; single jersey (Heather Gray: 90% cotton, 10% polyester)
- dropped shoulder
- modern cropped length
- relaxed, modern shape
- tear-away size and care label in neckline
- wide rib collar
- taped shoulder to shoulder
- side seams`
            },
            N9007: {
                title: 'Unisex Heavyweight Sweatshirt',
                desc: 'Oversized unisex sweatshirt made from a heavy blend of combed cotton and polyester, finished with a printable half moon, wide ribbed cuffs, collar and waistband.',
                bullets: `- 80% combed cotton, 20% polyester; ring-spun; 3-thread-fleece (Heather Gray: 75% cotton, 25% polyester)
- brushed inside
- dropped shoulder
- tear-away size and care label in neckline
- half-moon in centre back for customisation
- tone-on-tone neck tape`
            },
            N9087: {
                title: 'Womens Heavyweight Sweatshirt',
                desc: 'Fashionable cropped sweatshirt for women made from a heavy blend of combed cotton and polyester, finished with a printable half moon, wide ribbed cuffs, collar and waistband.',
                bullets: `- 80% combed cotton, 20% polyester; ring-spun; 3-thread-fleece (Heather Gray: 75% cotton, 25% polyester)
- brushed inside
- dropped shoulder
- modern cropped length
- relaxed, modern shape
- tear-away size and care label in neckline
- wide rib cuffs, collar and waistband with elastane
- tone-on-tone neck tape`
            },
            N9307: {
                title: 'Unisex Heavyweight Hoodie',
                desc: 'Oversized unisex sweat hoodie made from a heavy blend of combed cotton and polyester, finished with a double layered hood, a printable half moon, wide ribbed cuffs, collar and waistband.',
                bullets: `- 80% combed cotton, 20% polyester; ring-spun; 3-thread-fleece (Heather Gray: 75% cotton, 25% polyester)
- brushed inside
- dropped shoulder
- relaxed, modern shape
- tear-away size and care label in neckline
- half-moon in centre back for customisation
- double fabric hood without drawcord
- kangaroo pocket`
            }
        }
    },
    bg: {
        metaTitle: 'ТЕКСИМ УАН | КОЛЕКЦИЯ',
        metaDescription: 'ТЕКСИМ УАН - Тениски, суитшърти и худита',
        ogTitle: 'ТЕКСИМ УАН - Колекция',
        ogDescription: 'Американски изчистени облекла за Европа',
        'header.promo': 'БЕЗПЛАТНА BOX NOW ДОСТАВКА & БЕЗПЛАТНО ВРЪЩАНЕ ДО 14 ДНИ',
        'header.orderOn': 'ПОРЪЧАЙ В:',
        'ui.colors': 'Цветове:',
        'ui.details': 'ДЕТАЙЛИ ЗА ПРОДУКТА',
        'spec.oversized': 'ОВЪРСАЙЗ КРОЙКА',
        'spec.gsm230': '230 Г/М²',
        'spec.gsm340': '340 Г/М²',
        'stock.inStock': 'Налично · Доставка до 2-3 работни дни',
        'stock.import': 'По заявка · Доставка до 14 дни',
        'footer.privacy': 'ПОВЕРИТЕЛНОСТ',
        'footer.delivery': 'ДОСТАВКА И ВРЪЩАНЕ',
        'footer.contact': 'КОНТАКТИ',
        'footer.terms': 'ОБЩИ УСЛОВИЯ',
        'modal.ariaLabel': 'Преглед на изображението',
        'modal.close': 'Затвори',
        'modal.prev': 'Предишно изображение',
        'modal.next': 'Следващо изображение',
        'modal.sizeGuide': 'Таблица с размери',
        'modal.careInstructions': 'Инструкции за поддръжка',
        products: {
            N7200: {
                title: 'Унисекс Хеви Тениска',
                desc: 'Хеви унисекс тениска с овърсайз кройка за свободен стил. 100% пениран памук осигурява мека, устойчива повърхност и отлична основа за брандиране.',
                bullets: `- 100% пениран памук (предена на пръстен), единично трико (Heather Gray: 90% памук, 10% полиестер)
- паднало рамо
- свободна, модерна форма
- откъсващ се етикет за размер и поддръжка
- широка оребрена яка и маншети
- подсилен шев рамо до рамо
- странични шевове`
            },
            N7610: {
                title: 'Дамска Хеви Бокси Тениска',
                desc: 'Модерна скъсена дамска тениска от 100% тежък пениран памук за мека, дълготрайна и гладка повърхност, подходяща за печат.',
                bullets: `- 100% пениран памук (предена на пръстен), единично трико (Heather Gray: 90% памук, 10% полиестер)
- паднало рамо
- модерна скъсена дължина
- свободна, модерна форма
- откъсващ се етикет за размер и поддръжка
- широка оребрена яка
- подсилен шев рамо до рамо
- странични шевове`
            },
            N9007: {
                title: 'Унисекс Хеви Суитшърт',
                desc: 'Овърсайз унисекс суитшърт от плътна смес пениран памук и полиестер, с място за печат отвътре на тила и широки оребрени маншети, яка и ластик в талията.',
                bullets: `- 80% пениран памук, 20% полиестер; 3-нишково трико (Heather Gray: 75% памук, 25% полиестер)
- мъхеста вътрешна част
- паднало рамо
- откъсващ се етикет за размер и поддръжка
- полумесец в центъра на гърба за персонализация
- лента на врата тон в тон`
            },
            N9087: {
                title: 'Дамски Хеви Суитшърт',
                desc: 'Модерен скъсен дамски суитшърт от плътна смес пениран памук и полиестер, с широки рипсени маншети, яка и ластик в талията с еластан.',
                bullets: `- 80% пениран памук, 20% полиестер; 3-нишково трико (Heather Gray: 75% памук, 25% полиестер)
- мъхеста вътрешна част
- паднало рамо
- модерна скъсена дължина
- свободна, модерна форма
- откъсващ се етикет за размер и поддръжка
- широки оребрени маншети, яка и ластик в талията с еластан
- лента на врата тон в тон`
            },
            N9307: {
                title: 'Унисекс Хеви Худи',
                desc: 'Овърсайз унисекс худи от плътна смес пениран памук и полиестер, с двуслойна качулка без връзки, полумесец за печат, широки оребрени маншети, яка и ластик в талията.',
                bullets: `- 80% пениран памук, 20% полиестер; 3-нишково трико (Heather Gray: 75% памук, 25% полиестер)
- мъхеста вътрешна част
- паднало рамо
- откъсващ се етикет за размер и поддръжка
- полумесец в центъра на гърба за персонализация
- двуслойна качулка без връзки
- кенгуру джоб`
            }
        }
    }
};

function getCurrentLang() {
    try {
        const saved = localStorage.getItem('texim_lang');
        return saved === 'bg' ? 'bg' : 'en';
    } catch (_) {
        return 'en';
    }
}

function getDict(lang = getCurrentLang()) {
    return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

function applyLanguageImages(lang) {
    const attr = lang === 'bg' ? 'data-src-bg' : 'data-src-en';

    document.querySelectorAll('img[data-src-en][data-src-bg]').forEach((img) => {
        const nextSrc = img.getAttribute(attr);
        if (!nextSrc) return;

        const prevSrc = img.getAttribute('src');
        img.setAttribute('src', nextSrc);

        const card = img.closest('.product-card');
        const mainImg = card ? card.querySelector('.product-img') : null;
        if (card && mainImg && prevSrc && mainImg.getAttribute('src') === prevSrc) {
            applyCardImage(mainImg, nextSrc);
        }
    });
}

function applyLanguage(lang) {
    const normalized = lang === 'bg' ? 'bg' : 'en';
    const t = getDict(normalized);

    document.documentElement.lang = normalized;
    try {
        localStorage.setItem('texim_lang', normalized);
    } catch (_) {}

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === normalized);
    });

    document.title = t.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.ogTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.ogDescription);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(t, key)) {
            el.textContent = t[key];
        }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
        const raw = el.dataset.i18nAttr || '';
        raw.split(';').forEach((pair) => {
            const [attr, key] = pair.split(':').map(s => s.trim());
            if (attr && key && Object.prototype.hasOwnProperty.call(t, key)) {
                el.setAttribute(attr, t[key]);
            }
        });
    });

    document.querySelectorAll('.product-card[data-code]').forEach((card) => {
        const code = (card.dataset.code || '').trim().toUpperCase();
        const p = t.products[code];
        if (!p) return;

        const titleEl = card.querySelector('.product-title');
        const descEls = card.querySelectorAll('.product-description');
        if (titleEl) titleEl.textContent = p.title;
        if (descEls[0]) descEls[0].textContent = p.desc;
        if (descEls[1]) {
            descEls[1].replaceChildren(...p.bullets.split('\n').map((line) => {
                const item = document.createElement('span');
                item.className = 'bullet';
                item.textContent = line.replace(/^-\s*/, '');
                return item;
            }));
        }
    });

    applyLanguageImages(normalized);
    initAvailabilityBadges(normalized);

    const viewerModal = document.getElementById('teximZoomViewerModal');
    if (viewerModal && viewerModal.classList.contains('active') && viewerGallery.length) {
        const sourceCard = viewerSourceCard;
        const currentItem = viewerGallery[viewerIndex];
        let activeSrc = currentItem ? currentItem.src : '';

        if (activeSrc.includes('file/size/')) {
            activeSrc = normalized === 'bg' ? 'file/size/SizeBG.webp' : 'file/size/SizeEN.webp';
        } else if (activeSrc.includes('file/care/')) {
            activeSrc = normalized === 'bg' ? 'file/care/CareBG.webp' : 'file/care/CareEN.webp';
        }

        if (sourceCard) {
            viewerGallery = getCardGallery(sourceCard, activeSrc);
            const matchedIdx = viewerGallery.findIndex(item => item.src === activeSrc);
            viewerIndex = matchedIdx >= 0 ? matchedIdx : 0;
            renderViewerThumbs(viewerModal);
            showViewerSlide(viewerIndex);
        }
    }
}

function initAvailabilityBadges(lang = getCurrentLang()) {
    const t = getDict(lang);

    document.querySelectorAll('.product-card').forEach((card) => {
        const detailsCol = card.querySelector('.product-details-col');
        const descEl = card.querySelector('.product-description');
        if (!detailsCol || !descEl) return;

        const code = (card.dataset.code || '').trim().toUpperCase();
        const explicitStatus = (card.dataset.availability || '').trim().toLowerCase();
        const isInStock = explicitStatus
            ? explicitStatus === 'in-stock'
            : IN_STOCK_CODES.has(code);

        let badge = detailsCol.querySelector('.product-availability');
        if (!badge) {
            badge = document.createElement('div');
            badge.className = 'product-availability';
            detailsCol.insertBefore(badge, descEl);
        }

        badge.classList.toggle('is-in-stock', isInStock);
        badge.classList.toggle('is-import', !isInStock);
        badge.textContent = isInStock ? t['stock.inStock'] : t['stock.import'];
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const initialLang = getCurrentLang();
    initAvailabilityBadges(initialLang);
    applyLanguage(initialLang);

    document.addEventListener('click', (e) => {
        const langBtn = e.target.closest('.lang-btn');
        if (langBtn) {
            e.preventDefault();
            applyLanguage(langBtn.dataset.lang);
            return;
        }

        // Клик върху цветен квадрат -> сменя снимката, активира квадрата и синхронизира миниатюрата
        const clickedSwatch = e.target.closest('.color-swatch');
        if (clickedSwatch) {
            e.preventDefault();
            e.stopPropagation();

            const card = clickedSwatch.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const targetSrc = clickedSwatch.getAttribute('data-img');
            const colorLabel = clickedSwatch.getAttribute('data-color');

            if (card && mainImg && targetSrc) {
                card.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
                clickedSwatch.classList.add('active');

                const colorNameEl = card.querySelector('.selected-color-name');
                if (colorNameEl && colorLabel) {
                    colorNameEl.textContent = colorLabel;
                }

                applyCardImage(mainImg, targetSrc);

                const thumbs = Array.from(card.querySelectorAll('.product-thumbs .thumb'));
                if (thumbs.length > 0) {
                    let matchedThumb = null;
                    thumbs.forEach((thumb) => {
                        thumb.classList.remove('active');
                        if (thumb.getAttribute('src') === targetSrc) {
                            matchedThumb = thumb;
                        }
                    });
                    if (matchedThumb) {
                        matchedThumb.classList.add('active');
                    }
                }
            }
            return;
        }

        // Клик върху миниатюра -> сменя голямата снимка в съответната карта
        const clickedThumb = e.target.closest('.product-thumbs .thumb');
        if (clickedThumb) {
            e.preventDefault();
            e.stopPropagation();

            const card = clickedThumb.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const newSrc = clickedThumb.getAttribute('src');

            if (card && mainImg && newSrc) {
                card.querySelectorAll('.product-thumbs .thumb').forEach(t => t.classList.remove('active'));
                clickedThumb.classList.add('active');
                applyCardImage(mainImg, newSrc);

                const swatches = Array.from(card.querySelectorAll('.color-swatch'));
                const colorNameEl = card.querySelector('.selected-color-name');
                let matchedSwatch = null;
                swatches.forEach((swatch) => {
                    swatch.classList.remove('active');
                    if (swatch.getAttribute('data-img') === newSrc) {
                        matchedSwatch = swatch;
                    }
                });
                if (matchedSwatch) {
                    matchedSwatch.classList.add('active');
                    const label = matchedSwatch.getAttribute('data-color');
                    if (colorNameEl && label) {
                        colorNameEl.textContent = label;
                    }
                } else if (colorNameEl) {
                    colorNameEl.textContent = '';
                }
            }
            return;
        }

        // Клик върху голямата снимка в картата -> отваря модала с галерия от картата
        const imageWrapper = e.target.closest('.product-image-wrapper');
        if (imageWrapper) {
            e.preventDefault();
            e.stopPropagation();

            const card = imageWrapper.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const currentSrc = mainImg ? (mainImg.getAttribute('src') || mainImg.src) : '';

            if (currentSrc) {
                const gallery = getCardGallery(card, currentSrc);
                const startIndex = Math.max(0, gallery.findIndex(item => item.src === currentSrc));
                openImageViewer(gallery, startIndex, card);
            }
        }
    });

    // Навигация с клавиатура в модала
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('teximZoomViewerModal');
        if (!modal || !modal.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeImageViewer();
        } else if (e.key === 'ArrowLeft') {
            stepViewerSlide(-1);
        } else if (e.key === 'ArrowRight') {
            stepViewerSlide(1);
        }
    });
});

let viewerGallery = [];
let viewerIndex = 0;
let viewerSourceCard = null;

// Състояние за мобилен/тъч pinch-zoom и pan
let touchScale = 1;
let touchTranslateX = 0;
let touchTranslateY = 0;

function resetViewerTransform(container, img) {
    touchScale = 1;
    touchTranslateX = 0;
    touchTranslateY = 0;
    if (container) container.classList.remove('zoomed', 'is-zoomed');
    if (img) {
        img.style.transform = '';
        img.style.transformOrigin = 'center center';
    }
}

function applyViewerTransform(img) {
    if (!img) return;
    img.style.transformOrigin = 'center center';
    img.style.transform = `translate3d(${touchTranslateX}px, ${touchTranslateY}px, 0) scale(${touchScale})`;
}

function shouldContainImage(src) {
    if (!src) return false;
    return /\/(model|size|care)\//i.test(src);
}

function applyCardImage(mainImg, src) {
    if (!mainImg || !src) return;
    mainImg.src = src;
    mainImg.setAttribute('src', src);
    if (shouldContainImage(src)) {
        mainImg.setAttribute('data-fit', 'contain');
    } else {
        mainImg.removeAttribute('data-fit');
    }
}

function getCardGallery(card, fallbackSrc) {
    if (!card) return [{ src: fallbackSrc, colorName: '', label: '' }];
    const code = card.dataset.code || '';
    const thumbs = Array.from(card.querySelectorAll('.product-thumbs .thumb'));
    const swatches = Array.from(card.querySelectorAll('.color-swatch'));
    const t = getDict();

    const items = thumbs.map((thumb) => {
        const src = thumb.getAttribute('src');
        const matchingSwatch = swatches.find(s => s.getAttribute('data-img') === src);
        let label = code;
        if (src && src.includes('/size/')) label = `${code} — ${t['modal.sizeGuide']}`;
        else if (src && src.includes('/care/')) label = `${code} — ${t['modal.careInstructions']}`;
        else if (matchingSwatch) label = `${code} — ${matchingSwatch.getAttribute('data-color')}`;
        return {
            src,
            colorName: matchingSwatch ? matchingSwatch.getAttribute('data-color') : '',
            label
        };
    }).filter(item => item.src);

    return items.length ? items : [{ src: fallbackSrc, colorName: '', label: code }];
}

function syncCardWithSrc(card, src, colorName = '') {
    if (!card || !src) return;
    const mainImg = card.querySelector('.product-img');
    if (mainImg) {
        applyCardImage(mainImg, src);
    }

    card.querySelectorAll('.product-thumbs .thumb').forEach(t => {
        t.classList.toggle('active', t.getAttribute('src') === src);
    });

    let matchedSwatch = null;
    card.querySelectorAll('.color-swatch').forEach(s => {
        const isMatch = s.getAttribute('data-img') === src;
        s.classList.toggle('active', isMatch);
        if (isMatch) matchedSwatch = s;
    });

    const colorNameEl = card.querySelector('.selected-color-name');
    if (colorNameEl) {
        colorNameEl.textContent = matchedSwatch ? (matchedSwatch.getAttribute('data-color') || '') : (colorName || '');
    }
}

function renderViewerThumbs(modal) {
    const thumbsWrap = modal.querySelector('#teximZoomThumbs');
    if (!thumbsWrap) return;
    thumbsWrap.innerHTML = '';

    viewerGallery.forEach((item, idx) => {
        const thumb = document.createElement('img');
        thumb.src = item.src;
        thumb.alt = item.label || `Thumb ${idx + 1}`;
        thumb.draggable = false;
        thumb.className = 'zoom-thumb' + (idx === viewerIndex ? ' active' : '');
        thumb.addEventListener('click', (e) => {
            e.stopPropagation();
            showViewerSlide(idx);
        });
        thumbsWrap.appendChild(thumb);
    });
}

function showViewerSlide(index) {
    const modal = document.getElementById('teximZoomViewerModal');
    if (!modal || !viewerGallery.length) return;

    viewerIndex = (index + viewerGallery.length) % viewerGallery.length;
    const item = viewerGallery[viewerIndex];

    const container = modal.querySelector('#teximZoomContainer');
    const img = modal.querySelector('#teximZoomImg');
    const caption = modal.querySelector('#teximZoomCaption');

    resetViewerTransform(container, img);
    if (img) {
        img.draggable = false;
        img.src = item.src;
        img.alt = item.label || 'Zoom Preview';
    }
    if (caption) {
        caption.textContent = item.label
            ? `${item.label} (${viewerIndex + 1} / ${viewerGallery.length})`
            : `${viewerIndex + 1} / ${viewerGallery.length}`;
    }

    const thumbsWrap = modal.querySelector('#teximZoomThumbs');
    const thumbs = modal.querySelectorAll('#teximZoomThumbs .zoom-thumb');
    let activeThumb = null;
    thumbs.forEach((t, i) => {
        const isActive = i === viewerIndex;
        t.classList.toggle('active', isActive);
        if (isActive) activeThumb = t;
    });

    if (thumbsWrap && activeThumb) {
        const targetLeft = activeThumb.offsetLeft - (thumbsWrap.clientWidth / 2) + (activeThumb.offsetWidth / 2);
        thumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    if (viewerSourceCard) {
        syncCardWithSrc(viewerSourceCard, item.src, item.colorName);
    }
}

function stepViewerSlide(direction) {
    if (!viewerGallery.length) return;
    showViewerSlide(viewerIndex + direction);
}

function getTouchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

function attachTouchZoomAndSwipe(viewerContainer, viewerImage) {
    if (!viewerContainer || !viewerImage || viewerContainer.dataset.touchZoomAttached === '1') return;
    viewerContainer.dataset.touchZoomAttached = '1';

    let mode = 'none'; // 'swipe' | 'pinch' | 'pan'
    let startX = 0;
    let startY = 0;
    let startDist = 0;
    let startScale = 1;
    let panStartX = 0;
    let panStartY = 0;
    let panOriginX = 0;
    let panOriginY = 0;
    const SWIPE_THRESHOLD = 45;

    viewerContainer.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
            mode = 'pinch';
            startDist = getTouchDistance(e.touches[0], e.touches[1]) || 1;
            startScale = touchScale;
            viewerImage.style.transition = 'none';
        } else if (e.touches.length === 1) {
            const t = e.touches[0];
            if (touchScale > 1.02) {
                mode = 'pan';
                panStartX = t.clientX;
                panStartY = t.clientY;
                panOriginX = touchTranslateX;
                panOriginY = touchTranslateY;
                viewerImage.style.transition = 'none';
            } else {
                mode = 'swipe';
                startX = t.clientX;
                startY = t.clientY;
            }
        }
    }, { passive: true });

    viewerContainer.addEventListener('touchmove', (e) => {
        if (mode === 'pinch' && e.touches.length === 2) {
            if (e.cancelable) e.preventDefault();
            const dist = getTouchDistance(e.touches[0], e.touches[1]);
            touchScale = Math.max(1, Math.min(4, startScale * (dist / startDist)));
            if (touchScale <= 1.02) {
                touchTranslateX = 0;
                touchTranslateY = 0;
            }
            viewerContainer.classList.toggle('zoomed', touchScale > 1.05);
            viewerContainer.classList.toggle('is-zoomed', touchScale > 1.05);
            applyViewerTransform(viewerImage);
        } else if (mode === 'pan' && e.touches.length === 1 && touchScale > 1.02) {
            if (e.cancelable) e.preventDefault();
            const t = e.touches[0];
            const maxX = (viewerContainer.clientWidth * (touchScale - 1)) / 2;
            const maxY = (viewerContainer.clientHeight * (touchScale - 1)) / 2;
            touchTranslateX = Math.max(-maxX, Math.min(maxX, panOriginX + (t.clientX - panStartX)));
            touchTranslateY = Math.max(-maxY, Math.min(maxY, panOriginY + (t.clientY - panStartY)));
            applyViewerTransform(viewerImage);
        }
    }, { passive: false });

    viewerContainer.addEventListener('touchend', (e) => {
        viewerImage.style.transition = 'transform 0.14s ease-out';

        if (mode === 'swipe' && e.changedTouches.length === 1 && touchScale <= 1.02) {
            const t = e.changedTouches[0];
            const dx = t.clientX - startX;
            const dy = t.clientY - startY;
            if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
                stepViewerSlide(dx < 0 ? 1 : -1);
            }
        }

        if (e.touches.length === 0) {
            if (touchScale <= 1.03) {
                resetViewerTransform(viewerContainer, viewerImage);
            }
            mode = 'none';
        } else if (e.touches.length === 1 && touchScale > 1.02) {
            mode = 'pan';
            panStartX = e.touches[0].clientX;
            panStartY = e.touches[0].clientY;
            panOriginX = touchTranslateX;
            panOriginY = touchTranslateY;
        }
    }, { passive: true });

    viewerContainer.addEventListener('touchcancel', () => {
        viewerImage.style.transition = 'transform 0.14s ease-out';
        if (touchScale <= 1.03) {
            resetViewerTransform(viewerContainer, viewerImage);
        }
        mode = 'none';
    }, { passive: true });
}

function openImageViewer(imageSrcOrGallery, startIndex = 0, sourceCard = null) {
    const t = getDict();
    let viewerModal = document.getElementById('teximZoomViewerModal');

    if (!viewerModal) {
        viewerModal = document.createElement('div');
        viewerModal.id = 'teximZoomViewerModal';
        viewerModal.className = 'product-modal zoom-modal';
        viewerModal.innerHTML = `
            <div class="modal-overlay" onclick="closeImageViewer()"></div>
            <div class="modal-content zoom-modal-box" role="dialog" aria-modal="true" aria-label="${t['modal.ariaLabel']}" style="max-width: 900px; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: center;">
                <button type="button" class="modal-close-btn zoom-modal-close" onclick="closeImageViewer()" aria-label="${t['modal.close']}">&times;</button>
                <div class="zoom-stage-wrap">
                    <button type="button" class="zoom-nav-btn zoom-nav-prev" aria-label="${t['modal.prev']}">&#8249;</button>
                    <div id="teximZoomContainer" class="zoom-container zoom-stage">
                        <img id="teximZoomImg" class="zoomable-img" src="" alt="Zoom Preview">
                    </div>
                    <button type="button" class="zoom-nav-btn zoom-nav-next" aria-label="${t['modal.next']}">&#8250;</button>
                </div>
                <div id="teximZoomThumbs" class="zoom-thumbs"></div>
                <div id="teximZoomCaption" class="zoom-caption"></div>
            </div>
        `;
        document.body.appendChild(viewerModal);

        // Затваряне при клик извън бялата кутия (десктоп и мобилно)
        viewerModal.addEventListener('click', (e) => {
            if (e.target === viewerModal || e.target.classList.contains('modal-overlay')) {
                closeImageViewer();
            }
        });

        const modalContent = viewerModal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.addEventListener('click', (e) => e.stopPropagation());
        }

        const prevBtn = viewerModal.querySelector('.zoom-nav-prev');
        const nextBtn = viewerModal.querySelector('.zoom-nav-next');
        const viewerContainer = viewerModal.querySelector('#teximZoomContainer');
        const viewerImage = viewerModal.querySelector('#teximZoomImg');

        if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepViewerSlide(-1); });
        if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepViewerSlide(1); });

        if (viewerContainer && viewerImage) {
            viewerContainer.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.innerWidth <= 900) return;
                const isZoomed = viewerContainer.classList.toggle('zoomed');
                viewerContainer.classList.toggle('is-zoomed', isZoomed);
                touchScale = isZoomed ? 2 : 1;
                touchTranslateX = 0;
                touchTranslateY = 0;
                if (isZoomed) {
                    updateImageOrigin(e, viewerContainer, viewerImage);
                } else {
                    viewerImage.style.transform = '';
                    viewerImage.style.transformOrigin = 'center center';
                }
            });

            viewerContainer.addEventListener('mousemove', (e) => {
                if (window.innerWidth <= 900) return;
                if (viewerContainer.classList.contains('zoomed')) {
                    updateImageOrigin(e, viewerContainer, viewerImage);
                }
            });

            attachTouchZoomAndSwipe(viewerContainer, viewerImage);
        }
    } else {
        const box = viewerModal.querySelector('.modal-content');
        const closeBtn = viewerModal.querySelector('.zoom-modal-close');
        const prevBtn = viewerModal.querySelector('.zoom-nav-prev');
        const nextBtn = viewerModal.querySelector('.zoom-nav-next');
        if (box) box.setAttribute('aria-label', t['modal.ariaLabel']);
        if (closeBtn) closeBtn.setAttribute('aria-label', t['modal.close']);
        if (prevBtn) prevBtn.setAttribute('aria-label', t['modal.prev']);
        if (nextBtn) nextBtn.setAttribute('aria-label', t['modal.next']);
    }

    viewerSourceCard = sourceCard || null;
    if (Array.isArray(imageSrcOrGallery)) {
        viewerGallery = imageSrcOrGallery;
        viewerIndex = Math.max(0, Math.min(startIndex, viewerGallery.length - 1));
    } else {
        viewerGallery = [{ src: imageSrcOrGallery, colorName: '', label: '' }];
        viewerIndex = 0;
    }

    renderViewerThumbs(viewerModal);
    showViewerSlide(viewerIndex);

    viewerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateImageOrigin(e, container, img) {
    if (!container || !img) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    img.style.transformOrigin = `${x}% ${y}%`;
}

function closeImageViewer() {
    const viewerModal = document.getElementById('teximZoomViewerModal');
    if (viewerModal) {
        const activeContainer = viewerModal.querySelector('#teximZoomContainer');
        const activeViewerImg = viewerModal.querySelector('#teximZoomImg');
        resetViewerTransform(activeContainer, activeViewerImg);
        viewerModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    viewerSourceCard = null;
}
