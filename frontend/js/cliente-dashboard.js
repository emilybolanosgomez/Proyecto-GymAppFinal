const API = 'http://localhost:3000';

const token = localStorage.getItem('token');

if (!token) {
    window.location.href = './login.html';
}


const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};


/* =====================================================
   VARIABLES
===================================================== */

let dashboardData = null;


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = './login.html';
}


/* =====================================================
   NAVEGACIÓN
===================================================== */

document.querySelectorAll('.menu-item').forEach(button => {

    button.addEventListener('click', () => {

        const section = button.dataset.section;

        mostrarSeccion(section);

    });

});


function mostrarSeccion(nombre) {

    document.querySelectorAll('.section').forEach(section => {

        section.classList.remove('active');

    });


    const seleccionada =
        document.getElementById(`section-${nombre}`);

    if (seleccionada) {

        seleccionada.classList.add('active');

    }


    document.querySelectorAll('.menu-item').forEach(button => {

        button.classList.remove('active');

        if (button.dataset.section === nombre) {

            button.classList.add('active');

        }

    });


    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}


/* =====================================================
   CARGAR DASHBOARD
===================================================== */

async function cargarDashboard() {

    try {

        const response = await fetch(
            `${API}/api/cliente-dashboard`,
            {
                headers
            }
        );


        if (response.status === 401) {

            logout();

            return;

        }


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.error || 'Error cargando dashboard'
            );

        }


        dashboardData = data;


        cargarCliente(data.cliente);

        cargarEstadisticas(data);

        cargarResumenRutina(data.rutinas);

        cargarResumenProgreso(data.progreso);

        cargarActividad(data.historial);

        cargarRutinas(data.rutinas);

        cargarProgreso(data.progreso);

        cargarPagos(data.pagos);

        cargarAsistencias(data.asistencias);

        cargarHistorial(data.historial);

        cargarPerfil(data.cliente);


    } catch (error) {

        console.error(
            'ERROR DASHBOARD:',
            error
        );

        mostrarErrorGlobal(
            'No se pudo cargar la información del dashboard.'
        );

    }

}


/* =====================================================
   CLIENTE
===================================================== */

function cargarCliente(cliente) {

    const persona = cliente.persona;

    if (!persona) {
        return;
    }


    const nombreCompleto =
        `${persona.nombre || ''} ${persona.apellido1 || ''}`
        .trim();


    document.getElementById('nombreUsuario')
        .textContent =
        persona.nombre || 'Cliente';


    document.getElementById('topNombre')
        .textContent =
        nombreCompleto || 'Cliente';


    const iniciales =
        obtenerIniciales(
            persona.nombre,
            persona.apellido1
        );


    document.getElementById('avatarIniciales')
        .textContent = iniciales;


    document.getElementById('perfilAvatar')
        .textContent = iniciales;


    document.getElementById('perfilNombre')
        .textContent =
        nombreCompleto;


    document.getElementById('perfilEmail')
        .textContent =
        persona.email || '--';

}


/* =====================================================
   INICIALES
===================================================== */

function obtenerIniciales(nombre, apellido) {

    const n =
        nombre
            ? nombre.charAt(0).toUpperCase()
            : '';

    const a =
        apellido
            ? apellido.charAt(0).toUpperCase()
            : '';

    return `${n}${a}` || '--';
}


/* =====================================================
   ESTADÍSTICAS
===================================================== */

function cargarEstadisticas(data) {

    document.getElementById('totalRutinas')
        .textContent =
        data.rutinas?.length || 0;


    document.getElementById('totalAsistencias')
        .textContent =
        data.asistencias?.length || 0;


    document.getElementById('totalPagos')
        .textContent =
        data.pagos?.length || 0;


    document.getElementById('totalProgreso')
        .textContent =
        data.progreso?.length || 0;

}


/* =====================================================
   RESUMEN RUTINA
===================================================== */

