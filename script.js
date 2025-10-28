class ProgressSteps {
    constructor() {
        this.currentActive = 1;
        this.steps = [];
        this.init();
    }

    init() {
        this.progress = document.getElementById('progress');
        this.prev = document.getElementById('prev');
        this.next = document.getElementById('next');
        this.complete = document.getElementById('complete');
        this.steps = Array.from(document.querySelectorAll('.step'));
        this.circles = Array.from(document.querySelectorAll('.circle'));
        this.stepContents = Array.from(document.querySelectorAll('.step-content'));
        
        this.bindEvents();
        this.setupCustomization();
        this.update();
    }

    bindEvents() {
        this.next.addEventListener('click', () => this.nextStep());
        this.prev.addEventListener('click', () => this.prevStep());
        this.complete.addEventListener('click', () => this.handleComplete());
        
        // Navegación por teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') this.nextStep();
            if (e.key === 'ArrowLeft') this.prevStep();
        });

        // Click en steps para navegación directa
        this.steps.forEach((step, idx) => {
            step.addEventListener('click', () => {
                if (idx + 1 < this.currentActive) {
                    this.currentActive = idx + 1;
                    this.update();
                }
            });
        });
    }

    nextStep() {
        this.currentActive++;
        if (this.currentActive > this.steps.length) {
            this.currentActive = this.steps.length;
        }
        this.update();
    }

    prevStep() {
        this.currentActive--;
        if (this.currentActive < 1) {
            this.currentActive = 1;
        }
        this.update();
    }

    update() {
        // Update circles
        this.circles.forEach((circle, idx) => {
            circle.classList.toggle('active', idx < this.currentActive);
        });

        // Update progress bar
        const progressWidth = ((this.currentActive - 1) / (this.steps.length - 1)) * 100;
        this.progress.style.width = `${progressWidth}%`;

        // Update ARIA attributes
        this.progress.setAttribute('aria-valuenow', this.currentActive);

        // Update step contents
        this.stepContents.forEach((content, idx) => {
            content.classList.toggle('active', idx + 1 === this.currentActive);
        });

        // Update buttons
        this.prev.disabled = this.currentActive === 1;
        
        if (this.currentActive === this.steps.length) {
            this.next.style.display = 'none';
            this.complete.style.display = 'block';
        } else {
            this.next.style.display = 'block';
            this.complete.style.display = 'none';
        }
    }

    handleComplete() {
        // Animación de finalización
        this.circles.forEach(circle => {
            circle.style.animation = 'bounce 0.6s ease';
        });
        
        setTimeout(() => {
            alert('¡Proceso completado exitosamente! 🎉');
            this.reset();
        }, 600);
    }

    reset() {
        this.currentActive = 1;
        this.update();
    }

    setupCustomization() {
        const colorPicker = document.getElementById('colorPicker');
        const stepsCount = document.getElementById('stepsCount');

        colorPicker?.addEventListener('input', (e) => {
            document.documentElement.style.setProperty('--primary-color', e.target.value);
        });

        stepsCount?.addEventListener('change', (e) => {
            this.changeStepsCount(parseInt(e.target.value));
        });
    }

    changeStepsCount(count) {
        // Implementación para cambiar dinámicamente el número de steps
        console.log('Cambiar a', count, 'pasos');
        // (Aquí iría la lógica para regenerar los steps)
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    new ProgressSteps();
});