// ============================================
// DASHBOARD ADMINISTRATIVO
// ============================================

(() => {

  const token = localStorage.getItem('token');
  const usuarioGuardado = localStorage.getItem('usuario');

  // Verificar sesión
  if (!token || !usuarioGuardado) {
    window.location.href = './login.html';
    return;
  }

  // Obtener usuario
  let usuario;

  try {
    usuario = JSON.parse(usuarioGuardado);
  } catch (error) {

    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = './login.html';
    return;
  }

  // Verificar rol
  if (!usuario || usuario.rol !== 'admin') {

    alert('No autorizado');

    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = './login.html';
    return;
  }

  // Mostrar nombre
  const welcome = document.getElementById('welcome');

  if (welcome) {
    welcome.textContent =
      `Bienvenida ${usuario.nombre}`;
  }


  // ============================================
  // CARGAR ESTADÍSTICAS
  // ============================================

  document.addEventListener('DOMContentLoaded', async () => {

    try {

      const res = await fetch(
        'http://localhost:3000/api/clientes/stats',
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      const data = await res.json();

      if (!res.ok) {

        console.error(
          data.error || 'Error al obtener estadísticas'
        );

        return;
      }

      // Tarjetas del dashboard
      const tarjetas =
        document.querySelectorAll('.stat-card');

      // Clientes
      if (tarjetas.length > 0) {

        const numeroClientes =
          tarjetas[0].querySelector('p');

        if (numeroClientes) {
          numeroClientes.textContent =
            data.totalClientes;
        }

      }

    } catch (error) {

      console.error(
        'Error al cargar estadísticas:',
        error
      );

    }

  });

})();