function cargarResumenRutina(rutinas) {

    const container =
        document.getElementById('resumenRutina');


    if (!rutinas || rutinas.length === 0) {

        container.innerHTML = `
            <div class="empty">
                No tienes rutinas asignadas actualmente.
            </div>
        `;

        return;

    }


    const rutina = rutinas[0];

    const ejercicios =
        rutina.rutina_ejercicio || [];


    const entrenador =
        rutina.entrenador?.persona;


    const entrenadorNombre =
        entrenador
            ? `${entrenador.nombre || ''} ${entrenador.apellido1 || ''}`.trim()
            : 'No asignado';


    container.innerHTML = `

        <div class="routine-card">

            <div class="routine-top">

                <div>

                    <div class="routine-name">
                        ${escapeHTML(rutina.nombre || 'Rutina')}
                    </div>

                    <div class="routine-goal">
                        ${escapeHTML(rutina.objetivo || 'Entrenamiento general')}
                    </div>

                </div>

                <div class="routine-date">

                    ${formatearFecha(rutina.fecha_inicio)}

                </div>

            </div>


            <div class="trainer">
                🧑‍🏫 Entrenador:
                ${escapeHTML(entrenadorNombre)}
            </div>


            <div class="exercise-list">

                ${ejercicios.slice(0, 4).map(ejercicioHTML).join('')}

            </div>

        </div>
    `;

}


/* =====================================================
   RUTINAS COMPLETAS
===================================================== */

function cargarRutinas(rutinas) {

    const container =
        document.getElementById('rutinasContainer');


    if (!rutinas || rutinas.length === 0) {

        container.innerHTML = `
            <div class="panel">
                <div class="empty">
                    No tienes rutinas asignadas.
                </div>
            </div>
        `;

        return;

    }


    container.innerHTML =
        rutinas.map(rutina => {

            const ejercicios =
                rutina.rutina_ejercicio || [];


            const entrenador =
                rutina.entrenador?.persona;


            const entrenadorNombre =
                entrenador
                    ? `${entrenador.nombre || ''} ${entrenador.apellido1 || ''}`.trim()
                    : 'No asignado';


            return `

                <div class="routine-card">

                    <div class="routine-top">

                        <div>

                            <div class="routine-name">
                                ${escapeHTML(rutina.nombre || 'Rutina')}
                            </div>

                            <div class="routine-goal">
                                Objetivo:
                                ${escapeHTML(rutina.objetivo || 'No especificado')}
                            </div>

                        </div>


                        <div class="routine-date">

                            Inicio:
                            ${formatearFecha(rutina.fecha_inicio)}

                            <br>

                            Fin:
                            ${formatearFecha(rutina.fecha_fin)}

                        </div>

                    </div>


                    <div class="trainer">

                        🧑‍🏫 Entrenador:
                        ${escapeHTML(entrenadorNombre)}

                    </div>


                    <div class="exercise-list">

                        ${
                            ejercicios.length > 0

                            ? ejercicios.map(ejercicioHTML).join('')

                            : `
                                <div class="empty">
                                    No hay ejercicios asignados.
                                </div>
                            `
                        }

                    </div>

                </div>
            `;

        }).join('');

}


/* =====================================================
   EJERCICIO HTML
===================================================== */

function ejercicioHTML(item) {

    const ejercicio =
        item.ejercicio || {};


    const series =
        item.series || '--';


    const repeticiones =
        item.repeticiones || '--';


    const peso =
        item.peso_kg
            ? `${item.peso_kg} kg`
            : 'Sin peso';


    return `

        <div class="exercise">

            <div>

                <div class="exercise-name">
                    ${escapeHTML(ejercicio.nombre || 'Ejercicio')}
                </div>

                <div class="exercise-muscle">
                    ${escapeHTML(ejercicio.grupo_muscular || 'General')}
                </div>

            </div>


            <div class="exercise-data">

                ${series} series × ${repeticiones}
                <br>
                ${peso}

            </div>

        </div>

    `;

}


/* =====================================================
   PROGRESO RESUMEN
===================================================== */

