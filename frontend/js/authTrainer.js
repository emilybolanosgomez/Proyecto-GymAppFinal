// USUARIO
const usuario = JSON.parse(
  localStorage.getItem('usuario')
);



// NO LOGIN
if (!usuario) {

  window.location.href =
    './login.html';

}



// SOLO ENTRENADOR
if (
  usuario.rol !== 'entrenador'
) {

  alert('No autorizado');

  window.location.href =
    './login.html';

}



// LOGOUT
function logout() {

  localStorage.removeItem('token');

  localStorage.removeItem('usuario');

  window.location.href =
    './login.html';

}