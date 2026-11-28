document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. МИНИАТЮРИ В КАРТИТЕ + ЗУУМ ПРИ КЛИК НА СНИМКАТА
    // ==========================================
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const mainImg = card.querySelector('.product-img');
        const imageWrapper = card.querySelector('.product-image-wrapper');
        const thumbsContainer = card.querySelector('.product-thumbs');

        // Клик върху миниатюра -> сменя основната снимка в същата карта
        if (thumbsContainer && mainImg) {
            thumbsContainer.addEventListener('click', (e) => {
                const clickedThumb = e.target.closest('.thumb');
                if (!clickedThumb) return;

                e.preventDefault();
                e.stopPropagation();

                const newSrc = clickedThumb.getAttribute('data-img') || clickedThumb.getAttribute('src');
                if (!newSrc) return;

                thumbsContainer.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                clickedThumb.classList.add('active');

                mainImg.src = newSrc;
                mainImg.setAttribute('src', newSrc);
            });
        }

        // Клик върху голямата снимка -> отваря зуум прегледа
        if (imageWrapper && mainImg) {
            imageWrapper.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const currentSrc = mainImg.currentSrc || mainImg.getAttribute('src') || mainImg.src;
                if (currentSrc) {
                    openImageViewer(currentSrc);
                }
            });
        }
    });

    // Затваряне на зуум модала с ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeImageViewer();
        }
    });
});

// ==========================================
// 2. ЗУУМ ПРЕГЛЕД НА СНИМКА (3X НА ДЕСКТОП ПРИ КЛИК И ДВИЖЕНИЕ)
// ==========================================
function openImageViewer(imageSrc) {
    let viewerModal = document.getElementById('infoImageViewerModal');

    if (!viewerModal) {
        viewerModal = document.createElement('div');
        viewerModal.id = 'infoImageViewerModal';
        viewerModal.className = 'product-modal';
        viewerModal.innerHTML = `
            <div class="modal-overlay" onclick="closeImageViewer()"></div>
            <div class="modal-content" style="max-width: 900px; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: center;">
                <button type="button" class="modal-close-btn" onclick="closeImageViewer()" aria-label="Close">&times;</button>
                <div id="zoomViewerContainer" class="zoom-container">
                    <img id="zoomViewerImg" class="zoomable-img" src="" alt="Zoom Preview">
                </div>
            </div>
        `;
        document.body.appendChild(viewerModal);

        const viewerContainer = viewerModal.querySelector('#zoomViewerContainer');
        const viewerImage = viewerModal.querySelector('#zoomViewerImg');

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

    const activeContainer = viewerModal.querySelector('#zoomViewerContainer');
    const activeViewerImg = viewerModal.querySelector('#zoomViewerImg');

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
    const viewerModal = document.getElementById('infoImageViewerModal');
    if (viewerModal) {
        const activeContainer = viewerModal.querySelector('#zoomViewerContainer');
        const activeViewerImg = viewerModal.querySelector('#zoomViewerImg');
        if (activeContainer) activeContainer.classList.remove('zoomed');
        if (activeViewerImg) activeViewerImg.style.transformOrigin = 'center center';
        viewerModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