function cargarResumenProgreso(progreso) {

    const container =
        document.getElementById('resumenProgreso');


    if (!progreso || progreso.length === 0) {

        container.innerHTML = `
            <div class="empty">
                Todavía no tienes registros de progreso.
            </div>
        `;

        return;

    }


    const ultimo = progreso[0];


    container.innerHTML = `

        <div class="progress-highlight">

            <div>

                <div class="progress-number">

                    ${ultimo.peso ?? '--'}

                </div>

                <div class="progress-label">
                    kilogramos
                </div>

            </div>


            <div>

                <strong>
                    Último registro
                </strong>

                <div class="progress-label">
                    ${formatearFecha(ultimo.fecha)}
                </div>

            </div>

        </div>

    `;

}


/* =====================================================
   PROGRESO COMPLETO
===================================================== */

function cargarProgreso(progreso) {

    const container =
        document.getElementById('progresoContainer');


    if (!progreso || progreso.length === 0) {

        container.innerHTML = `
            <div class="panel">
                <div class="empty">
                    No hay registros de progreso.
                </div>
            </div>
        `;

        return;

    }


    container.innerHTML = progreso.map(registro => {

        return `

            <div class="panel">

                <div class="panel-header">

                    <div>

                        <span class="eyebrow">
                            ${formatearFecha(registro.fecha)}
                        </span>

                        <h3>
                            Registro de progreso
                        </h3>

                    </div>

                </div>


                <div class="progress-grid">

                    ${medidaHTML('Peso', registro.peso, 'kg')}

                    ${medidaHTML('Brazo', registro.medida_brazo, 'cm')}

                    ${medidaHTML('Espalda', registro.medida_espalda, 'cm')}

                    ${medidaHTML('Cintura', registro.medida_cintura, 'cm')}

                    ${medidaHTML('Cadera', registro.medida_cadera, 'cm')}

                    ${medidaHTML('Muslo', registro.medida_muslo, 'cm')}

                    ${medidaHTML('Glúteo', registro.medida_gluteo, 'cm')}

                    ${medidaHTML('Pantorrilla', registro.medida_pantorrilla, 'cm')}

                </div>


                ${
                    registro.observaciones

                    ? `
                        <div class="trainer">
                            📝 ${escapeHTML(registro.observaciones)}
                        </div>
                    `

                    : ''
                }

            </div>

        `;

    }).join('');

}


/* =====================================================
   MEDIDA
===================================================== */

function medidaHTML(nombre, valor, unidad) {

    return `

        <div class="measure">

            <span>
                ${nombre}
            </span>

            <strong>
                ${
                    valor !== null &&
                    valor !== undefined &&
                    valor !== ''

                    ? `${valor} ${unidad}`

                    : '--'
                }
            </strong>

        </div>

    `;

}


/* =====================================================
   PAGOS
===================================================== */

function cargarPagos(pagos) {

    const container =
        document.getElementById('pagosContainer');


    if (!pagos || pagos.length === 0) {

        container.innerHTML = `
            <div class="panel">
                <div class="empty">
                    No tienes pagos registrados.
                </div>
            </div>
        `;

        return;

    }


    container.innerHTML = `

        <div class="panel">

            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Fecha</th>

                            <th>Monto</th>

                            <th>Método</th>

                            <th>Descripción</th>

                            <th>Estado</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${
                            pagos.map(pago => `

                                <tr>

                                    <td>
                                        ${formatearFecha(pago.fecha)}
                                    </td>

                                    <td>
                                        ₡${formatearNumero(pago.monto)}
                                    </td>

                                    <td>
                                        ${escapeHTML(pago.metodo_pago || '--')}
                                    </td>

                                    <td>
                                        ${escapeHTML(pago.descripcion || '--')}
                                    </td>

                                    <td>
                                        ${estadoBadge(pago.estado)}
                                    </td>

                                </tr>

                            `).join('')
                        }

                    </tbody>

                </table>

            </div>

        </div>
    `;

}


/* =====================================================
   ASISTENCIAS
===================================================== */

