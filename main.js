document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // 1. ОБЩЕЕ ДЛЯ ВСЕХ СТРАНИЦ: Версия для слабовидящих + сохранение состояния
    // =========================================================================
    const accessibilityBtn = document.getElementById('accessibilityToggle');
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }

    if (accessibilityBtn) {
        accessibilityBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.classList.toggle('high-contrast');
            localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
        });
    }

    // Автоматическая подсветка активной страницы в меню
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav a').forEach((link) => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // =========================================================================
    // 2. СТРАНИЦА "АБИТУРИЕНТАМ" (applicants.html): Переключение 4 точек
    // =========================================================================
    const commissionItems = document.querySelectorAll('.commission-dots-list li');
    const commissionTitle = document.getElementById('commissionDetailTitle');
    const commissionText = document.getElementById('commissionDetailText');
    const commissionImg = document.getElementById('commissionPhotoImg');

    if (commissionItems.length > 0 && commissionTitle && commissionText) {
        commissionItems.forEach((item) => {
            item.addEventListener('click', () => {
                commissionItems.forEach((el) => el.classList.remove('active'));
                item.classList.add('active');

                commissionTitle.textContent = item.dataset.title || '';
                commissionText.textContent = item.dataset.text || '';

                if (commissionImg && item.dataset.img) {
                    commissionImg.src = item.dataset.img;
                }
            });
        });
    }

    // =========================================================================
    // 3. СТРАНИЦА "СТУДЕНТАМ" (students.html): Интерактив в блоке "Студ-совет"
    // =========================================================================
    const studCards = document.querySelectorAll('.stud-sovet-item');
    const studDetailTitle = document.getElementById('studDetailTitle');
    const studDetailText = document.getElementById('studDetailText');

    if (studCards.length > 0 && studDetailTitle && studDetailText) {
        studCards.forEach((card) => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                studCards.forEach((c) => c.style.borderColor = 'var(--border-color)');
                card.style.borderColor = 'var(--primary-dark)';
                studDetailTitle.textContent = card.dataset.title || '';
                studDetailText.textContent = card.dataset.text || '';
            });
        });
    }

    // =========================================================================
    // 4. СТРАНИЦА "КОНТАКТЫ" (contacts.html): Валидация и отправка формы
    // =========================================================================
    const feedbackForm = document.getElementById('feedbackForm');
    const formStatus = document.getElementById('formStatus');

    if (feedbackForm && formStatus) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail').value.trim();
            const message = document.getElementById('userMessage').value.trim();

            if (!name || !email || !message) {
                formStatus.innerHTML = '<div class="alert alert-danger py-2">Пожалуйста, заполните все обязательные поля (*).</div>';
                return;
            }

            if (!email.includes('@') || !email.includes('.')) {
                formStatus.innerHTML = '<div class="alert alert-danger py-2">Введите корректный адрес электронной почты.</div>';
                return;
            }

            formStatus.innerHTML = `<div class="alert alert-success py-2">Спасибо, ${name}! Ваше обращение успешно отправлено.</div>`;
            feedbackForm.reset();
        });
    }
        const backToTopBtn = document.getElementById('btn-back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.remove('d-none');
            } else {
                backToTopBtn.classList.add('d-none');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
