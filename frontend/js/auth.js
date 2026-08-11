// ============================================
// AUTENTICACIÓN DEL DASHBOARD ADMINISTRATIVO
// ============================================

const token = localStorage.getItem('token');
const usuarioGuardado = localStorage.getItem('usuario');

// Si no hay sesión
if (!token || !usuarioGuardado) {
  window.location.href = './login.html';
}

// Convertir usuario guardado a objeto
let usuario;

try {
  usuario = JSON.parse(usuarioGuardado);
} catch (error) {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');

  window.location.href = './login.html';
}

// Solo administradores
if (usuario && usuario.rol !== 'admin') {
  alert('No autorizado');

  localStorage.removeItem('token');
  localStorage.removeItem('usuario');

  window.location.href = './login.html';
}

// ============================================
// LOGOUT
// ============================================

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');

  window.location.href = './login.html';
}