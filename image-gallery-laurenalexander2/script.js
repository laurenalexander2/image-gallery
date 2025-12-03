 document.addEventListener('DOMContentLoaded', function () {
        const galleries = document.querySelectorAll('.gallery');
        const modals = document.querySelectorAll('.modal');
        const modalImages = document.querySelectorAll('.modal-image');
        const closeBtns = document.querySelectorAll('.close');
        const prevBtns = document.querySelectorAll('.prev');
        const nextBtns = document.querySelectorAll('.next');
        const imageSets = [
          ['shine1.jpg',
          'shine2.jpg',
          'shine3.jpg',
          'shine4.jpg',],
          ['fox1.jpg',
          'fox2.jpg',
          'fox3.jpg',
          'fox4.jpg',],
          ['moon1.jpg',
          'moon2.jpg',
          'moon3.jpg',
          'moon4.jpg',]
        ];

        galleries.forEach((gallery, galleryIndex) => {
          const images = imageSets[galleryIndex];
          const modal = modals[galleryIndex];
          const modalImage = modalImages[galleryIndex];
          const closeBtn = closeBtns[galleryIndex];
          const prevBtn = prevBtns[galleryIndex];
          const nextBtn = nextBtns[galleryIndex];
          let currentImageIndex;

          // Dynamically create image elements in gallery
          images.forEach((imageSrc, index) => {
            const img = document.createElement('img');
            img.src = imageSrc;
            img.addEventListener('click', () => openModal(index));
            gallery.appendChild(img);
          });

          function openModal(index) {
            currentImageIndex = index;
            modalImage.src = images[index];
            modal.style.display = 'block';
          }

          function closeModal() {
            modal.style.display = 'none';
          }

          closeBtn.addEventListener('click', closeModal);

          prevBtn.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            modalImage.src = images[currentImageIndex];
          });

          nextBtn.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            modalImage.src = images[currentImageIndex];
          });

        });
      });