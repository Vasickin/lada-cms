// ПАРАЛЛАКС ЭФФЕКТ
class BackgroundParallax {
    constructor() {
        this.bg = document.getElementById('mainBackground');
        this.ticking = false;
        this.settings = {
            intensity: 0.01,     // Сила движения (0.1-0.5)
            opacityMin: 0.05,   // Минимальная прозрачность
            opacityMax: 0.15,   // Максимальная прозрачность
            enabled: true       // Включить/выключить
        };

        if (this.bg && this.settings.enabled) {
            this.init();
        }
    }

    init() {
        // Дебаунс скролла для производительности
        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.update();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });

        // Предзагрузка фона
        this.preloadImage();
    }

    update() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.scrollHeight;

        const scrollProgress = scrolled / (documentHeight - windowHeight);
        const moveY = scrolled * this.settings.intensity;

        this.bg.style.transform = `translateY(${moveY}px)`;

        const opacity = this.settings.opacityMin +
            (scrollProgress * (this.settings.opacityMax - this.settings.opacityMin));
        this.bg.style.opacity = String(Math.min(this.settings.opacityMax,
            Math.max(this.settings.opacityMin, opacity)));
    }

    preloadImage() {
        const img = new Image();
        const bgStyle = window.getComputedStyle(this.bg).backgroundImage;
        const url = bgStyle.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');

        if (url !== 'none') {
            img.src = url;
        }
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new BackgroundParallax();
});