(function() {
    'use strict';

    const THEME_KEY = 'site-theme-preference';
    const DARK_MODE_CLASS = 'dark-mode';

    // Aplicar tema guardado al cargar
    function applyStoredTheme() {
        const savedTheme = localStorage.getItem(THEME_KEY);
        if (savedTheme === 'dark') {
            document.body.classList.add(DARK_MODE_CLASS);
            updateThemeButton();
        } else {
            document.body.classList.remove(DARK_MODE_CLASS);
            updateThemeButton();
        }
    }

    // Actualizar texto del botón
    function updateThemeButton() {
        const buttons = document.querySelectorAll('#theme-toggle');
        const isDark = document.body.classList.contains(DARK_MODE_CLASS);
        buttons.forEach(btn => {
            btn.textContent = isDark ? '☀️' : '🌙';
        });
    }

    // Toggle tema oscuro/claro
    function toggleTheme() {
        document.body.classList.toggle(DARK_MODE_CLASS);
        const isDark = document.body.classList.contains(DARK_MODE_CLASS);
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        updateThemeButton();
    }

    // Validar formulario de contacto
    function validateContactForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const fields = {
            nombre: { value: '', error: 'error-nombre', required: true },
            apellido: { value: '', error: 'error-apellido', required: true },
            edad: { value: '', error: 'error-edad', required: true, type: 'number' },
            email: { value: '', error: 'error-email', required: true, type: 'email' },
            comentario: { value: '', error: 'error-comentario', required: true }
        };

        let isValid = true;

        // Limpiar errores previos
        Object.keys(fields).forEach(key => {
            const errorEl = document.getElementById(fields[key].error);
            if (errorEl) errorEl.textContent = '';
        });

        // Validar nombre
        fields.nombre.value = document.getElementById('nombre').value.trim();
        if (!fields.nombre.value) {
            showError(fields.nombre.error, 'El nombre es requerido.');
            isValid = false;
        }

        // Validar apellido
        fields.apellido.value = document.getElementById('apellido').value.trim();
        if (!fields.apellido.value) {
            showError(fields.apellido.error, 'El apellido es requerido.');
            isValid = false;
        }

        // Validar edad
        fields.edad.value = document.getElementById('edad').value.trim();
        if (!fields.edad.value) {
            showError(fields.edad.error, 'La edad es requerida.');
            isValid = false;
        } else if (isNaN(fields.edad.value) || fields.edad.value < 1 || fields.edad.value > 120) {
            showError(fields.edad.error, 'Ingresa una edad válida (1-120).');
            isValid = false;
        }

        // Validar email
        fields.email.value = document.getElementById('email').value.trim();
        if (!fields.email.value) {
            showError(fields.email.error, 'El email es requerido.');
            isValid = false;
        } else if (!isValidEmail(fields.email.value)) {
            showError(fields.email.error, 'Ingresa un email válido.');
            isValid = false;
        }

        // Validar comentario
        fields.comentario.value = document.getElementById('comentario').value.trim();
        if (!fields.comentario.value) {
            showError(fields.comentario.error, 'El comentario es requerido.');
            isValid = false;
        } else if (fields.comentario.value.length < 10) {
            showError(fields.comentario.error, 'El comentario debe tener al menos 10 caracteres.');
            isValid = false;
        }

        // Si es válido, mostrar alerta y resetear
        if (isValid) {
            alert('¡Mensaje enviado exitosamente!');
            form.reset();
        }
    }

    // Mostrar error
    function showError(elementId, message) {
        const errorEl = document.getElementById(elementId);
        if (errorEl) {
            errorEl.textContent = message;
        }
    }

    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Event Listeners
    document.addEventListener('DOMContentLoaded', function() {
        // Aplicar tema guardado
        applyStoredTheme();

        // Agregar listeners a todos los botones de tema
        const themeButtons = document.querySelectorAll('#theme-toggle');
        themeButtons.forEach(btn => {
            btn.addEventListener('click', toggleTheme);
        });

        // Agregar listener al formulario si existe
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', validateContactForm);
        }
    });
})();