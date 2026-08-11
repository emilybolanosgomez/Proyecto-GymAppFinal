const btnCambiarPassword =
document.getElementById('btnCambiarPassword');

const modalPassword =
document.getElementById('modalPassword');

const cerrarModalPassword =
document.getElementById('cerrarModalPassword');

const cancelarPassword =
document.getElementById('cancelarPassword');

const formCambiarPassword =
document.getElementById('formCambiarPassword');

const passwordMensaje =
document.getElementById('passwordMensaje');

// ============================================
// VERIFICAR QUE LOS ELEMENTOS EXISTAN
// ============================================

if (
btnCambiarPassword &&
modalPassword &&
cerrarModalPassword &&
cancelarPassword &&
formCambiarPassword &&
passwordMensaje
) {

// ============================================
// ABRIR MODAL
// ============================================

btnCambiarPassword.addEventListener('click', () => {

modalPassword.classList.add('active');

passwordMensaje.textContent = '';
passwordMensaje.className = 'password-mensaje';

});

// ============================================
// CERRAR MODAL
// ============================================

function cerrarPasswordModal() {

modalPassword.classList.remove('active');

formCambiarPassword.reset();

passwordMensaje.textContent = '';
passwordMensaje.className = 'password-mensaje';

}

cerrarModalPassword.addEventListener(
'click',
cerrarPasswordModal
);

cancelarPassword.addEventListener(
'click',
cerrarPasswordModal
);

// ============================================
// CERRAR AL HACER CLICK FUERA
// ============================================

modalPassword.addEventListener('click', (e) => {

if (e.target === modalPassword) {

  cerrarPasswordModal();

}

});

// ============================================
// CAMBIAR CONTRASEÑA
// ============================================

formCambiarPassword.addEventListener(
'submit',
async (e) => {

  e.preventDefault();


  // ==========================================
  // OBTENER DATOS
  // ==========================================

  const claveActual =
    document.getElementById('claveActual').value.trim();

  const nuevaClave =
    document.getElementById('nuevaClave').value;

  const confirmarClave =
    document.getElementById('confirmarClave').value;


  const token =
    localStorage.getItem('token');


  // ==========================================
  // VALIDAR SESIÓN
  // ==========================================

  if (!token) {

    passwordMensaje.textContent =
      'Tu sesión ha expirado. Inicia sesión nuevamente.';

    passwordMensaje.className =
      'password-mensaje error';

    return;

  }


  // ==========================================
  // VALIDAR CONTRASEÑA ACTUAL
  // ==========================================

  if (!claveActual) {

    passwordMensaje.textContent =
      'Debes ingresar tu contraseña actual.';

    passwordMensaje.className =
      'password-mensaje error';

    return;

  }


  // ==========================================
  // VALIDAR LONGITUD
  // ==========================================

  if (nuevaClave.length < 8) {

    passwordMensaje.textContent =
      'La nueva contraseña debe tener al menos 8 caracteres.';

    passwordMensaje.className =
      'password-mensaje error';

    return;

  }


  // ==========================================
  // CONFIRMAR CONTRASEÑA
  // ==========================================

  if (nuevaClave !== confirmarClave) {

    passwordMensaje.textContent =
      'Las contraseñas nuevas no coinciden.';

    passwordMensaje.className =
      'password-mensaje error';

    return;

  }


  // ==========================================
  // EVITAR MISMA CONTRASEÑA
  // ==========================================

  if (claveActual === nuevaClave) {

    passwordMensaje.textContent =
      'La nueva contraseña debe ser diferente a la actual.';

    passwordMensaje.className =
      'password-mensaje error';

    return;

  }


  // ==========================================
  // DESACTIVAR BOTÓN
  // ==========================================

  const boton =
    formCambiarPassword.querySelector(
      'button[type="submit"]'
    );


  if (boton) {

    boton.disabled = true;
    boton.textContent = 'Guardando...';

  }


  // ==========================================
  // ENVIAR AL SERVIDOR
  // ==========================================

  try {

    const res = await fetch(
      'http://localhost:3000/api/auth/cambiar-password',
      {

        method: 'PUT',

        headers: {

          'Content-Type':
            'application/json',

          'Authorization':
            `Bearer ${token}`

        },

        body: JSON.stringify({

          claveActual:
            claveActual,

          nuevaClave:
            nuevaClave

        })

      }
    );


    const data =
      await res.json();


    // ======================================
    // ERROR DEL SERVIDOR
    // ======================================

    if (!res.ok) {

      passwordMensaje.textContent =
        data.error ||
        'No se pudo cambiar la contraseña.';

      passwordMensaje.className =
        'password-mensaje error';


      if (boton) {

        boton.disabled = false;
        boton.textContent =
          'Cambiar contraseña';

      }

      return;

    }


    // ======================================
    // ÉXITO
    // ======================================

    passwordMensaje.textContent =
      '✓ Contraseña cambiada correctamente.';

    passwordMensaje.className =
      'password-mensaje exito';


    formCambiarPassword.reset();


    // ======================================
    // CERRAR SESIÓN
    // ======================================

    setTimeout(() => {

      localStorage.removeItem('token');

      localStorage.removeItem('usuario');

      window.location.href =
        './login.html';

    }, 1500);


  } catch (error) {

    console.error(
      'Error al cambiar contraseña:',
      error
    );


    passwordMensaje.textContent =
      'No se pudo conectar con el servidor.';

    passwordMensaje.className =
      'password-mensaje error';


    if (boton) {

      boton.disabled = false;

      boton.textContent =
        'Cambiar contraseña';

    }

  }

}

);

}