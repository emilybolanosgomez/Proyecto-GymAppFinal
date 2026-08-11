document.getElementById('formRegister')
  .addEventListener('submit', async (e) => {

    e.preventDefault();

    const data = {

      nombre: document.getElementById('nombre').value,
      apellido1: document.getElementById('apellido1').value,
      apellido2: document.getElementById('apellido2').value,
      cedula: document.getElementById('cedula').value,
      telefono: document.getElementById('telefono').value,
      email: document.getElementById('email').value,
      direccion: document.getElementById('direccion').value,
      fecha_nac: document.getElementById('fecha_nac').value,
      clave: document.getElementById('clave').value,
      rol: document.getElementById('rol').value,

      especialidad:
        document.getElementById('rol').value === 'entrenador'
          ? document.getElementById('especialidad').value
          : null

    };

    try {

      const res = await fetch(
        'http://localhost:3000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        }
      );

      const text = await res.text();
      let resultado;

      try {
        resultado = JSON.parse(text);
      } catch (e) {
        console.log("Respuesta no JSON:", text);
        alert("Error del servidor");
        return;
      }

      if (!res.ok) {
        alert(resultado.error || 'Error registro');
        return;
      }

      localStorage.setItem('token', resultado.token);
      localStorage.setItem('usuario', JSON.stringify(resultado.usuario));

      if (resultado.usuario.rol === 'cliente') {
        window.location.href = './cliente-dashboard.html';
      }

      if (resultado.usuario.rol === 'entrenador') {
        window.location.href = './trainer-dashboard.html';
      }

    } catch (error) {
      console.log('Error registro:', error);
      alert('Error de conexión con el servidor');
    }

  });