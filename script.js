document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. МОБИЛНО БУРГЕР МЕНЮ (TOGGLE)
    // ==========================================
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');

            const icon = burgerBtn.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Затваряне на менюто при клик извън него
        document.addEventListener('click', (e) => {
            if (
                navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !burgerBtn.contains(e.target)
            ) {
                navMenu.classList.remove('active');
                const icon = burgerBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        });
    }

    // ==========================================
    // 2. ПЛАВНА НАВИГАЦИЯ (SMOOTH SCROLL)
    // ==========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId && targetId.length > 1) {
                try {
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        e.preventDefault();
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });

                        // Затваряне на мобилното меню при клик върху линк
                        if (navMenu && navMenu.classList.contains('active')) {
                            navMenu.classList.remove('active');
                            const icon = burgerBtn ? burgerBtn.querySelector('i') : null;
                            if (icon) {
                                icon.className = 'fa-solid fa-bars';
                            }
                        }
                    }
                } catch (err) {
                    // Предотвратява срив при невалидни ID-та
                }
            }
        });
    });

    // ==========================================
    // 3. СИНХРОНИЗАЦИЯ НА ЦВЕТОВЕТЕ, МИНИАТЮРИТЕ И ЗУУМА В КАРТИТЕ
    // ==========================================
    const mainImg = document.getElementById('main-product-img');
    const colorNameLabel = document.getElementById('selected-color-name');

    const swatches = document.querySelectorAll('.swatch, .color-box');
    const thumbnails = document.querySelectorAll('.thumb-item, .thumb');

    function changeMainImage(newSrc, targetImgElement = mainImg) {
        if (targetImgElement && newSrc) {
            targetImgElement.style.opacity = '1';
            targetImgElement.src = newSrc;
            targetImgElement.setAttribute('src', newSrc);
        }
    }

    function updateSelectedColor(colorCode) {
        if (!colorCode) return;

        const activeSwatch = document.querySelector(`[data-color="${colorCode}"]`);
        const activeThumb = document.querySelector(`.thumb-item[data-color="${colorCode}"], .thumb[data-color="${colorCode}"]`);

        swatches.forEach(s => s.classList.remove('active'));
        thumbnails.forEach(t => t.classList.remove('active'));

        if (activeSwatch) activeSwatch.classList.add('active');
        if (activeThumb) {
            activeThumb.classList.add('active');
            activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }

        const newImgSrc = activeSwatch ? activeSwatch.getAttribute('data-img') : null;
        const newColorName = activeSwatch ? activeSwatch.getAttribute('data-color-name') : null;

        if (colorNameLabel && newColorName) {
            colorNameLabel.textContent = newColorName;
        }

        if (newImgSrc) {
            changeMainImage(newImgSrc);
        }
    }

    swatches.forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            e.stopPropagation();
            const color = swatch.getAttribute('data-color');
            updateSelectedColor(color);
        });
    });

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const parentCard = thumb.closest('.product-card');
            const cardMainImg = parentCard ? parentCard.querySelector('.product-img') : mainImg;
            const color = thumb.getAttribute('data-color');

            if (color && !parentCard) {
                updateSelectedColor(color);
            } else {
                const imgSrc = thumb.getAttribute('data-img') || thumb.getAttribute('src');
                const siblingThumbs = parentCard
                    ? parentCard.querySelectorAll('.thumb-item, .thumb')
                    : thumbnails;

                siblingThumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                changeMainImage(imgSrc, cardMainImg);
            }
        });
    });

    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const cardMainImg = card.querySelector('.product-img');
        const imageWrapper = card.querySelector('.product-image-wrapper');

        if (imageWrapper && cardMainImg) {
            imageWrapper.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const currentSrc = cardMainImg.currentSrc || cardMainImg.getAttribute('src') || cardMainImg.src;
                if (currentSrc) {
                    openImageViewer(currentSrc);
                }
            });
        }
    });

    if (mainImg) {
        mainImg.style.transition = 'opacity 0.15s ease-in-out';
    }

    document.querySelectorAll('.product-img').forEach(img => {
        img.style.transition = 'opacity 0.15s ease-in-out';
    });

    // ==========================================
    // 4. ДИНАМИЧЕН ПРОДУКТОВ МОДАЛЕН ПРОЗОРЕЦ (QUICK VIEW с миниатюри и зуум)
    // ==========================================
    const modal = document.getElementById('productModal');

    if (modal) {
        const modalImg = document.getElementById('modalImg') || modal.querySelector('.modal-image-wrapper img');
        const modalImgContainer = document.getElementById('infoImgContainer');
        const modalThumbnailsContainer = document.getElementById('modalThumbnails');
        const modalCode = document.getElementById('modalCode') || modal.querySelector('.modal-code');
        const modalTitle = document.getElementById('modalTitle') || modal.querySelector('.modal-title');
        const modalPrice = document.getElementById('modalPrice') || modal.querySelector('.modal-price');
        const modalDescription = document.getElementById('modalDescription');
        const modalFabric = document.getElementById('modalFabric');

        // Спецификации в модала
        const modalSizes = document.getElementById('modalSizes');
        const modalFit = document.getElementById('modalFit');
        const modalWeight = document.getElementById('modalWeight');

        const modalCloseBtn = document.getElementById('modalCloseBtn') || modal.querySelector('.modal-close-btn');
        const modalOverlay = document.getElementById('modalOverlay') || modal.querySelector('.modal-overlay');

        // Зуум функционалност за модалната снимка
        if (modalImgContainer && modalImg) {
            modalImgContainer.addEventListener('click', (e) => {
                if (window.innerWidth > 768) {
                    modalImgContainer.classList.toggle('zoomed');
                    if (modalImgContainer.classList.contains('zoomed')) {
                        updateImageOrigin(e, modalImgContainer, modalImg);
                    } else {
                        modalImg.style.transformOrigin = 'center center';
                    }
                }
            });

            modalImgContainer.addEventListener('mousemove', (e) => {
                if (window.innerWidth > 768 && modalImgContainer.classList.contains('zoomed')) {
                    updateImageOrigin(e, modalImgContainer, modalImg);
                }
            });
        }

        function setModalImage(imgSrc) {
            if (!modalImg || !imgSrc) return;
            if (modalImgContainer) {
                modalImgContainer.classList.remove('zoomed');
            }
            modalImg.style.transformOrigin = 'center center';
            modalImg.src = imgSrc;
        }

        function openModal(card) {
            const code = card.getAttribute('data-code') || card.querySelector('.product-code')?.textContent || '';
            const title = card.getAttribute('data-title') || card.querySelector('.product-title')?.textContent || '';
            const price = card.getAttribute('data-price') || card.querySelector('.product-card-price')?.textContent || '';
            const oldPrice = card.getAttribute('data-old-price') || card.querySelector('.product-old-price')?.textContent || '';
            const defaultImgSrc = card.getAttribute('data-img') || card.querySelector('.product-img')?.getAttribute('src') || card.querySelector('.product-img')?.src || '';
            const imagesAttr = card.getAttribute('data-images');

            const description = card.getAttribute('data-description') || '';
            const fabric = card.getAttribute('data-fabric') || '';

            const sizes = card.getAttribute('data-sizes') || '';
            const fit = card.getAttribute('data-fit') || '';
            const weight = card.getAttribute('data-weight') || '';

            if (modalCode) modalCode.textContent = code;
            if (modalTitle) modalTitle.textContent = title;
            if (modalPrice) modalPrice.textContent = price;

            // Управление на старата задраскана цена в модала (отдясно на актуалната)
            const modalPriceWrapper = modal.querySelector('.modal-price-wrapper') || (modalPrice ? modalPrice.parentElement : null);
            if (modalPriceWrapper) {
                let modalOldPriceElement = modalPriceWrapper.querySelector('.modal-old-price');

                if (oldPrice) {
                    if (!modalOldPriceElement) {
                        modalOldPriceElement = document.createElement('span');
                        modalOldPriceElement.className = 'modal-old-price';
                        modalPriceWrapper.appendChild(modalOldPriceElement);
                    }
                    modalOldPriceElement.textContent = oldPrice;
                    modalOldPriceElement.style.display = 'inline';
                } else if (modalOldPriceElement) {
                    modalOldPriceElement.style.display = 'none';
                }
            }

            if (modalDescription) modalDescription.textContent = description;
            if (modalFabric) modalFabric.textContent = fabric;

            if (modalSizes) modalSizes.textContent = sizes;
            if (modalFit) modalFit.textContent = fit;
            if (modalWeight) modalWeight.textContent = weight;

            // Събиране на списъка със снимки за галерията
            let imagesList = [];
            if (imagesAttr) {
                imagesList = imagesAttr.split(',').map(img => img.trim()).filter(img => img.length > 0);
            }
            if (imagesList.length === 0 && defaultImgSrc) {
                imagesList = [defaultImgSrc];
            }

            setModalImage(imagesList[0] || defaultImgSrc);

            if (modalThumbnailsContainer) {
                modalThumbnailsContainer.innerHTML = '';
                imagesList.forEach((imgSrc, index) => {
                    const thumbEl = document.createElement('img');
                    thumbEl.src = imgSrc;
                    thumbEl.alt = `${code} preview ${index + 1}`;
                    thumbEl.className = index === 0 ? 'thumb active' : 'thumb';
                    thumbEl.addEventListener('click', (e) => {
                        e.stopPropagation();
                        setModalImage(imgSrc);
                        modalThumbnailsContainer.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                        thumbEl.classList.add('active');
                    });
                    modalThumbnailsContainer.appendChild(thumbEl);
                });
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeProductModal() {
            if (modalImgContainer) {
                modalImgContainer.classList.remove('zoomed');
            }
            if (modalImg) {
                modalImg.style.transformOrigin = 'center center';
            }
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                closeProductModal();
            });
        }

        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                closeProductModal();
            });
        }

        // Излагаме openModal при нужда, без да блокира миниатюрите и снимките в картата
        window.openProductModal = openModal;
    }

    // Затваряне на отворен модал или зуум преглед с ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeImageViewer();
            if (modal && modal.classList.contains('active')) {
                if (modalImgContainer) modalImgContainer.classList.remove('zoomed');
                if (modalImg) modalImg.style.transformOrigin = 'center center';
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
});

