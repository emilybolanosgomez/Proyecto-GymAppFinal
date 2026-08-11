/* =========================================================
GYMAPP - SISTEMA DE IDIOMAS
Español / English
========================================================= */

(function () {

const traducciones = {

    es: {

        /* =================================================
           GENERAL
           ================================================= */

        "language.button": "English",

        "theme.light": "Claro",
        "theme.dark": "Oscuro",

        /* =================================================
           NAVEGACIÓN
           ================================================= */

        "nav.main": "Principal",
        "nav.dashboard": "Dashboard",
        "nav.clients": "Clientes",
        "nav.trainers": "Entrenadores",
        "nav.management": "Gestión",
        "nav.memberships": "Membresías",
        "nav.routines": "Rutinas",
        "nav.attendance": "Asistencias",
        "nav.payments": "Pagos",
        "nav.progress": "Progreso",
        "nav.logout": "Cerrar sesión",

        /* =================================================
           DASHBOARD ADMINISTRADOR
           ================================================= */

        "dashboard.title": "Dashboard — GymApp",
        "dashboard.heading": "Dashboard",

        "dashboard.welcome":
            "Bienvenida al sistema de administración del gimnasio.",

        /* =================================================
           ESTADÍSTICAS
           ================================================= */

        "stats.clients": "Clientes",
        "stats.clientsSub": "+8 este mes",

        "stats.income": "Ingresos",
        "stats.incomeSub": "+12% vs mes anterior",

        "stats.routines": "Rutinas",
        "stats.routinesSub": "3 nuevas esta semana",

        "stats.attendance": "Asistencias",
        "stats.attendanceSub": "Hoy",

        /* =================================================
           ACTIVIDAD
           ================================================= */

        "activity.title": "Actividad Reciente",
        "activity.viewAll": "Ver todo",

        "activity.client": "Cliente",
        "activity.action": "Acción",
        "activity.membership": "Membresía",
        "activity.status": "Estado",
        "activity.date": "Fecha",

        "activity.renewed": "Renovó membresía",
        "activity.firstVisit": "Primera visita",
        "activity.expired": "Membresía vencida",
        "activity.cancelled": "Canceló plan",

        /* =================================================
           ESTADOS
           ================================================= */

        "status.active": "Activa",
        "status.expired": "Vencida",
        "status.cancelled": "Cancelada",

        /* =================================================
           FECHAS
           ================================================= */

        "date.today914": "Hoy, 9:14 am",
        "date.today845": "Hoy, 8:45 am",
        "date.yesterday": "Ayer",
        "date.twoDaysAgo": "Hace 2 días",

        /* =================================================
           CONTRASEÑA
           ================================================= */

        "password.change": "Cambiar contraseña",

        "password.description":
            "Actualiza la contraseña de tu cuenta.",

        "password.current":
            "Contraseña actual",

        "password.new":
            "Nueva contraseña",

        "password.confirm":
            "Confirmar nueva contraseña",

        "password.currentPlaceholder":
            "Ingresa tu contraseña actual",

        "password.newPlaceholder":
            "Ingresa tu nueva contraseña",

        "password.confirmPlaceholder":
            "Repite la nueva contraseña",

        "password.cancel":
            "Cancelar",

        "password.save":
            "Cambiar contraseña",

        /* =================================================
           CLIENTE - DASHBOARD
           ================================================= */

        "client.training":
            "MI ENTRENAMIENTO",

        "client.home":
            "Inicio",

        "client.myRoutines":
            "Mis rutinas",

        "client.myProgress":
            "Mi progreso",

        "client.myPayments":
            "Mis pagos",

        "client.attendance":
            "Asistencias",

        "client.history":
            "Historial",

        "client.profile":
            "Mi perfil",

        "client.panel":
            "MI PANEL",

        "client.hello":
            "Hola,",

        "client.welcome":
            "Aquí puedes consultar todo lo relacionado con tu entrenamiento.",

        "client.routines":
            "Rutinas",

        "client.attendances":
            "Asistencias",

        "client.payments":
            "Pagos",

        "client.progress":
            "Progresos",

        "client.trainingSection":
            "ENTRENAMIENTO",

        "client.myRoutine":
            "Mi rutina",

        "client.viewAll":
            "Ver todas →",

        "client.loadingRoutine":
            "Cargando rutina...",

        "client.progressSection":
            "PROGRESO",

        "client.lastUpdate":
            "Última actualización",

        "client.viewProgress":
            "Ver progreso →",

        "client.loadingProgress":
            "Cargando progreso...",

        "client.activitySection":
            "ACTIVIDAD",

        "client.recentActivity":
            "Actividad reciente",

        "client.viewHistory":
            "Ver historial →",

        "client.loadingActivity":
            "Cargando actividad...",

        /* =================================================
           SECCIONES CLIENTE
           ================================================= */

        "client.training":
            "ENTRENAMIENTO",

        "client.routinesTitle":
            "Mis rutinas",

        "client.routinesDescription":
            "Consulta tus rutinas y ejercicios asignados.",

        "client.followUp":
            "SEGUIMIENTO",

        "client.progressTitle":
            "Mi progreso",

        "client.progressDescription":
            "Revisa la evolución de tus medidas y peso.",

        "client.administration":
            "ADMINISTRACIÓN",

        "client.paymentsTitle":
            "Mis pagos",

        "client.paymentsDescription":
            "Consulta tus pagos registrados.",

        "client.activity":
            "ACTIVIDAD",

        "client.attendanceTitle":
            "Mis asistencias",

        "client.attendanceDescription":
            "Consulta tu historial de visitas al gimnasio.",

        "client.historyTitle":
            "Mi actividad",

        "client.historyDescription":
            "Consulta los movimientos registrados en tu cuenta.",

        "client.account":
            "CUENTA",

        "client.profileTitle":
            "Mi perfil",

        "client.profileDescription":
            "Actualiza tus datos personales.",

        "client.role":
            "CLIENTE",

        /* =================================================
           PERFIL
           ================================================= */

        "profile.name":
            "Nombre",

        "profile.firstSurname":
            "Primer apellido",

        "profile.secondSurname":
            "Segundo apellido",

        "profile.phone":
            "Teléfono",

        "profile.address":
            "Dirección",

        "profile.birthDate":
            "Fecha de nacimiento",

        "profile.save":
            "Guardar cambios",

        /* =================================================
           SEGURIDAD
           ================================================= */

        "security.title":
            "SEGURIDAD",

        "security.changePassword":
            "Cambiar contraseña",

        "security.currentPassword":
            "Contraseña actual",

        "security.newPassword":
            "Nueva contraseña",

        "security.updatePassword":
            "Actualizar contraseña",

        /* =================================================
           GESTIÓN DE CLIENTES
           ================================================= */

        "clients.pageTitle": "Gestión de Clientes",
        "clients.addTitle": "Agregar Cliente",
        "clients.editTitle": "Editar Cliente",
        "clients.listTitle": "Lista de Clientes",

        "clients.name": "Nombre",
        "clients.lastName1": "Primer apellido",
        "clients.lastName2": "Segundo apellido",
        "clients.email": "Correo",
        "clients.phone": "Teléfono",
        "clients.cedula": "Cédula",
        "clients.password": "Contraseña",
        "clients.address": "Dirección",
        "clients.birthDate": "Fecha de nacimiento",
        "clients.weight": "Peso (kg)",
        "clients.height": "Altura (cm)",
        "clients.goal": "Objetivo",
        "clients.status": "Estado",

        "clients.namePlaceholder": "Nombre",
        "clients.lastName1Placeholder": "Primer apellido",
        "clients.lastName2Placeholder": "Segundo apellido (opcional)",
        "clients.emailPlaceholder": "correo@ejemplo.com",
        "clients.phonePlaceholder": "Teléfono",
        "clients.cedulaPlaceholder": "Cédula",
        "clients.passwordPlaceholder": "Mínimo 8 caracteres",
        "clients.goalPlaceholder": "Ej. Pérdida de peso",

        "clients.save": "Guardar Cliente",
        "clients.saving": "Guardando...",
        "clients.update": "Guardar Cambios",
        "clients.updating": "Actualizando...",
        "clients.cancel": "Cancelar",
        "clients.edit": "Editar",
        "clients.delete": "Eliminar",
        "clients.deleting": "Eliminando...",

        "clients.searchPlaceholder": "Buscar por nombre, apellido, cédula o correo...",
        "clients.filterStatus": "Estado:",
        "clients.filterAll": "Todos",
        "clients.filterActive": "Activos",
        "clients.filterInactive": "Inactivos",

        "clients.colName": "Nombre",
        "clients.colCedula": "Cédula",
        "clients.colEmail": "Email",
        "clients.colPhone": "Teléfono",
        "clients.colStatus": "Estado",
        "clients.colMembership": "Membresía",
        "clients.colActions": "Acciones",

        "clients.statusActive": "Activo",
        "clients.statusInactive": "Inactivo",

        "clients.membershipNone": "Sin membresía",
        "clients.membershipExpired": "Vencida",
        "clients.membershipOk": "Al día",
        "clients.membershipWarning": "Vence pronto",

        "clients.loading": "Cargando clientes...",
        "clients.noResults": "🔍 No se encontraron clientes.",
        "clients.showing": "Mostrando",
        "clients.of": "de",
        "clients.clients": "clientes",

        "clients.confirmDeleteTitle": "Eliminar cliente",
        "clients.confirmDeleteText": "Esta acción no se puede deshacer. ¿Deseas continuar?",

        "clients.createSuccess": "Cliente agregado correctamente",
        "clients.updateSuccess": "Cliente actualizado correctamente",
        "clients.deleteSuccess": "Cliente eliminado correctamente",
        "clients.genericError": "Ocurrió un error. Intenta de nuevo.",
        "clients.loadError": "No se pudieron cargar los clientes.",

        "validation.required": "Este campo es obligatorio.",
        "validation.email": "Ingresa un correo válido.",
        "validation.cedula": "La cédula debe tener entre 9 y 12 dígitos.",
        "validation.phone": "El teléfono debe tener al menos 8 dígitos.",
        "validation.passwordLength": "La contraseña debe tener al menos 8 caracteres."

    },


    /* =====================================================
       ENGLISH
       ===================================================== */

    en: {

        /* =================================================
           GENERAL
           ================================================= */

        "language.button": "Español",

        "theme.light": "Light",
        "theme.dark": "Dark",

        /* =================================================
           NAVIGATION
           ================================================= */

        "nav.main": "Main",
        "nav.dashboard": "Dashboard",
        "nav.clients": "Clients",
        "nav.trainers": "Trainers",
        "nav.management": "Management",
        "nav.memberships": "Memberships",
        "nav.routines": "Routines",
        "nav.attendance": "Attendance",
        "nav.payments": "Payments",
        "nav.progress": "Progress",
        "nav.logout": "Logout",

        /* =================================================
           ADMIN DASHBOARD
           ================================================= */

        "dashboard.title": "Dashboard — GymApp",
        "dashboard.heading": "Dashboard",

        "dashboard.welcome":
            "Welcome to the gym administration system.",

        /* =================================================
           STATISTICS
           ================================================= */

        "stats.clients": "Clients",
        "stats.clientsSub": "+8 this month",

        "stats.income": "Income",
        "stats.incomeSub": "+12% vs previous month",

        "stats.routines": "Routines",
        "stats.routinesSub": "3 new this week",

        "stats.attendance": "Attendance",
        "stats.attendanceSub": "Today",

        /* =================================================
           ACTIVITY
           ================================================= */

        "activity.title": "Recent Activity",
        "activity.viewAll": "View all",

        "activity.client": "Client",
        "activity.action": "Action",
        "activity.membership": "Membership",
        "activity.status": "Status",
        "activity.date": "Date",

        "activity.renewed": "Renewed membership",
        "activity.firstVisit": "First visit",
        "activity.expired": "Membership expired",
        "activity.cancelled": "Cancelled plan",

        /* =================================================
           STATUS
           ================================================= */

        "status.active": "Active",
        "status.expired": "Expired",
        "status.cancelled": "Cancelled",

        /* =================================================
           DATES
           ================================================= */

        "date.today914": "Today, 9:14 am",
        "date.today845": "Today, 8:45 am",
        "date.yesterday": "Yesterday",
        "date.twoDaysAgo": "2 days ago",

        /* =================================================
           PASSWORD
           ================================================= */

        "password.change": "Change password",

        "password.description":
            "Update your account password.",

        "password.current":
            "Current password",

        "password.new":
            "New password",

        "password.confirm":
            "Confirm new password",

        "password.currentPlaceholder":
            "Enter your current password",

        "password.newPlaceholder":
            "Enter your new password",

        "password.confirmPlaceholder":
            "Repeat your new password",

        "password.cancel":
            "Cancel",

        "password.save":
            "Change password",

        /* =================================================
           CLIENT DASHBOARD
           ================================================= */

        "client.training":
            "MY TRAINING",

        "client.home":
            "Home",

        "client.myRoutines":
            "My routines",

        "client.myProgress":
            "My progress",

        "client.myPayments":
            "My payments",

        "client.attendance":
            "Attendance",

        "client.history":
            "History",

        "client.profile":
            "My profile",

        "client.panel":
            "MY PANEL",

        "client.hello":
            "Hello,",

        "client.welcome":
            "Here you can check everything related to your training.",

        "client.routines":
            "Routines",

        "client.attendances":
            "Attendance",

        "client.payments":
            "Payments",

        "client.progress":
            "Progress",

        "client.trainingSection":
            "TRAINING",

        "client.myRoutine":
            "My routine",

        "client.viewAll":
            "View all →",

        "client.loadingRoutine":
            "Loading routine...",

        "client.progressSection":
            "PROGRESS",

        "client.lastUpdate":
            "Latest update",

        "client.viewProgress":
            "View progress →",

        "client.loadingProgress":
            "Loading progress...",

        "client.activitySection":
            "ACTIVITY",

        "client.recentActivity":
            "Recent activity",

        "client.viewHistory":
            "View history →",

        "client.loadingActivity":
            "Loading activity...",

        /* =================================================
           CLIENT SECTIONS
           ================================================= */

        "client.routinesTitle":
            "My routines",

        "client.routinesDescription":
            "View your assigned routines and exercises.",

        "client.followUp":
            "TRACKING",

        "client.progressTitle":
            "My progress",

        "client.progressDescription":
            "Review your weight and measurements progress.",

        "client.administration":
            "ADMINISTRATION",

        "client.paymentsTitle":
            "My payments",

        "client.paymentsDescription":
            "View your registered payments.",

        "client.activity":
            "ACTIVITY",

        "client.attendanceTitle":
            "My attendance",

        "client.attendanceDescription":
            "View your gym visit history.",

        "client.historyTitle":
            "My activity",

        "client.historyDescription":
            "View the activity recorded on your account.",

        "client.account":
            "ACCOUNT",

        "client.profileTitle":
            "My profile",

        "client.profileDescription":
            "Update your personal information.",

        "client.role":
            "CLIENT",

        /* =================================================
           PROFILE
           ================================================= */

        "profile.name":
            "Name",

        "profile.firstSurname":
            "First surname",

        "profile.secondSurname":
            "Second surname",

        "profile.phone":
            "Phone",

        "profile.address":
            "Address",

        "profile.birthDate":
            "Date of birth",

        "profile.save":
            "Save changes",

        /* =================================================
           SECURITY
           ================================================= */

        "security.title":
            "SECURITY",

        "security.changePassword":
            "Change password",

        "security.currentPassword":
            "Current password",

        "security.newPassword":
            "New password",

        "security.updatePassword":
            "Update password",

        /* =================================================
           CLIENT MANAGEMENT
           ================================================= */

        "clients.pageTitle": "Client Management",
        "clients.addTitle": "Add Client",
        "clients.editTitle": "Edit Client",
        "clients.listTitle": "Client List",

        "clients.name": "Name",
        "clients.lastName1": "First surname",
        "clients.lastName2": "Second surname",
        "clients.email": "Email",
        "clients.phone": "Phone",
        "clients.cedula": "ID number",
        "clients.password": "Password",
        "clients.address": "Address",
        "clients.birthDate": "Date of birth",
        "clients.weight": "Weight (kg)",
        "clients.height": "Height (cm)",
        "clients.goal": "Goal",
        "clients.status": "Status",

        "clients.namePlaceholder": "Name",
        "clients.lastName1Placeholder": "First surname",
        "clients.lastName2Placeholder": "Second surname (optional)",
        "clients.emailPlaceholder": "email@example.com",
        "clients.phonePlaceholder": "Phone",
        "clients.cedulaPlaceholder": "ID number",
        "clients.passwordPlaceholder": "At least 8 characters",
        "clients.goalPlaceholder": "e.g. Weight loss",

        "clients.save": "Save Client",
        "clients.saving": "Saving...",
        "clients.update": "Save Changes",
        "clients.updating": "Updating...",
        "clients.cancel": "Cancel",
        "clients.edit": "Edit",
        "clients.delete": "Delete",
        "clients.deleting": "Deleting...",

        "clients.searchPlaceholder": "Search by name, surname, ID or email...",
        "clients.filterStatus": "Status:",
        "clients.filterAll": "All",
        "clients.filterActive": "Active",
        "clients.filterInactive": "Inactive",

        "clients.colName": "Name",
        "clients.colCedula": "ID",
        "clients.colEmail": "Email",
        "clients.colPhone": "Phone",
        "clients.colStatus": "Status",
        "clients.colMembership": "Membership",
        "clients.colActions": "Actions",

        "clients.statusActive": "Active",
        "clients.statusInactive": "Inactive",

        "clients.membershipNone": "No membership",
        "clients.membershipExpired": "Expired",
        "clients.membershipOk": "Up to date",
        "clients.membershipWarning": "Expiring soon",

        "clients.loading": "Loading clients...",
        "clients.noResults": "🔍 No clients found.",
        "clients.showing": "Showing",
        "clients.of": "of",
        "clients.clients": "clients",

        "clients.confirmDeleteTitle": "Delete client",
        "clients.confirmDeleteText": "This action cannot be undone. Do you want to continue?",

        "clients.createSuccess": "Client added successfully",
        "clients.updateSuccess": "Client updated successfully",
        "clients.deleteSuccess": "Client deleted successfully",
        "clients.genericError": "Something went wrong. Please try again.",
        "clients.loadError": "Clients could not be loaded.",

        "validation.required": "This field is required.",
        "validation.email": "Enter a valid email.",
        "validation.cedula": "ID number must have 9 to 12 digits.",
        "validation.phone": "Phone must have at least 8 digits.",
        "validation.passwordLength": "Password must be at least 8 characters."

    }

};


/* =========================================================
   OBTENER IDIOMA
   ========================================================= */

let idiomaActual =
    localStorage.getItem("idioma") || "es";


/* =========================================================
   TRADUCIR ELEMENTOS
   ========================================================= */

function aplicarIdioma() {

    const idioma =
        traducciones[idiomaActual]
            ? idiomaActual
            : "es";

    idiomaActual = idioma;

    localStorage.setItem(
        "idioma",
        idiomaActual
    );

    document.documentElement.lang =
        idiomaActual;


    /* ============================================
       TEXTOS
       ============================================ */

    document
        .querySelectorAll("[data-i18n]")
        .forEach(elemento => {

            const clave =
                elemento.getAttribute(
                    "data-i18n"
                );

            if (
                traducciones[idiomaActual][clave]
                !== undefined
            ) {

                elemento.textContent =
                    traducciones[
                        idiomaActual
                    ][clave];

            }

        });


    /* ============================================
       PLACEHOLDERS
       ============================================ */

    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach(elemento => {

            const clave =
                elemento.getAttribute(
                    "data-i18n-placeholder"
                );

            if (
                traducciones[idiomaActual][clave]
                !== undefined
            ) {

                elemento.placeholder =
                    traducciones[
                        idiomaActual
                    ][clave];

            }

        });


    /* ============================================
       TITLES
       ============================================ */

    document
        .querySelectorAll(
            "[data-i18n-title]"
        )
        .forEach(elemento => {

            const clave =
                elemento.getAttribute(
                    "data-i18n-title"
                );

            if (
                traducciones[idiomaActual][clave]
                !== undefined
            ) {

                elemento.title =
                    traducciones[
                        idiomaActual
                    ][clave];

            }

        });


    /* ============================================
       TITLE DEL DOCUMENTO
       ============================================ */

    const titulo =
        document.querySelector(
            "title[data-i18n]"
        );

    if (titulo) {

        const clave =
            titulo.getAttribute(
                "data-i18n"
            );

        if (
            traducciones[idiomaActual][clave]
            !== undefined
        ) {

            document.title =
                traducciones[
                    idiomaActual
                ][clave];

        }

    }


    /* ============================================
       BOTÓN DE IDIOMA
       ============================================ */

    const botonIdioma =
        document.getElementById(
            "languageToggle"
        );

    if (botonIdioma) {

        const texto =
            botonIdioma.querySelector(
                "[data-i18n='language.button']"
            );

        if (texto) {

            texto.textContent =
                traducciones[
                    idiomaActual
                ]["language.button"];

        }

    }


    /* ============================================
       EVENTO
       ============================================ */

    window.dispatchEvent(
        new CustomEvent(
            "languageChanged",
            {
                detail: {
                    idioma: idiomaActual
                }
            }
        )
    );

}


/* =========================================================
   CAMBIAR IDIOMA
   ========================================================= */

window.cambiarIdioma = function (idioma) {

    if (
        idioma !== "es" &&
        idioma !== "en"
    ) {
        idioma = "es";
    }

    idiomaActual = idioma;

    aplicarIdioma();

};


/* =========================================================
   BOTÓN ESPAÑOL / ENGLISH
   ========================================================= */

window.toggleLanguage = function () {

    const nuevoIdioma =
        idiomaActual === "es"
            ? "en"
            : "es";

    cambiarIdioma(nuevoIdioma);

};


/* =========================================================
   OBTENER IDIOMA ACTUAL
   ========================================================= */

window.obtenerIdioma = function () {

    return idiomaActual;

};


/* =========================================================
   TRADUCIR DESDE JAVASCRIPT
   ========================================================= */

window.t = function (clave) {

    return (
        traducciones[idiomaActual][clave]
        || clave
    );

};


/* =========================================================
   INICIALIZAR
   ========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        aplicarIdioma
    );

} else {

    aplicarIdioma();

}

})();
