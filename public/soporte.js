
(function () {
    // Evitar que el componente se duplique.
    if (document.getElementById("jdSupportWidget")) return;

    const estilos = document.createElement("style");
    estilos.id = "jdSupportStyles";

    estilos.textContent = `
        .jd-support-widget {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 15000;
            font-family: Inter, Arial, sans-serif;
        }

        .jd-support-widget *,
        .jd-support-widget *::before,
        .jd-support-widget *::after {
            box-sizing: border-box;
        }

        .jd-support-button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-width: 132px;
            padding: 14px 19px;
            border: none;
            border-radius: 40px;
            background: #E8790A;
            color: white;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(0,0,0,.28);
            transition: transform .2s, background .2s;
        }

        .jd-support-button:hover {
            background: #f28b1d;
            transform: translateY(-3px);
        }

        .jd-support-button svg {
            width: 22px;
            height: 22px;
        }

        .jd-support-plus {
            font-size: 20px;
            line-height: 15px;
        }

        .jd-support-menu {
            position: absolute;
            right: 0;
            bottom: 68px;
            width: min(340px, calc(100vw - 32px));
            padding: 15px;
            border: 1px solid #464136;
            border-radius: 16px;
            background: #211f1a;
            color: #f5f1e8;
            box-shadow: 0 15px 45px rgba(0,0,0,.4);
            animation: jdSupportShow .2s ease;
        }

        .jd-support-menu[hidden],
        .jd-support-email-panel[hidden] {
            display: none !important;
        }

        @keyframes jdSupportShow {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .jd-support-header {
            display: flex;
            flex-direction: column;
            gap: 5px;
            padding: 4px 4px 15px;
            border-bottom: 1px solid #494338;
            margin-bottom: 10px;
        }

        .jd-support-header strong {
            font-size: 17px;
            color: #fff;
        }

        .jd-support-header span {
            font-size: 12px;
            color: #aaa494;
        }

        .jd-support-option {
            display: flex;
            align-items: center;
            gap: 11px;
            width: 100%;
            padding: 12px 9px;
            border: none;
            border-radius: 10px;
            background: transparent;
            color: #eee9dc;
            text-decoration: none;
            text-align: left;
            cursor: pointer;
            font-family: inherit;
        }

        .jd-support-option:hover {
            background: rgba(232,121,10,.14);
        }

        .jd-support-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 38px;
            height: 38px;
            flex-shrink: 0;
            border-radius: 10px;
            background: rgba(232,121,10,.16);
            font-size: 19px;
        }

        .jd-support-text {
            display: flex;
            flex: 1;
            flex-direction: column;
            gap: 4px;
        }

        .jd-support-text strong {
            font-size: 13px;
        }

        .jd-support-text small {
            font-size: 11px;
            color: #aaa494;
        }

        .jd-support-arrow {
            color: #E8790A;
            font-size: 17px;
        }

        .jd-support-email-panel {
            padding: 12px;
            margin-top: 8px;
            border-radius: 10px;
            background: #fff3e7;
            color: #25231f;
        }

        .jd-support-email-panel p {
            margin: 0 0 9px;
            font-size: 12px;
        }

        .jd-support-email-address {
            margin-bottom: 12px;
            font-size: 12px;
            overflow-wrap: anywhere;
        }

        .jd-support-copy {
            width: 100%;
            padding: 10px;
            border: none;
            border-radius: 7px;
            background: #E8790A;
            color: white;
            font-weight: 700;
            cursor: pointer;
        }

        .jd-support-message {
            margin: 8px 0 0 !important;
            color: #287443;
            font-size: 12px !important;
        }

        @media (max-width: 480px) {
            .jd-support-widget {
                right: 15px;
                bottom: 16px;
            }

            .jd-support-menu {
                width: min(330px, calc(100vw - 28px));
            }
        }
    `;

    document.head.appendChild(estilos);

    document.body.insertAdjacentHTML("beforeend", `
        <div class="jd-support-widget" id="jdSupportWidget">

            <div class="jd-support-menu" id="jdSupportMenu" hidden>

                <div class="jd-support-header">
                    <strong>Asistencia J&D</strong>
                    <span>¿Cómo podemos ayudarte?</span>
                </div>

                <a
                    href="https://utp-team-odw5ueh7.atlassian.net/servicedesk/customer/portal/1"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="jd-support-option"
                >
                    <span class="jd-support-icon">🎧</span>
                    <span class="jd-support-text">
                        <strong>Soporte técnico</strong>
                        <small>Registrar una solicitud en Jira</small>
                    </span>
                    <span class="jd-support-arrow">↗</span>
                </a>

                <button
                    type="button"
                    class="jd-support-option"
                    id="jdOpenEmailSupport"
                    aria-expanded="false"
                >
                    <span class="jd-support-icon">✉</span>
                    <span class="jd-support-text">
                        <strong>Correo de asistencia</strong>
                        <small>Copiar dirección de contacto</small>
                    </span>
                    <span class="jd-support-arrow">↗</span>
                </button>

                <div
                    class="jd-support-email-panel"
                    id="jdEmailSupportPanel"
                    hidden
                >
                    <p>Correo de contacto:</p>

                    <div
                        class="jd-support-email-address"
                        id="jdSupportEmail"
                    >
                        support@utp-team-odw5ueh7.atlassian.net
                    </div>

                    <button
                        type="button"
                        class="jd-support-copy"
                        id="jdCopySupportEmail"
                    >
                        Copiar correo
                    </button>

                    <p
                        class="jd-support-message"
                        id="jdCopyEmailMessage"
                        role="status"
                    ></p>
                </div>

            </div>

            <button
                type="button"
                class="jd-support-button"
                id="jdSupportButton"
                aria-expanded="false"
                aria-controls="jdSupportMenu"
                aria-label="Abrir menú de asistencia"
            >
                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M4 13v-2a8 8 0 0 1 16 0v2"/>
                    <path d="M4 13H3v4h4v-5H4"/>
                    <path d="M20 13h1v4h-4v-5h3"/>
                    <path d="M17 19c-1 1-2.5 1.5-5 1.5"/>
                </svg>

                <span>Soporte</span>
                <span class="jd-support-plus" id="jdSupportPlus">+</span>
            </button>

        </div>
    `);

    const widget = document.getElementById("jdSupportWidget");
    const button = document.getElementById("jdSupportButton");
    const menu = document.getElementById("jdSupportMenu");
    const plus = document.getElementById("jdSupportPlus");

    const emailButton = document.getElementById("jdOpenEmailSupport");
    const emailPanel = document.getElementById("jdEmailSupportPanel");
    const copyButton = document.getElementById("jdCopySupportEmail");
    const copyMessage = document.getElementById("jdCopyEmailMessage");

    function cerrarMenu() {
        menu.hidden = true;
        button.setAttribute("aria-expanded", "false");
        plus.textContent = "+";
    }

    button.addEventListener("click", () => {
        const abrir = menu.hidden;

        menu.hidden = !abrir;
        button.setAttribute("aria-expanded", String(abrir));
        plus.textContent = abrir ? "×" : "+";
    });

    document.addEventListener("click", evento => {
        if (!evento.target.closest("#jdSupportWidget")) {
            cerrarMenu();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && !menu.hidden) {
            cerrarMenu();
            button.focus();
        }
    });

    emailButton.addEventListener("click", () => {
        emailPanel.hidden = !emailPanel.hidden;
        emailButton.setAttribute(
            "aria-expanded",
            String(!emailPanel.hidden)
        );
    });

    copyButton.addEventListener("click", async () => {
        const email = document.getElementById("jdSupportEmail")
            .textContent.trim();

        try {
            await navigator.clipboard.writeText(email);
            copyMessage.textContent = "¡Correo copiado correctamente!";
        } catch (error) {
            copyMessage.textContent =
                "No se pudo copiar automáticamente. Selecciona el correo y cópialo manualmente.";
        }
    });

})();