function cargarAsistencias(asistencias) {

    const container =
        document.getElementById('asistenciasContainer');


    if (!asistencias || asistencias.length === 0) {

        container.innerHTML = `
            <div class="panel">
                <div class="empty">
                    No tienes asistencias registradas.
                </div>
            </div>
        `;

        return;

    }


    container.innerHTML = `

        <div class="panel">

            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Fecha</th>

                            <th>Entrada</th>

                            <th>Salida</th>

                            <th>Estado</th>

                        </tr>

                    </thead>

                    <tbody>

                        ${
                            asistencias.map(a => `

                                <tr>

                                    <td>
                                        ${formatearFecha(a.fecha)}
                                    </td>

                                    <td>
                                        ${a.hora_entrada || '--'}
                                    </td>

                                    <td>
                                        ${a.hora_salida || '--'}
                                    </td>

                                    <td>
                                        <span class="badge success">
                                            Registrada
                                        </span>
                                    </td>

                                </tr>

                            `).join('')
                        }

                    </tbody>

                </table>

            </div>

        </div>
    `;

}


/* =====================================================
   HISTORIAL
===================================================== */

function cargarHistorial(historial) {

    const container =
        document.getElementById('historialContainer');


    if (!historial || historial.length === 0) {

        container.innerHTML = `
            <div class="empty">
                No hay actividad registrada.
            </div>
        `;

        return;

    }


    container.innerHTML =
        historial.map(item => {

            let icon = '📌';


            if (item.tipo === 'pago') {
                icon = '💳';
            }

            if (item.tipo === 'asistencia') {
                icon = '📅';
            }

            if (item.tipo === 'progreso') {
                icon = '📈';
            }


            return `

                <div class="history-item">

                    <div class="history-icon">
                        ${icon}
                    </div>


                    <div class="history-content">

                        <strong>
                            ${escapeHTML(item.titulo)}
                        </strong>

                        <span>
                            ${escapeHTML(item.descripcion)}
                        </span>

                    </div>


                    <div class="history-date">
                        ${formatearFecha(item.fecha)}
                    </div>

                </div>

            `;

        }).join('');

}


/* =====================================================
   ACTIVIDAD RECIENTE
===================================================== */

function cargarActividad(historial) {

    const container =
        document.getElementById('actividadReciente');


    if (!historial || historial.length === 0) {

        container.innerHTML = `
            <div class="empty">
                No hay actividad reciente.
            </div>
        `;

        return;

    }


    const recientes =
        historial.slice(0, 5);


    container.innerHTML =
        recientes.map(item => {

            let icon = '📌';


            if (item.tipo === 'pago') {
                icon = '💳';
            }

            if (item.tipo === 'asistencia') {
                icon = '📅';
            }

            if (item.tipo === 'progreso') {
                icon = '📈';
            }


            return `

                <div class="history-item">

                    <div class="history-icon">
                        ${icon}
                    </div>

                    <div class="history-content">

                        <strong>
                            ${escapeHTML(item.titulo)}
                        </strong>

                        <span>
                            ${escapeHTML(item.descripcion)}
                        </span>

                    </div>

                    <div class="history-date">
                        ${formatearFecha(item.fecha)}
                    </div>

                </div>

            `;

        }).join('');

}


/* =====================================================
   PERFIL
===================================================== */

function cargarPerfil(cliente) {

    const persona =
        cliente.persona;


    if (!persona) {
        return;
    }


    document.getElementById('perfilNombreInput')
        .value =
        persona.nombre || '';


    document.getElementById('perfilApellido1')
        .value =
        persona.apellido1 || '';


    document.getElementById('perfilApellido2')
        .value =
        persona.apellido2 || '';


    document.getElementById('perfilTelefono')
        .value =
        persona.telefono || '';


    document.getElementById('perfilDireccion')
        .value =
        persona.direccion || '';


    document.getElementById('perfilFecha')
        .value =
        persona.fecha_nac
            ? persona.fecha_nac.substring(0, 10)
            : '';

}


/* =====================================================
   ACTUALIZAR PERFIL
===================================================== */

