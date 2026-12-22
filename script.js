const IN_STOCK_CODES = new Set(['N7200']); // само унисекс тениските

function initAvailabilityBadges() {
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
        badge.textContent = isInStock
            ? 'In stock · Delivery up to 2-3 business days'
            : 'Imported on order · Delivery up to 14 days';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initAvailabilityBadges();

    // Клик върху цветен квадрат -> сменя снимката, активира квадрата и синхронизира миниатюрата
    document.addEventListener('click', (e) => {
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

    const items = thumbs.map((thumb) => {
        const src = thumb.getAttribute('src');
        const matchingSwatch = swatches.find(s => s.getAttribute('data-img') === src);
        let label = code;
        if (src && src.includes('/size/')) label = `${code} — Size Guide`;
        else if (src && src.includes('/care/')) label = `${code} — Care Instructions`;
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
    let viewerModal = document.getElementById('teximZoomViewerModal');

    if (!viewerModal) {
        viewerModal = document.createElement('div');
        viewerModal.id = 'teximZoomViewerModal';
        viewerModal.className = 'product-modal zoom-modal';
        viewerModal.innerHTML = `
            <div class="modal-overlay" onclick="closeImageViewer()"></div>
            <div class="modal-content zoom-modal-box" style="max-width: 900px; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: center;">
                <button type="button" class="modal-close-btn zoom-modal-close" onclick="closeImageViewer()" aria-label="Close">&times;</button>
                <div class="zoom-stage-wrap">
                    <button type="button" class="zoom-nav-btn zoom-nav-prev" aria-label="Previous image">&#8249;</button>
                    <div id="teximZoomContainer" class="zoom-container zoom-stage">
                        <img id="teximZoomImg" class="zoomable-img" src="" alt="Zoom Preview">
                    </div>
                    <button type="button" class="zoom-nav-btn zoom-nav-next" aria-label="Next image">&#8250;</button>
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
