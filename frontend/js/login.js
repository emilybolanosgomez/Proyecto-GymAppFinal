document.getElementById('formLogin')
  .addEventListener('submit', async (e) => {

    e.preventDefault();

    const data = {
      email: document.getElementById('email').value,
      clave: document.getElementById('clave').value
    };

    try {

      const res = await fetch(
        'http://localhost:3000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        }
      );

      const resultado = await res.json();

      if (!res.ok) {
        alert(resultado.error || 'Error login');
        return;
      }


      // GUARDAR SESIÓN
      localStorage.setItem('token', resultado.token);
      localStorage.setItem('usuario', JSON.stringify(resultado.usuario));


      // REDIRECCIÓN SEGÚN ROL
      const rol = resultado.usuario.rol;

      if (rol === 'cliente') {
        window.location.href = './cliente-dashboard.html';
      }

      else if (rol === 'entrenador') {
        window.location.href = './trainer-dashboard.html';
      }

      else if (rol === 'admin') {
        window.location.href = './dashboard.html';
      }

      else {
        alert('Rol no reconocido');
      }

    } catch (error) {
      console.log(error);
      alert('Error de conexión con el servidor');
    }

  });