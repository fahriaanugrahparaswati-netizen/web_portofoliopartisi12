const clipboardFrame = document.querySelector('.clipboard-frame');
const slidesTrack = document.getElementById('slidesTrack');
const slides = document.querySelectorAll('.slide');
const tabButtons = document.querySelectorAll('.tab-btn');
const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
const pageIndicator = document.getElementById('pageIndicator');
const pageFlash = document.getElementById('pageFlash');

let currentIndex = 0;
const totalSlides = slides.length;
let animTimer = null;

function triggerSlideEffects(direction) {
    if (animTimer) clearTimeout(animTimer);

    // Kilau warna lembut saat halaman bergeser
    if (pageFlash) {
        pageFlash.classList.remove('active');
        void pageFlash.offsetWidth;
        pageFlash.classList.add('active');
    }

    // Miringkan papan & goyangkan stiker sebentar sesuai arah geser
    if (clipboardFrame) {
        clipboardFrame.classList.remove('bump-left', 'bump-right', 'slide-animating');
        void clipboardFrame.offsetWidth;
        clipboardFrame.classList.add('slide-animating');
        if (direction === 'next') {
            clipboardFrame.classList.add('bump-right');
        } else if (direction === 'prev') {
            clipboardFrame.classList.add('bump-left');
        }
    }

    animTimer = setTimeout(() => {
        if (pageFlash) pageFlash.classList.remove('active');
        if (clipboardFrame) {
            clipboardFrame.classList.remove('bump-left', 'bump-right', 'slide-animating');
        }
    }, 380);
}

function updateSlide(index, direction = null) {
    if (index < 0 || index >= totalSlides) return;
    const prevIndex = currentIndex;
    currentIndex = index;

    slidesTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Aktifkan kelas .is-active pada slide terpilih untuk memicu animasi elemen di dalamnya
    slides.forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === currentIndex);
    });

    tabButtons.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === currentIndex);
    });

    pageIndicator.textContent = `Halaman ${currentIndex + 1} dari ${totalSlides}`;
    prevSlideBtn.disabled = currentIndex === 0;
    nextSlideBtn.disabled = currentIndex === totalSlides - 1;

    if (prevIndex !== currentIndex) {
        const moveDir = direction || (currentIndex > prevIndex ? 'next' : 'prev');
        triggerSlideEffects(moveDir);
    }
}

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const slideIndex = parseInt(btn.getAttribute('data-slide'), 10);
        const dir = slideIndex > currentIndex ? 'next' : 'prev';
        updateSlide(slideIndex, dir);
    });
});

prevSlideBtn.addEventListener('click', () => updateSlide(currentIndex - 1, 'prev'));
nextSlideBtn.addEventListener('click', () => updateSlide(currentIndex + 1, 'next'));

// Navigasi keyboard panah kiri & kanan
document.addEventListener('keydown', (e) => {
    if (document.getElementById('noteModal').classList.contains('open')) {
        if (e.key === 'Escape') closeNoteModal();
        return;
    }
    if (e.key === 'ArrowRight') updateSlide(currentIndex + 1, 'next');
    if (e.key === 'ArrowLeft') updateSlide(currentIndex - 1, 'prev');
});

// === KONTROL LAGU LATAR ===
const bgMusic = document.getElementById('bgMusic');
const musicToggleBtn = document.getElementById('musicToggleBtn');

if (bgMusic && musicToggleBtn) {
    bgMusic.volume = 0.35;

    musicToggleBtn.addEventListener('click', async () => {
        try {
            if (bgMusic.paused) {
                await bgMusic.play();
                musicToggleBtn.textContent = '⏸ Jeda Lagu';
                musicToggleBtn.classList.add('playing');
            } else {
                bgMusic.pause();
                musicToggleBtn.textContent = '🎵 Putar Lagu';
                musicToggleBtn.classList.remove('playing');
            }
        } catch (err) {
            musicToggleBtn.textContent = '⚠️ Cek lagu-latar.mp3';
        }
    });
}

// === FILTER CERITA KESEHARIAN & RANGKUMAN SEMINAR ===
const filterButtons = document.querySelectorAll('.f-btn');
const noteCards = document.querySelectorAll('.note-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        noteCards.forEach((card) => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || filterValue === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// === MODAL POP-UP DETAIL CATATAN ===
const noteModal = document.getElementById('noteModal');
const modalCategory = document.getElementById('modalCategory');
const modalHeading = document.getElementById('modalHeading');
const modalText = document.getElementById('modalText');

function openNoteModal(title, category, content) {
    modalHeading.textContent = title;
    modalCategory.textContent = category;
    modalText.textContent = content;
    noteModal.classList.add('open');
}

function closeNoteModal() {
    noteModal.classList.remove('open');
}

noteModal.addEventListener('click', (e) => {
    if (e.target === noteModal) closeNoteModal();
});

// Inisialisasi slide pertama
updateSlide(0);