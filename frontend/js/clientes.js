const token = localStorage.getItem('token');

if (!token) {
    window.location.href = './login.html';
}

const API_URL = 'http://localhost:3000/api';

const clientsTable = document.getElementById('clientsTable');
const clientForm = document.getElementById('clientForm');

const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');

const pagination = document.getElementById('pagination');
const paginationInfo = document.getElementById('paginationInfo');

const toastContainer = document.getElementById('toastContainer');

// Modal editar
const editModal = document.getElementById('editModal');
const editClientForm = document.getElementById('editClientForm');
const editModalSubtitle = document.getElementById('editModalSubtitle');

// Modal confirmar eliminación
const confirmModal = document.getElementById('confirmModal');
let clienteAEliminar = null;

// ============================================
// VARIABLES
// ============================================

let allClients = [];
let filteredClients = [];
let currentPage = 1;
const clientsPerPage = 5;
let searchDebounceTimer = null;

// ============================================
// TRADUCCIÓN CON RESPALDO
// (por si i18n.js no cargó todavía)
// ============================================

const tr = (key, fallback) => {

    if (typeof window.t === 'function') {

        const value = window.t(key);

        if (value && value !== key) {
            return value;
        }

    }

    return fallback !== undefined ? fallback : key;

};

// ============================================
// TOASTS (reemplazan a alert())
// ============================================

const showToast = (message, type = 'success', duration = 4000) => {

    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icon =
        type === 'success' ? '✅' :
        type === 'error' ? '⚠️' : 'ℹ️';

    toast.innerHTML = `
        <span>${icon}</span>
        <span>${escapeHtml(message)}</span>
        <button type="button" class="toast-close">✕</button>
    `;

    toastContainer.appendChild(toast);

    const remove = () => {
        toast.remove();
    };

    toast.querySelector('.toast-close').addEventListener('click', remove);

    setTimeout(remove, duration);

};

// ============================================
// LOGOUT
// ============================================

const logout = () => {

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('usuario');

    window.location.href = './login.html';

};

window.logout = logout;

const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
}

// ============================================
// UTILIDAD FETCH CON MANEJO DE ERRORES COMÚN
// ============================================

const apiFetch = async (path, options = {}) => {

    const response = await fetch(`${API_URL}${path}`, {

        ...options,

        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            Authorization: `Bearer ${token}`,
            ...(options.headers || {})
        }

    });

    if (response.status === 401) {
        logout();
        throw new Error('No autorizado');
    }

    let data = null;

    try {
        data = await response.json();
    } catch (e) {
        data = null;
    }

    if (!response.ok) {

        const error = new Error(
            (data && data.error) || tr('clients.genericError', 'Ocurrió un error. Intenta de nuevo.')
        );

        error.data = data;
        throw error;

    }

    return data;

};

// ============================================
// OBTENER CLIENTES
// ============================================

const mostrarEstadoCarga = () => {

    clientsTable.innerHTML = `
        <tr class="table-loading-row">
            <td colspan="7">
                <span class="spinner spinner-dark"></span>
                <span>${escapeHtml(tr('clients.loading', 'Cargando clientes...'))}</span>
            </td>
        </tr>
    `;

};

const getClients = async () => {

    mostrarEstadoCarga();

    try {

        const data = await apiFetch('/clientes');

        allClients = Array.isArray(data) ? data : [];

        currentPage = 1;

        aplicarFiltros();

    } catch (error) {

        if (error.message !== 'No autorizado') {

            console.error('ERROR OBTENIENDO CLIENTES:', error);

            clientsTable.innerHTML = `
                <tr>
                    <td colspan="7" class="no-results">
                        ${escapeHtml(tr('clients.loadError', 'No se pudieron cargar los clientes.'))}
                    </td>
                </tr>
            `;

            showToast(error.message, 'error');

        }

    }

};

// ============================================
// HELPERS DE DATOS
// ============================================

const obtenerNombreCompleto = (client) => {

    const persona = client.persona || {};

    return [
        persona.nombre,
        persona.apellido1,
        persona.apellido2
    ]
        .filter(Boolean)
        .join(' ');

};

const obtenerEstado = (client) => {

    const estado = String(
        client.estado_cliente ||
        client.estado ||
        'activo'
    ).toLowerCase();

    if (estado === 'activo' || estado === 'activa') {
        return 'activo';
    }

    if (estado === 'inactivo' || estado === 'inactiva') {
        return 'inactivo';
    }

    return 'activo';

};

