document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const subscribeBtn = document.getElementById('subscribeBtn');
    const popup = document.getElementById('popup');
    const popupText = document.getElementById('popupText');
    const closePopupBtn = document.getElementById('closePopup');

    function showPopup(text) {
        if (!popup || !popupText) return;
        popupText.innerText = text;
        popup.style.display = 'flex';
        anime({
            targets: '.popup-content',
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 400,
            easing: 'spring(1, 80, 10, 0)'
        });
        anime({
            targets: popup,
            backgroundColor: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)'],
            duration: 400,
            easing: 'easeOutQuad'
        });
    }

    function closePopup() {
        if (!popup) return;
        anime({
            targets: '.popup-content',
            scale: 0.8,
            opacity: 0,
            duration: 300,
            easing: 'easeInQuad',
            complete: () => { popup.style.display = 'none'; }
        });
        anime({
            targets: popup,
            backgroundColor: ['rgba(0,0,0,0.7)', 'rgba(0,0,0,0)'],
            duration: 300,
            easing: 'easeInQuad'
        });
    }

    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = document.getElementById('subName').value.trim();
            const type = document.getElementById('userType').value;
            const genderInput = document.querySelector('input[name="gender"]:checked');

            if (!name) { showPopup("Пожалуйста, введите имя!"); return; }
            if (!genderInput) { showPopup("Пожалуйста, выберите пол!"); return; }

            const gender = genderInput.value;
            showPopup(`Благодарим за подписку, ${name}!\nВаш статус: ${type}\nПол: ${gender}.`);
        });
    }

    if (closePopupBtn) {
        closePopupBtn.addEventListener('click', closePopup);
        popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });
    }
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const progressBar = document.getElementById('progressBar');
    const currentTime = document.getElementById('currentTime');
    const totalTime = document.getElementById('totalTime');

    if (audio) {
        function formatTime(time) {
            const minutes = Math.floor(time / 60);
            const seconds = Math.floor(time % 60);
            return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        }

        audio.addEventListener('loadedmetadata', () => {
            totalTime.textContent = formatTime(audio.duration);
        });

        playBtn.addEventListener('click', () => {
            audio.play();
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-block';
        });

        pauseBtn.addEventListener('click', () => {
            audio.pause();
            pauseBtn.style.display = 'none';
            playBtn.style.display = 'inline-block';
        });

        stopBtn.addEventListener('click', () => {
            audio.pause();
            audio.currentTime = 0;
            pauseBtn.style.display = 'none';
            playBtn.style.display = 'inline-block';
        });

        volumeSlider.addEventListener('input', () => {
            audio.volume = volumeSlider.value / 100;
        });

        audio.addEventListener('timeupdate', () => {
            const progressPercent = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = progressPercent + '%';
            currentTime.textContent = formatTime(audio.currentTime);
        });
    }

    function setupHoverAnimation(el, scaleHover = 1.05) {
        if (!el) return;
        el.addEventListener('mouseenter', () => anime({ targets: el, scale: scaleHover, duration: 300, easing: 'easeOutQuad' }));
        el.addEventListener('mouseleave', () => anime({ targets: el, scale: 1, duration: 300, easing: 'easeOutQuad' }));
        el.addEventListener('mousedown', () => anime({ targets: el, scale: 0.95, duration: 150, easing: 'easeOutQuad' }));
        el.addEventListener('mouseup', () => anime({ targets: el, scale: scaleHover, duration: 150, easing: 'easeOutQuad' }));
    }

    setupHoverAnimation(subscribeBtn);
    setupHoverAnimation(closePopupBtn);
    document.querySelectorAll('.main-nav a, .page-selector a').forEach(a => setupHoverAnimation(a, 1.02));
    document.querySelectorAll('.bio-item').forEach(a => setupHoverAnimation(a, 1.03));

    function animateOnScroll() {
        const elements = document.querySelectorAll('.bio-item, .video-container, .subscribe-box');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.85 && !el.classList.contains('animated')) {
                anime({ targets: el, translateY: [50, 0], opacity: [0, 1], duration: 800, easing: 'easeOutCubic', delay: anime.stagger(100) });
                el.classList.add('animated');
            }
        });
    }
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    anime({ targets: '.section-title', translateY: [30, 0], opacity: [0, 1], duration: 800, delay: anime.stagger(200), easing: 'easeOutCubic' });
    anime({ targets: '.text-block', translateY: [50, 0], opacity: [0, 1], duration: 1000, delay: 400, easing: 'easeOutCubic' });
});