document.getElementById('perfilForm')
    .addEventListener('submit', async event => {

        event.preventDefault();


        const mensaje =
            document.getElementById('perfilMensaje');


        mensaje.textContent = '';


        const datos = {

            nombre:
                document.getElementById('perfilNombreInput').value,

            apellido1:
                document.getElementById('perfilApellido1').value,

            apellido2:
                document.getElementById('perfilApellido2').value,

            telefono:
                document.getElementById('perfilTelefono').value,

            direccion:
                document.getElementById('perfilDireccion').value,

            fecha_nac:
                document.getElementById('perfilFecha').value

        };


        try {

            const response =
                await fetch(
                    `${API}/api/cliente-dashboard/perfil`,
                    {
                        method: 'PUT',
                        headers,
                        body: JSON.stringify(datos)
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    'No se pudieron guardar los cambios'
                );

            }


            mensaje.textContent =
                'Datos actualizados correctamente.';

            mensaje.className =
                'form-message success';


            cargarDashboard();


        } catch (error) {

            mensaje.textContent =
                error.message;

            mensaje.className =
                'form-message error';

        }

    });


/* =====================================================
   CAMBIAR CONTRASEÑA
===================================================== */

document.getElementById('passwordForm')
    .addEventListener('submit', async event => {

        event.preventDefault();


        const mensaje =
            document.getElementById('passwordMensaje');


        mensaje.textContent = '';


        const claveActual =
            document.getElementById('claveActual').value;


        const nuevaClave =
            document.getElementById('nuevaClave').value;


        try {

            const response =
                await fetch(
                    `${API}/api/auth/cambiar-password`,
                    {
                        method: 'PUT',
                        headers,
                        body: JSON.stringify({

                            claveActual,
                            nuevaClave

                        })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    'No se pudo cambiar la contraseña'
                );

            }


            mensaje.textContent =
                'Contraseña actualizada correctamente.';

            mensaje.className =
                'form-message success';


            document.getElementById('passwordForm')
                .reset();


        } catch (error) {

            mensaje.textContent =
                error.message;

            mensaje.className =
                'form-message error';

        }

    });


/* =====================================================
   UTILIDADES
===================================================== */

function formatearFecha(fecha) {

    if (!fecha) {
        return '--';
    }


    const date =
        new Date(`${fecha}T00:00:00`);


    if (isNaN(date.getTime())) {
        return fecha;
    }


    return date.toLocaleDateString(
        'es-CR',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }
    );

}


function formatearNumero(numero) {

    if (
        numero === null ||
        numero === undefined ||
        numero === ''
    ) {
        return '0';
    }


    return Number(numero).toLocaleString(
        'es-CR'
    );

}


function estadoBadge(estado) {

    const valor =
        String(estado || '')
            .toLowerCase();


    if (
        valor.includes('pagado') ||
        valor.includes('complet') ||
        valor.includes('activo')
    ) {

        return `
            <span class="badge success">
                ${escapeHTML(estado)}
            </span>
        `;

    }


    if (
        valor.includes('pendiente') ||
        valor.includes('espera')
    ) {

        return `
            <span class="badge warning">
                ${escapeHTML(estado)}
            </span>
        `;

    }


    if (
        valor.includes('cancel') ||
        valor.includes('rechaz')
    ) {

        return `
            <span class="badge danger">
                ${escapeHTML(estado)}
            </span>
        `;

    }


    return `
        <span class="badge warning">
            ${escapeHTML(estado || 'Registrado')}
        </span>
    `;

}


function escapeHTML(texto) {

    if (texto === null || texto === undefined) {
        return '';
    }


    return String(texto)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

}


function mostrarErrorGlobal(mensaje) {

    const inicio =
        document.getElementById('section-inicio');


    if (inicio) {

        const error =
            document.createElement('div');

        error.className =
            'panel';

        error.innerHTML = `
            <div class="empty">
                ${escapeHTML(mensaje)}
            </div>
        `;

        inicio.prepend(error);

    }

}


/* =====================================================
   INICIAR
===================================================== */

cargarDashboard();