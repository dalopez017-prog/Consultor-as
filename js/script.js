
// Nombre: Diego López
// Asignatura: Desarrollo Web
// Proyecto: CLL Consultorías Legales

document.addEventListener("DOMContentLoaded", () => {

    // 1. INICIALIZAR ICONOS DE LUCIDE

    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 2. MENÚ MÓVIL

    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    const setMenuState = (isOpen) => {

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

        mobileNav.classList.toggle("is-open", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        if (window.lucide) {
            window.lucide.createIcons();
        }

    };

    if (menuToggle && mobileNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            setMenuState(!isOpen);

        });

        // Cerrar menú al seleccionar una sección

        mobileLinks.forEach((link) => {

            link.addEventListener("click", () => {
                setMenuState(false);
            });

        });

        // Cerrar menú con la tecla Escape

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                setMenuState(false);
            }

        });

        // Restablecer menú al cambiar el tamaño

        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {
                setMenuState(false);
            }

        });

    }

    // 3. VALIDACIÓN DEL FORMULARIO

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {

        const fields = {

            name: {
                input: document.getElementById("name"),
                error: document.getElementById("error-name")
            },

            email: {
                input: document.getElementById("email"),
                error: document.getElementById("error-email")
            },

            message: {
                input: document.getElementById("message"),
                error: document.getElementById("error-message")
            }

        };

        // 4. REVISAR LOS DATOS

        const validateForm = () => {

            const errors = {};

            const nameVal = fields.name.input.value.trim();
            const emailVal = fields.email.input.value.trim();
            const messageVal = fields.message.input.value.trim();

            // Validar nombre

            if (!nameVal) {

                errors.name = "Ingresa tu nombre completo.";

            } else if (nameVal.length < 3) {

                errors.name = "Ingresa un nombre válido.";

            } else if (nameVal.length > 100) {

                errors.name = "Máximo 100 caracteres.";

            }

            // Validar correo electrónico

            if (!emailVal) {

                errors.email = "Ingresa tu correo electrónico.";

            } else if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)
            ) {

                errors.email = "Ingresa un correo electrónico válido.";

            }

            // Validar mensaje

            if (messageVal.length < 10) {

                errors.message =
                    "El mensaje debe tener al menos 10 caracteres.";

            } else if (messageVal.length > 1000) {

                errors.message =
                    "El mensaje debe tener máximo 1000 caracteres.";

            }

            return errors;

        };

        // 5. MOSTRAR ERRORES

        const renderErrors = (errors) => {

            Object.keys(fields).forEach((key) => {

                const { input, error } = fields[key];

                if (errors[key]) {

                    error.textContent = errors[key];

                    input.classList.add("is-invalid");

                    input.setAttribute("aria-invalid", "true");

                } else {

                    error.textContent = "";

                    input.classList.remove("is-invalid");

                    input.removeAttribute("aria-invalid");

                }

            });

        };

        // 6. LIMPIAR ERRORES AL ESCRIBIR

        Object.values(fields).forEach(({ input, error }) => {

            input.addEventListener("input", () => {

                formStatus.hidden = true;

                error.textContent = "";

                input.classList.remove("is-invalid");

                input.removeAttribute("aria-invalid");

            });

        });

        // 7. PROCESAR FORMULARIO

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const errors = validateForm();

            renderErrors(errors);

            const isValid = Object.keys(errors).length === 0;

            formStatus.hidden = !isValid;

            if (isValid) {

                formStatus.textContent =
                    "¡Formulario validado correctamente! " +
                    "Esta es una demostración; no se ha enviado tu mensaje.";

                contactForm.reset();

            } else {

                const firstError = Object.keys(errors)[0];

                fields[firstError].input.focus();

            }

        });

    }

    // 8. ACTUALIZAR EL AÑO AUTOMÁTICAMENTE

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

});