// ==========================================
// 5. ЗУУМ ПРЕГЛЕД НА СНИМКА (3X НА ДЕСКТОП ПРИ КЛИК И ДВИЖЕНИЕ)
// ==========================================
function openImageViewer(imageSrc) {
    let viewerModal = document.getElementById('infoImageViewerModal');

    if (!viewerModal) {
        viewerModal = document.createElement('div');
        viewerModal.id = 'infoImageViewerModal';
        viewerModal.className = 'product-modal';
        viewerModal.innerHTML = `
            <div class="modal-overlay" onclick="closeImageViewer()"></div>
            <div class="modal-content" style="max-width: 900px; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: center; position: relative;">
                <button type="button" class="modal-close-btn" onclick="closeImageViewer()" aria-label="Close">&times;</button>
                <div id="infoImgContainer">
                    <img id="infoViewerImg" src="" alt="Zoom Preview">
                </div>
            </div>
        `;
        document.body.appendChild(viewerModal);

        const viewerContainer = viewerModal.querySelector('#infoImgContainer');
        const viewerImage = viewerModal.querySelector('#infoViewerImg');

        if (viewerContainer && viewerImage) {
            viewerContainer.addEventListener('click', (e) => {
                if (window.innerWidth > 768) {
                    viewerContainer.classList.toggle('zoomed');
                    if (viewerContainer.classList.contains('zoomed')) {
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

    const activeContainer = viewerModal.querySelector('#infoImgContainer');
    const activeViewerImg = viewerModal.querySelector('#infoViewerImg');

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
    const y = Math.max(0, Math.min(100,
