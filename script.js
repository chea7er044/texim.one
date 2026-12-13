document.addEventListener('DOMContentLoaded', () => {
    // Клик върху квадратен цветен маркер -> сменя снимката, активира квадрата и синхронизира миниатюрата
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
                    colorNameEl.textContent = `— ${colorLabel}`;
                }

                mainImg.removeAttribute('loading');
                mainImg.src = targetSrc;
                mainImg.setAttribute('src', targetSrc);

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
                        matchedThumb.removeAttribute('loading');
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
                clickedThumb.removeAttribute('loading');
                mainImg.removeAttribute('loading');
                mainImg.src = newSrc;
                mainImg.setAttribute('src', newSrc);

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
                        colorNameEl.textContent = `— ${label}`;
                    }
                } else if (colorNameEl) {
                    colorNameEl.textContent = '';
                }
            }
            return;
        }

        // Клик върху голямата снимка в картата -> отваря модала с 3x зуум
        const imageWrapper = e.target.closest('.product-image-wrapper');
        if (imageWrapper) {
            e.preventDefault();
            e.stopPropagation();

            const card = imageWrapper.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const currentSrc = mainImg ? (mainImg.getAttribute('src') || mainImg.src) : '';

            if (currentSrc) {
                if (mainImg) mainImg.removeAttribute('loading');
                openImageViewer(currentSrc);
            }
        }
    });

    // Затваряне с ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeImageViewer();
        }
    });
});

function openImageViewer(imageSrc) {
    let viewerModal = document.getElementById('teximZoomViewerModal');

    if (!viewerModal) {
        viewerModal = document.createElement('div');
        viewerModal.id = 'teximZoomViewerModal';
        viewerModal.className = 'product-modal';
        viewerModal.innerHTML = `
            <div class="modal-overlay" onclick="closeImageViewer()"></div>
            <div class="modal-content" style="max-width: 900px; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: center;">
                <button type="button" class="modal-close-btn" onclick="closeImageViewer()" aria-label="Close">&times;</button>
                <div id="teximZoomContainer" class="zoom-container">
                    <img id="teximZoomImg" class="zoomable-img" src="" alt="Zoom Preview">
                </div>
            </div>
        `;
        document.body.appendChild(viewerModal);

        const viewerContainer = viewerModal.querySelector('#teximZoomContainer');
        const viewerImage = viewerModal.querySelector('#teximZoomImg');

        if (viewerContainer && viewerImage) {
            viewerContainer.addEventListener('click', (e) => {
                if (window.innerWidth > 768) {
                    const isZoomed = viewerContainer.classList.toggle('zoomed');
                    if (isZoomed) {
                        updateImageOrigin(e, viewerContainer, viewerImage);
                    } else {
                        viewerImage.style.transformOrigin = 'center center';
                    }
                }
            });

            viewerContainer.addEventListener('mousemove', (e) => {
                if (window.innerWidth > 768 && viewerContainer.classList.contains('zoomed')) {
                    updateImageOrigin(e, viewerContainer, viewerImage);
                }
            });
        }
    }

    const activeContainer = viewerModal.querySelector('#teximZoomContainer');
    const activeViewerImg = viewerModal.querySelector('#teximZoomImg');

    if (activeContainer) activeContainer.classList.remove('zoomed');
    if (activeViewerImg) {
        activeViewerImg.removeAttribute('loading');
        activeViewerImg.style.transformOrigin = 'center center';
        activeViewerImg.src = imageSrc;
    }

    viewerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateImageOrigin(e, container, img) {
    if (!container || !img) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    img.style.transformOrigin = `${x}% ${y}%`;
}

function closeImageViewer() {
    const viewerModal = document.getElementById('teximZoomViewerModal');
    if (viewerModal) {
        const activeContainer = viewerModal.querySelector('#teximZoomContainer');
        const activeViewerImg = viewerModal.querySelector('#teximZoomImg');
        if (activeContainer) activeContainer.classList.remove('zoomed');
        if (activeViewerImg) activeViewerImg.style.transformOrigin = 'center center';
        viewerModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