// Devuelve { clase, texto } para el badge de membresía
// a partir de lo que calcula el backend (alertaMembresia)
const obtenerBadgeMembresia = (client) => {

    const alerta = client.alertaMembresia || { estado: 'sin_membresia', diasRestantes: null };

    switch (alerta.estado) {

        case 'vencida':
            return {
                clase: 'membership-expired',
                texto: `⚠️ ${tr('clients.membershipExpired', 'Vencida')}`
            };

        case 'por_vencer':
            return {
                clase: 'membership-warning',
                texto: `⏰ ${tr('clients.membershipWarning', 'Vence pronto')} (${alerta.diasRestantes}d)`
            };

        case 'al_dia':
            return {
                clase: 'membership-ok',
                texto: `✔️ ${tr('clients.membershipOk', 'Al día')}`
            };

        default:
            return {
                clase: 'membership-none',
                texto: tr('clients.membershipNone', 'Sin membresía')
            };

    }

};

// ============================================
// APLICAR BÚSQUEDA Y FILTROS
// ============================================

const aplicarFiltros = () => {

    const texto = (searchInput?.value || '').trim().toLowerCase();
    const estadoSeleccionado = statusFilter?.value || 'todos';

    filteredClients = allClients.filter(client => {

        const persona = client.persona || {};

        const nombre = obtenerNombreCompleto(client).toLowerCase();
        const email = String(persona.email || '').toLowerCase();
        const cedula = String(persona.cedula || '').toLowerCase();
        const telefono = String(persona.telefono || '').toLowerCase();

        const coincideBusqueda =
            !texto ||
            nombre.includes(texto) ||
            email.includes(texto) ||
            cedula.includes(texto) ||
            telefono.includes(texto);

        const estado = obtenerEstado(client);

        const coincideEstado =
            estadoSeleccionado === 'todos' ||
            estado === estadoSeleccionado;

        return coincideBusqueda && coincideEstado;

    });

    currentPage = 1;

    renderClients();

};

// ============================================
// MOSTRAR CLIENTES
// ============================================

