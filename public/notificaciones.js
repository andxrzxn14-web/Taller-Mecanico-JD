/* ==================================================
   CENTRO DE NOTIFICACIONES J&D
   Mantenimientos preventivos pendientes
================================================== */

(function () {

    if (document.getElementById("jdNotifications")) return;

    const STORAGE_KEY = "jd_mantenimientos_leidos";

    let mantenimientosActuales = [];
    let leidas = new Set();

    try {
        leidas = new Set(
            JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
        );
    } catch (error) {
        leidas = new Set();
    }

    /* ===== ESTILOS ===== */

    const estilos = document.createElement("style");

    estilos.textContent = `
        .jd-notification-widget {
            position: fixed;
            top: 105px;
            left: 38px;
            z-index: 12000;
            font-family: Inter, Arial, sans-serif;
        }

        .jd-notification-trigger {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            width: 76px;
            height: 49px;
            border: 1px solid rgba(232,121,10,.55);
            border-radius: 12px;
            background: #211f1a;
            color: #eee9dc;
            cursor: pointer;
            box-shadow: 0 6px 20px rgba(0,0,0,.25);
        }

        .jd-notification-trigger:hover {
            background: #302a20;
        }

        .jd-notification-trigger svg {
            width: 23px;
            height: 23px;
        }

        .jd-notification-count {
            position: absolute;
            top: -7px;
            right: -6px;
            min-width: 19px;
            height: 19px;
            padding: 2px 5px;
            border-radius: 20px;
            background: #dc2626;
            color: white;
            font-size: 11px;
            font-weight: 800;
            text-align: center;
        }

        .jd-notification-count[hidden] {
            display: none;
        }

        .jd-notification-panel {
            position: absolute;
            top: 57px;
            left: 0;
            width: min(460px, calc(100vw - 32px));
            max-height: min(68vh, 590px);
            overflow: hidden;
            border: 1px solid rgba(232,121,10,.5);
            border-radius: 14px;
            background: #171613;
            color: #eee9dc;
            box-shadow: 0 15px 42px rgba(0,0,0,.5);
        }

        .jd-notification-panel[hidden] {
            display: none !important;
        }

        .jd-notification-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 15px;
            border-bottom: 1px solid #39352d;
        }

        .jd-notification-header strong {
            font-size: 16px;
        }

        .jd-notification-header button {
            border: 0;
            background: transparent;
            color: #E8790A;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
        }

        .jd-notification-subtitle {
            padding: 10px 15px;
            color: #aaa494;
            font-size: 11px;
            border-bottom: 1px solid #302d26;
        }

        .jd-notification-list {
            max-height: 440px;
            overflow-y: auto;
            padding: 8px;
        }

        .jd-notification-card {
            padding: 12px;
            margin-bottom: 8px;
            border-left: 3px solid #E8790A;
            border-radius: 9px;
            background: #242119;
        }

        .jd-notification-card.is-overdue {
            border-left-color: #ef4444;
        }

        .jd-notification-card.is-today {
            border-left-color: #f59e0b;
        }

        .jd-notification-card.is-read {
            opacity: .62;
        }

        .jd-notification-card:last-child {
            margin-bottom: 0;
        }

        .jd-notification-card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            margin-bottom: 8px;
        }

        .jd-notification-card-top strong {
            font-size: 13px;
        }

        .jd-notification-tag {
            padding: 4px 8px;
            border-radius: 20px;
            background: rgba(232,121,10,.17);
            color: #ffb35c;
            font-size: 10px;
            font-weight: 800;
            white-space: nowrap;
        }

        .jd-notification-tag.overdue {
            background: rgba(220,38,38,.17);
            color: #ff8585;
        }

        .jd-notification-tag.today {
            background: rgba(217,119,6,.2);
            color: #ffc15c;
        }

        .jd-notification-tag.upcoming {
            background: rgba(59,130,246,.17);
            color: #8bbcff;
        }

        .jd-notification-card p {
            margin: 5px 0;
            color: #c8c1b3;
            font-size: 11px;
            line-height: 1.5;
        }

        .jd-notification-card p strong {
            color: #eee9dc;
        }

        .jd-notification-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
}

.jd-whatsapp-button {
    flex: 1 0 100%;
    padding: 10px 12px !important;
    border: none !important;
    border-radius: 8px !important;
    background: #208b56 !important;
    color: #fff !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    text-align: center;
    cursor: pointer;
}

.jd-whatsapp-button:hover {
    background: #176b41 !important;
}

        .jd-notification-actions a,
        .jd-notification-actions button {
            padding: 7px 9px;
            border: 1px solid #514638;
            border-radius: 7px;
            background: transparent;
            color: #f5a342;
            font-size: 10px;
            font-weight: 700;
            text-decoration: none;
            cursor: pointer;
        }

        .jd-notification-actions button:hover,
        .jd-notification-actions a:hover {
            background: rgba(232,121,10,.13);
        }

        .jd-notification-empty {
            padding: 25px 15px;
            color: #aaa494;
            font-size: 12px;
            line-height: 1.6;
            text-align: center;
        }
        .jd-wa-dialog {
    width: min(540px, calc(100% - 30px));
    max-height: 90vh;
    overflow-y: auto;
    margin: auto;
    padding: 22px;
    border: 1px solid rgba(232,121,10,.5);
    border-radius: 14px;
    background: #171613;
    color: #eee9dc;
    font-family: Inter, Arial, sans-serif;
}

.jd-wa-dialog::backdrop {
    background: rgba(0,0,0,.65);
}

.jd-wa-dialog h2 {
    margin-top: 0;
    font-size: 20px;
}

.jd-wa-dialog textarea {
    box-sizing: border-box;
    width: 100%;
    min-height: 220px;
    padding: 12px;
    border: 1px solid #514638;
    border-radius: 8px;
    background: #242119;
    color: #eee9dc;
    font: 13px/1.6 Inter, Arial, sans-serif;
    resize: vertical;
}

.jd-wa-note {
    padding: 11px;
    margin: 12px 0;
    border-radius: 8px;
    background: rgba(232,121,10,.15);
    color: #ffc15c;
    font-size: 12px;
    line-height: 1.5;
}

.jd-wa-dialog-actions {
    display: flex;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 12px;
}

.jd-wa-dialog-actions button {
    padding: 10px 14px;
    border: 1px solid #514638;
    border-radius: 8px;
    background: #302a20;
    color: #eee9dc;
    cursor: pointer;
    font-weight: 700;
}

.jd-wa-dialog-actions .jd-wa-copy {
    background: #208b56;
    color: white;
    border-color: #208b56;
}
        .jd-notification-footer {
            padding: 11px 15px;
            border-top: 1px solid #39352d;
            color: #938b7c;
            font-size: 10px;
            line-height: 1.5;
        }

        @media (max-width: 600px) {
            .jd-notification-widget {
                top: 14px;
                left: 14px;
            }

            .jd-notification-panel {
                width: min(390px, calc(100vw - 28px));
                max-height: 72vh;
            }
        }
    `;

    document.head.appendChild(estilos);

    /* ===== ESTRUCTURA DEL BUZÓN ===== */

    const widget = document.createElement("div");

    widget.id = "jdNotifications";
    widget.className = "jd-notification-widget";

    widget.innerHTML = `
        <button
            type="button"
            class="jd-notification-trigger"
            id="jdNotificationButton"
            aria-expanded="false"
            aria-controls="jdNotificationPanel"
            aria-label="Abrir notificaciones de mantenimiento"
        >
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/>
                <path d="M10 21h4"/>
            </svg>

            <span class="jd-notification-count"
                  id="jdNotificationCount"
                  hidden>0</span>
        </button>

        <section
            class="jd-notification-panel"
            id="jdNotificationPanel"
            hidden
            aria-label="Notificaciones de mantenimiento"
        >
            <div class="jd-notification-header">
                <strong>Notificaciones</strong>

                <button type="button" id="jdMarkAllRead">
                    Marcar todas como leídas ✓
                </button>
            </div>

            <div class="jd-notification-subtitle"
                 id="jdNotificationSummary">
                Consultando mantenimientos...
            </div>

            <div class="jd-notification-list"
                 id="jdNotificationList"></div>

            <div class="jd-notification-footer">
                Avisos automáticos de mantenimientos preventivos.
                La notificación por WhatsApp se habilitará después
                de la aprobación de Meta.
            </div>
        </section>
    `;

        /* ===== VISTA PREVIA DE WHATSAPP ===== */

    const waDialog = document.createElement("dialog");

    waDialog.id = "jdWhatsAppPreview";
    waDialog.className = "jd-wa-dialog";

    waDialog.innerHTML = `
        <h2>Avisar al cliente mediante WhatsApp</h2>

        <p id="jdWaCustomer"></p>

        <label for="jdWaMessage">
            Mensaje personalizado:
        </label>

        <textarea id="jdWaMessage" readonly></textarea>

        <div class="jd-wa-note">
            Esta es solamente una vista previa.
            El mensaje no se enviará porque Meta todavía
            no está conectado ni habilitado.
        </div>

        <div class="jd-wa-dialog-actions">
            <button type="button" class="jd-wa-copy" id="jdWaCopy">
                Copiar mensaje
            </button>

            <button type="button" id="jdWaClose">
                Cerrar
            </button>
        </div>

        <p id="jdWaStatus" aria-live="polite"></p>
    `;

    widget.appendChild(waDialog);

    document.body.appendChild(widget);

    const boton = document.getElementById("jdNotificationButton");
    const contador = document.getElementById("jdNotificationCount");
    const panel = document.getElementById("jdNotificationPanel");
    const resumen = document.getElementById("jdNotificationSummary");
    const lista = document.getElementById("jdNotificationList");
    const marcarTodas = document.getElementById("jdMarkAllRead");

    /* ===== FECHAS ===== */

    function fechaHoyISO() {
        const hoy = new Date();

        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    function diferenciaDias(fecha) {
        const partes = String(fecha).split("-").map(Number);

        if (partes.length !== 3 || partes.some(Number.isNaN)) {
            return null;
        }

        const fechaObjetivo = Date.UTC(
            partes[0], partes[1] - 1, partes[2]
        );

        const hoy = fechaHoyISO().split("-").map(Number);

        const fechaActual = Date.UTC(
            hoy[0], hoy[1] - 1, hoy[2]
        );

        return Math.round(
            (fechaObjetivo - fechaActual) / 86400000
        );
    }

    function mostrarFecha(fecha) {
        if (!fecha) return "Sin fecha";

        const partes = fecha.split("-");
        if (partes.length !== 3) return fecha;

        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    function crearTexto(etiqueta, texto) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = etiqueta + ": ";
        p.append(strong, document.createTextNode(texto || "No registrado"));

        return p;
    }
    /* ===== GENERAR MENSAJE PERSONALIZADO ===== */

    function obtenerTexto(valor) {
        if (typeof valor === "string" || typeof valor === "number") {
            return String(valor).trim();
        }

        if (valor && typeof valor === "object") {
            const nombreCompleto = [
                valor.nombres,
                valor.apellidos
            ].filter(Boolean).join(" ");

            return String(
                valor.nombreCompleto ||
                valor.nombre ||
                nombreCompleto ||
                ""
            ).trim();
        }

        return "";
    }

    function abrirVistaPreviaWhatsApp(m) {
        const cliente = obtenerTexto(m.cliente) || "cliente";
        const modelo = obtenerTexto(m.marcaModelo) || "tu vehículo";
        const placa = obtenerTexto(m.placa) || "no registrada";
        const tipo = obtenerTexto(m.tipo) || "mantenimiento preventivo";
        const fecha = mostrarFecha(m.fechaProgramada);

        const mensaje =
`Hola, ${cliente}. 👋

Te saludamos de Taller Mecánico J&D.

Te recordamos que el mantenimiento preventivo de tu vehículo ${modelo}, con placa ${placa}, está programado para el día ${fecha}.

Servicio: ${tipo}.

¿Deseas confirmar tu asistencia al taller?

¡Gracias por confiar en nosotros! 🚗🔧`;

        document.getElementById("jdWaCustomer").textContent =
            "Cliente: " + cliente +
            " | Vehículo: " + modelo +
            " | Placa: " + placa;

        document.getElementById("jdWaMessage").value = mensaje;

        document.getElementById("jdWaStatus").textContent = "";

        waDialog.showModal();
    }

    /* ===== BOTONES DE LA VISTA PREVIA ===== */

    document.getElementById("jdWaClose")
        .addEventListener("click", () => {
            waDialog.close();
        });

    waDialog.addEventListener("click", evento => {
        if (evento.target === waDialog) {
            waDialog.close();
        }
    });

    document.getElementById("jdWaCopy")
        .addEventListener("click", async () => {
            const mensaje =
                document.getElementById("jdWaMessage");

            const estado =
                document.getElementById("jdWaStatus");

            try {
                await navigator.clipboard.writeText(mensaje.value);

                estado.textContent =
                    "Mensaje copiado correctamente. No se ha enviado.";
            } catch (error) {
                mensaje.focus();
                mensaje.select();

                estado.textContent =
                    "Selecciona el texto y cópialo manualmente.";
            }
        });
    /* ===== ESTADO DE LECTURA ===== */

    function guardarLeidas() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify([...leidas])
            );
        } catch (error) {
            console.warn("No se pudo guardar el estado de lectura.");
        }
    }

    function claveNotificacion(m) {
        return `${m.id}_${m.fechaProgramada}`;
    }

    /* ===== CONSTRUIR NOTIFICACIONES ===== */

    function prepararNotificaciones(datos) {

        return datos
            .filter(m => {
                const estado = String(m.estado || "")
                    .trim()
                    .toLowerCase();

                if (estado === "realizado") return false;
                if (!m.fechaProgramada) return false;

                const dias = diferenciaDias(m.fechaProgramada);

                return dias !== null && dias <= 7;
            })
            .map(m => ({
                ...m,
                diasRestantes: diferenciaDias(m.fechaProgramada),
                clave: claveNotificacion(m)
            }))
            .sort((a, b) =>
                a.diasRestantes - b.diasRestantes
            );
    }

    function etiquetaFecha(m) {

        if (m.diasRestantes < 0) {
            const dias = Math.abs(m.diasRestantes);

            return {
                texto: dias === 1
                    ? "Vencido hace 1 día"
                    : `Vencido hace ${dias} días`,
                clase: "overdue",
                tarjeta: "is-overdue"
            };
        }

        if (m.diasRestantes === 0) {
            return {
                texto: "Hoy",
                clase: "today",
                tarjeta: "is-today"
            };
        }

        return {
            texto: m.diasRestantes === 1
                ? "Mañana"
                : `En ${m.diasRestantes} días`,
            clase: "upcoming",
            tarjeta: ""
        };
    }

    /* ===== DIBUJAR EL BUZÓN ===== */

    function dibujarNotificaciones() {

        lista.replaceChildren();

        const noLeidas = mantenimientosActuales.filter(
            m => !leidas.has(m.clave)
        );

        contador.textContent =
            noLeidas.length > 99 ? "99+" : String(noLeidas.length);

        contador.hidden = noLeidas.length === 0;

        resumen.textContent =
            `${mantenimientosActuales.length} mantenimiento(s) pendiente(s) o próximo(s)`;

        if (!mantenimientosActuales.length) {

            const vacio = document.createElement("div");
            vacio.className = "jd-notification-empty";

            vacio.textContent =
                "¡Todo al día! No hay mantenimientos pendientes para hoy ni para los próximos 7 días.";

            lista.appendChild(vacio);
            return;
        }

        mantenimientosActuales.forEach(m => {

            const fecha = etiquetaFecha(m);
            const leida = leidas.has(m.clave);

            const tarjeta = document.createElement("article");

            tarjeta.className =
                "jd-notification-card " +
                fecha.tarjeta +
                (leida ? " is-read" : "");

            const cabecera = document.createElement("div");
            cabecera.className = "jd-notification-card-top";

            const titulo = document.createElement("strong");
            titulo.textContent =
                m.tipo || "Mantenimiento preventivo";

            const etiqueta = document.createElement("span");
            etiqueta.className =
                "jd-notification-tag " + fecha.clase;
            etiqueta.textContent = fecha.texto;

            cabecera.append(titulo, etiqueta);

            tarjeta.appendChild(cabecera);

            tarjeta.appendChild(
                crearTexto("Cliente", m.cliente)
            );

            tarjeta.appendChild(
                crearTexto(
                    "Vehículo",
                    [m.marcaModelo, m.placa].filter(Boolean).join(" · ")
                )
            );

            tarjeta.appendChild(
                crearTexto("Fecha programada", mostrarFecha(m.fechaProgramada))
            );

            if (m.kmProximo != null) {
                tarjeta.appendChild(
                    crearTexto(
                        "Próximo kilometraje",
                        Number(m.kmProximo).toLocaleString("es-PE") + " km"
                    )
                );
            }

            const acciones = document.createElement("div");
            acciones.className = "jd-notification-actions";
            
                        const botonWhatsApp = document.createElement("button");

            botonWhatsApp.type = "button";
            botonWhatsApp.className = "jd-whatsapp-button";
            botonWhatsApp.textContent =
                "Avisar al cliente mediante WhatsApp";

            botonWhatsApp.addEventListener("click", evento => {
                evento.stopPropagation();
                abrirVistaPreviaWhatsApp(m);
            });
            const enlace = document.createElement("a");
            enlace.href = "/Mantenimiento.html";
            enlace.textContent = "Ver mantenimientos";

            const botonLectura = document.createElement("button");
            botonLectura.type = "button";
            botonLectura.textContent =
                leida ? "Leída ✓" : "Marcar como leída";

            botonLectura.disabled = leida;

            botonLectura.addEventListener("click", () => {
                leidas.add(m.clave);
                guardarLeidas();
                dibujarNotificaciones();
            });

            acciones.append(
    botonWhatsApp,
    enlace,
    botonLectura
);
            tarjeta.appendChild(acciones);

            lista.appendChild(tarjeta);
        });
    }

    /* ===== CONSULTAR NEON MEDIANTE LA API EXISTENTE ===== */

    async function cargarNotificaciones() {

        resumen.textContent = "Actualizando mantenimientos...";
        lista.replaceChildren();

        try {

            const respuesta = await fetch("/api/mantenimientos", {
                credentials: "same-origin",
                cache: "no-store"
            });

            if (respuesta.status === 401) {
                throw new Error(
                    "Tu sesión terminó. Inicia sesión nuevamente."
                );
            }

            if (!respuesta.ok) {
                throw new Error(
                    "No se pudieron consultar los mantenimientos."
                );
            }

            const datos = await respuesta.json();

            if (!Array.isArray(datos)) {
                throw new Error("La respuesta de mantenimientos no es válida.");
            }

            mantenimientosActuales =
                prepararNotificaciones(datos);

            dibujarNotificaciones();

        } catch (error) {

            resumen.textContent = "No se pudieron cargar los avisos.";

            const mensaje = document.createElement("div");
            mensaje.className = "jd-notification-empty";
            mensaje.textContent = error.message;

            lista.replaceChildren(mensaje);

            console.error("Error en notificaciones J&D:", error);
        }
    }

    /* ===== ABRIR Y CERRAR ===== */

    boton.addEventListener("click", () => {

        const abrir = panel.hidden;

        panel.hidden = !abrir;

        boton.setAttribute(
            "aria-expanded",
            String(abrir)
        );

        if (abrir) {
            cargarNotificaciones();
        }
    });

    document.addEventListener("click", evento => {

        if (!evento.target.closest("#jdNotifications")) {
            panel.hidden = true;
            boton.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape" && !panel.hidden) {
            panel.hidden = true;
            boton.setAttribute("aria-expanded", "false");
            boton.focus();
        }
    });

    /* ===== MARCAR TODAS COMO LEÍDAS ===== */

    marcarTodas.addEventListener("click", () => {

        mantenimientosActuales.forEach(m => {
            leidas.add(m.clave);
        });

        guardarLeidas();
        dibujarNotificaciones();
    });

    /* ===== ACTUALIZACIÓN AUTOMÁTICA ===== */

    cargarNotificaciones();

    // Actualizar cada 5 minutos mientras la página esté abierta.
    setInterval(() => {
        if (!document.hidden) {
            cargarNotificaciones();
        }
    }, 5 * 60 * 1000);

    // Actualizar al regresar a la pestaña.
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            cargarNotificaciones();
        }
    });

})();