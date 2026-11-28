document.addEventListener('DOMContentLoaded', () => {
    // Премахваме lazy loading от снимките в картите и миниатюрите, за да се сменят мигновено
    document.querySelectorAll('.product-card img').forEach(img => {
        img.removeAttribute('loading');
    });

    // Делегирани кликове за миниатюрите в картите и за голямата снимка
    document.addEventListener('click', (e) => {
        const clickedThumb = e.target.closest('.product-thumbs .thumb');
        if (clickedThumb) {
            e.preventDefault();
            e.stopPropagation();

            const card = clickedThumb.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const newSrc = clickedThumb.getAttribute('data-img') || clickedThumb.getAttribute('src');

            if (card && mainImg && newSrc) {
                card.querySelectorAll('.product-thumbs .thumb').forEach(t => t.classList.remove('active'));
                clickedThumb.classList.add('active');
                mainImg.removeAttribute('loading');
                mainImg.src = newSrc;
                mainImg.setAttribute('src', newSrc);
            }
            return;
        }

        const imageWrapper = e.target.closest('.product-image-wrapper');
        if (imageWrapper) {
            e.preventDefault();
            e.stopPropagation();

            const card = imageWrapper.closest('.product-card');
            const mainImg = card ? card.querySelector('.product-img') : null;
            const currentSrc = mainImg ? (mainImg.currentSrc || mainImg.getAttribute('src') || mainImg.src) : '';

            if (currentSrc) {
                openImageViewer(currentSrc);
            }
        }
    });

    // Затваряне на зуум модала с ESC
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