const renderClients = () => {

    const totalClients = filteredClients.length;
    const totalPages = Math.ceil(totalClients / clientsPerPage);

    if (totalPages > 0 && currentPage > totalPages) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * clientsPerPage;
    const end = start + clientsPerPage;

    const pageClients = filteredClients.slice(start, end);

    clientsTable.innerHTML = '';

    if (pageClients.length === 0) {

        clientsTable.innerHTML = `
            <tr>
                <td colspan="7" class="no-results">
                    ${escapeHtml(tr('clients.noResults', '🔍 No se encontraron clientes.'))}
                </td>
            </tr>
        `;

        renderPagination();
        return;

    }

    pageClients.forEach(client => {

        const persona = client.persona || {};
        const nombre = obtenerNombreCompleto(client);
        const estado = obtenerEstado(client);

        const estadoTexto =
            estado === 'activo'
                ? tr('clients.statusActive', 'Activo')
                : tr('clients.statusInactive', 'Inactivo');

        const estadoClass =
            estado === 'activo' ? 'status-active' : 'status-inactive';

        const badge = obtenerBadgeMembresia(client);

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td><strong>${escapeHtml(nombre || '-')}</strong></td>
            <td>${escapeHtml(persona.cedula || '-')}</td>
            <td>${escapeHtml(persona.email || '-')}</td>
            <td>${escapeHtml(persona.telefono || '-')}</td>
            <td>
                <span class="membership-badge ${badge.clase}">
                    ${escapeHtml(badge.texto)}
                </span>
            </td>
            <td>
                <span class="status-badge ${estadoClass}">
                    ${escapeHtml(estadoTexto)}
                </span>
            </td>
            <td>
                <button type="button" class="btn-icon-small btn-edit-client" data-id="${client.id_cliente}">
                    ${escapeHtml(tr('clients.edit', 'Editar'))}
                </button>
                <button type="button" class="btn-danger btn-delete-client" data-id="${client.id_cliente}">
                    ${escapeHtml(tr('clients.delete', 'Eliminar'))}
                </button>
            </td>
        `;

        clientsTable.appendChild(fila);

    });

    // Delegar eventos de los botones recién creados
    clientsTable.querySelectorAll('.btn-edit-client').forEach(btn => {
        btn.addEventListener('click', () => abrirModalEdicion(btn.dataset.id));
    });

    clientsTable.querySelectorAll('.btn-delete-client').forEach(btn => {
        btn.addEventListener('click', () => abrirModalConfirmacion(btn.dataset.id));
    });

    renderPagination();

};

// ============================================
// PAGINACIÓN
// ============================================

const renderPagination = () => {

    const total = filteredClients.length;
    const totalPages = Math.ceil(total / clientsPerPage);

    pagination.innerHTML = '';

    if (total === 0) {
        paginationInfo.textContent = `${tr('clients.showing', 'Mostrando')} 0 ${tr('clients.clients', 'clientes')}`;
        return;
    }

    const start = ((currentPage - 1) * clientsPerPage) + 1;
    const end = Math.min(currentPage * clientsPerPage, total);

    paginationInfo.textContent =
        `${tr('clients.showing', 'Mostrando')} ${start}-${end} ${tr('clients.of', 'de')} ${total} ${tr('clients.clients', 'clientes')}`;

    const previousButton = document.createElement('button');
    previousButton.type = 'button';
    previousButton.textContent = '←';
    previousButton.title = 'Anterior';
    previousButton.disabled = currentPage === 1;

    previousButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderClients();
        }
    });

    pagination.appendChild(previousButton);

    for (let page = 1; page <= totalPages; page++) {

        const pageButton = document.createElement('button');
        pageButton.type = 'button';
        pageButton.textContent = page;

        if (page === currentPage) {
            pageButton.classList.add('active');
        }

        pageButton.addEventListener('click', () => {
            currentPage = page;
            renderClients();
        });

        pagination.appendChild(pageButton);

    }

    const nextButton = document.createElement('button');
    nextButton.type = 'button';
    nextButton.textContent = '→';
    nextButton.title = 'Siguiente';
    nextButton.disabled = currentPage === totalPages;

    nextButton.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderClients();
        }
    });

    pagination.appendChild(nextButton);

};

// ============================================
// BUSCADOR (con debounce) Y FILTRO
// ============================================

if (searchInput) {

    searchInput.addEventListener('input', () => {

        clearTimeout(searchDebounceTimer);

        searchDebounceTimer = setTimeout(aplicarFiltros, 250);

    });

}

if (statusFilter) {
    statusFilter.addEventListener('change', aplicarFiltros);
}

// ============================================
// VALIDACIONES DE FORMULARIO
// ============================================

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CEDULA_REGEX = /^\d{9,12}$/;
const PHONE_REGEX = /^\d{8,15}$/;

const mostrarErrorCampo = (inputId, mensaje) => {

    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(`err-${inputId}`);

    if (input) input.classList.add('input-error');

    if (errorEl) {
        errorEl.textContent = mensaje;
        errorEl.classList.add('show');
    }

};

const limpiarErrorCampo = (inputId) => {

    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(`err-${inputId}`);

    if (input) input.classList.remove('input-error');

    if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('show');
    }

};

const limpiarErroresFormulario = (ids) => {
    ids.forEach(limpiarErrorCampo);
};

// Valida el formulario de creación. Devuelve true si es válido.
const validarFormularioCreacion = () => {

    const campos = ['nombre', 'apellido1', 'email', 'telefono', 'cedula', 'clave'];
    limpiarErroresFormulario(campos);

    let esValido = true;

    const nombre = document.getElementById('nombre').value.trim();
    const apellido1 = document.getElementById('apellido1').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const cedula = document.getElementById('cedula').value.trim();
    const clave = document.getElementById('clave').value;

    if (!nombre) {
        mostrarErrorCampo('nombre', tr('validation.required', 'Este campo es obligatorio.'));
        esValido = false;
    }

    if (!apellido1) {
        mostrarErrorCampo('apellido1', tr('validation.required', 'Este campo es obligatorio.'));
        esValido = false;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
        mostrarErrorCampo('email', tr('validation.email', 'Ingresa un correo válido.'));
        esValido = false;
    }

    if (!cedula || !CEDULA_REGEX.test(cedula)) {
        mostrarErrorCampo('cedula', tr('validation.cedula', 'La cédula debe tener entre 9 y 12 dígitos.'));
        esValido = false;
    }

    if (telefono && !PHONE_REGEX.test(telefono)) {
        mostrarErrorCampo('telefono', tr('validation.phone', 'El teléfono debe tener al menos 8 dígitos.'));
        esValido = false;
    }

    if (!clave || clave.length < 8) {
        mostrarErrorCampo('clave', tr('validation.passwordLength', 'La contraseña debe tener al menos 8 caracteres.'));
        esValido = false;
    }

    return esValido;

};

const validarFormularioEdicion = () => {

    const campos = ['edit_nombre', 'edit_apellido1', 'edit_email', 'edit_telefono'];
    limpiarErroresFormulario(campos);

    let esValido = true;

    const nombre = document.getElementById('edit_nombre').value.trim();
    const apellido1 = document.getElementById('edit_apellido1').value.trim();
    const email = document.getElementById('edit_email').value.trim();
    const telefono = document.getElementById('edit_telefono').value.trim();

    if (!nombre) {
        mostrarErrorCampo('edit_nombre', tr('validation.required', 'Este campo es obligatorio.'));
        esValido = false;
    }

    if (!apellido1) {
        mostrarErrorCampo('edit_apellido1', tr('validation.required', 'Este campo es obligatorio.'));
        esValido = false;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
        mostrarErrorCampo('edit_email', tr('validation.email', 'Ingresa un correo válido.'));
        esValido = false;
    }

    if (telefono && !PHONE_REGEX.test(telefono)) {
        mostrarErrorCampo('edit_telefono', tr('validation.phone', 'El teléfono debe tener al menos 8 dígitos.'));
        esValido = false;
    }

    return esValido;

};

// ============================================
// CREAR CLIENTE
// ============================================

const submitClientBtn = document.getElementById('submitClientBtn');

clientForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    if (!validarFormularioCreacion()) {
        return;
    }

    const textoOriginal = submitClientBtn.innerHTML;

    submitClientBtn.disabled = true;
    submitClientBtn.innerHTML =
        `<span class="spinner"></span>${escapeHtml(tr('clients.saving', 'Guardando...'))}`;

    try {

        await apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify({
                nombre: document.getElementById('nombre').value.trim(),
                apellido1: document.getElementById('apellido1').value.trim(),
                apellido2: document.getElementById('apellido2').value.trim(),
                cedula: document.getElementById('cedula').value.trim(),
                telefono: document.getElementById('telefono').value.trim(),
                email: document.getElementById('email').value.trim(),
                direccion: '',
                fecha_nac: '2000-01-01',
                clave: document.getElementById('clave').value,
                rol: 'cliente'
            })
        });

        showToast(tr('clients.createSuccess', 'Cliente agregado correctamente'), 'success');

        clientForm.reset();
        limpiarErroresFormulario(['nombre', 'apellido1', 'email', 'telefono', 'cedula', 'clave']);

        await getClients();

    } catch (error) {

        console.error('ERROR CREANDO CLIENTE:', error);
        showToast(error.message, 'error');

    } finally {

        submitClientBtn.disabled = false;
        submitClientBtn.innerHTML = textoOriginal;

    }

});

// ============================================
// EDITAR CLIENTE
// ============================================

const abrirModalEdicion = (idCliente) => {

    const cliente = allClients.find(c => String(c.id_cliente) === String(idCliente));

    if (!cliente) {
        showToast(tr('clients.genericError', 'Ocurrió un error. Intenta de nuevo.'), 'error');
        return;
    }

    const persona = cliente.persona || {};

    document.getElementById('edit_id_cliente').value = cliente.id_cliente;
    document.getElementById('edit_nombre').value = persona.nombre || '';
    document.getElementById('edit_apellido1').value = persona.apellido1 || '';
    document.getElementById('edit_apellido2').value = persona.apellido2 || '';
    document.getElementById('edit_telefono').value = persona.telefono || '';
    document.getElementById('edit_email').value = persona.email || '';
    document.getElementById('edit_direccion').value = persona.direccion || '';
    document.getElementById('edit_peso').value = cliente.peso ?? '';
    document.getElementById('edit_altura').value = cliente.altura ?? '';
    document.getElementById('edit_objetivo').value = cliente.objetivo || '';
    document.getElementById('edit_estado').value = obtenerEstado(cliente);

    editModalSubtitle.textContent = obtenerNombreCompleto(cliente);

    limpiarErroresFormulario(['edit_nombre', 'edit_apellido1', 'edit_email', 'edit_telefono']);

    editModal.classList.add('active');

};

const cerrarModalEdicion = () => {
    editModal.classList.remove('active');
};

document.getElementById('closeEditModal').addEventListener('click', cerrarModalEdicion);
document.getElementById('cancelEditBtn').addEventListener('click', cerrarModalEdicion);

editModal.addEventListener('click', (e) => {
    if (e.target === editModal) cerrarModalEdicion();
});

const saveEditBtn = document.getElementById('saveEditBtn');

editClientForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    if (!validarFormularioEdicion()) {
        return;
    }

    const idCliente = document.getElementById('edit_id_cliente').value;
    const textoOriginal = saveEditBtn.innerHTML;

    saveEditBtn.disabled = true;
    saveEditBtn.innerHTML =
        `<span class="spinner"></span>${escapeHtml(tr('clients.updating', 'Actualizando...'))}`;

    try {

        const peso = document.getElementById('edit_peso').value;
        const altura = document.getElementById('edit_altura').value;

        await apiFetch(`/clientes/${idCliente}`, {
            method: 'PUT',
            body: JSON.stringify({
                nombre: document.getElementById('edit_nombre').value.trim(),
                apellido1: document.getElementById('edit_apellido1').value.trim(),
                apellido2: document.getElementById('edit_apellido2').value.trim(),
                telefono: document.getElementById('edit_telefono').value.trim(),
                email: document.getElementById('edit_email').value.trim(),
                direccion: document.getElementById('edit_direccion').value.trim(),
                peso: peso === '' ? null : Number(peso),
                altura: altura === '' ? null : Number(altura),
                objetivo: document.getElementById('edit_objetivo').value.trim(),
                estado_cliente: document.getElementById('edit_estado').value
            })
        });

        showToast(tr('clients.updateSuccess', 'Cliente actualizado correctamente'), 'success');

        cerrarModalEdicion();

        await getClients();

    } catch (error) {

        console.error('ERROR ACTUALIZANDO CLIENTE:', error);
        showToast(error.message, 'error');

    } finally {

        saveEditBtn.disabled = false;
        saveEditBtn.innerHTML = textoOriginal;

    }

});

// ============================================
// ELIMINAR CLIENTE (con modal de confirmación)
// ============================================

const abrirModalConfirmacion = (idCliente) => {
    clienteAEliminar = idCliente;
    confirmModal.classList.add('active');
};

const cerrarModalConfirmacion = () => {
    clienteAEliminar = null;
    confirmModal.classList.remove('active');
};

document.getElementById('closeConfirmModal').addEventListener('click', cerrarModalConfirmacion);
document.getElementById('cancelDeleteBtn').addEventListener('click', cerrarModalConfirmacion);

confirmModal.addEventListener('click', (e) => {
    if (e.target === confirmModal) cerrarModalConfirmacion();
});

const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

confirmDeleteBtn.addEventListener('click', async () => {

    if (!clienteAEliminar) return;

    const idCliente = clienteAEliminar;
    const textoOriginal = confirmDeleteBtn.innerHTML;

    confirmDeleteBtn.disabled = true;
    confirmDeleteBtn.innerHTML =
        `<span class="spinner"></span>${escapeHtml(tr('clients.deleting', 'Eliminando...'))}`;

    try {

        await apiFetch(`/clientes/${idCliente}`, {
            method: 'DELETE'
        });

        showToast(tr('clients.deleteSuccess', 'Cliente eliminado correctamente'), 'success');

        cerrarModalConfirmacion();

        await getClients();

    } catch (error) {

        console.error('ERROR ELIMINANDO CLIENTE:', error);
        showToast(error.message, 'error');

    } finally {

        confirmDeleteBtn.disabled = false;
        confirmDeleteBtn.innerHTML = textoOriginal;

    }

});

// ============================================
// SEGURIDAD: ESCAPAR HTML
// ============================================

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

}

// ============================================
// RE-RENDERIZAR AL CAMBIAR DE IDIOMA
// (textos ya pintados en JS, como badges y botones,
// deben refrescarse cuando el usuario cambia de idioma)
// ============================================

window.addEventListener('languageChanged', () => {
    renderClients();
});

// ============================================
// INICIAR
// ============================================

getClients();
