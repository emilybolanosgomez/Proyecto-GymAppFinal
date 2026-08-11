let entrenadorEditando = null;

document.addEventListener('DOMContentLoaded', async () => {

  await cargarEntrenadores();

  // FORMULARIO
  document.getElementById('formEntrenador')
    .addEventListener('submit', async (e) => {

      e.preventDefault();

      const data = {

        nombre:
          document.getElementById('nombre').value,

        apellido1:
          document.getElementById('apellido1').value,

        apellido2:
          document.getElementById('apellido2').value,

        cedula:
          document.getElementById('cedula').value,

        telefono:
          document.getElementById('telefono').value,

        email:
          document.getElementById('email').value,

        direccion:
          document.getElementById('direccion').value,

        fecha_nac:
          document.getElementById('fecha_nac').value,

        clave:
          document.getElementById('clave').value,

        especialidad:
          document.getElementById('especialidad').value

      };

      try {

        // EDITAR
        if (entrenadorEditando) {

          await fetch(
            `http://localhost:3000/api/entrenadores/${entrenadorEditando}`,
            {

              method: 'PUT',

              headers: {
                'Content-Type': 'application/json'
              },

              body: JSON.stringify(data)

            }
          );

          alert('Entrenador actualizado');

          entrenadorEditando = null;

        }

        // CREAR
        else {

          const res = await fetch(
            'http://localhost:3000/api/entrenadores',
            {

              method: 'POST',

              headers: {
                'Content-Type': 'application/json'
              },

              body: JSON.stringify(data)

            }
          );

          const resultado = await res.json();

          console.log(resultado);

          if (res.ok) {

            alert('Entrenador creado');

          } else {

            alert(resultado.error || 'Error creando entrenador');

            return;

          }

        }

        location.reload();

      } catch (error) {

        console.log('Error guardando entrenador:', error);

      }

    });

});


// CARGAR ENTRENADORES
async function cargarEntrenadores() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/entrenadores'
    );

    const data = await res.json();

    const tabla =
      document.getElementById('tablaEntrenadores');

    tabla.innerHTML = '';

    data.forEach(e => {

      const persona = e.persona;

      const nombreCompleto =
        `${persona.nombre} ${persona.apellido1} ${persona.apellido2}`;

      tabla.innerHTML += `

        <tr>

          <td>${nombreCompleto}</td>

          <td>${persona.cedula}</td>

          <td>${persona.email}</td>

          <td>${persona.telefono || ''}</td>

          <td>${e.especialidad || ''}</td>

          <td>
            <span class="badge ${e.estado}">
              ${e.estado}
            </span>
          </td>

          <td>

            <button onclick="editarEntrenador('${e.id_entrenador}')">
              Editar
            </button>

            <button
              onclick="eliminarEntrenador('${e.id_entrenador}')"
              style="background:#dc2626;"
            >
              Eliminar
            </button>

          </td>

        </tr>

      `;

    });

  } catch (error) {

    console.log('Error cargando entrenadores:', error);

  }

}


// ELIMINAR ENTRENADOR
async function eliminarEntrenador(id) {

  const confirmar = confirm('¿Eliminar entrenador?');

  if (!confirmar) return;

  try {

    await fetch(
      `http://localhost:3000/api/entrenadores/${id}`,
      {
        method: 'DELETE'
      }
    );

    alert('Entrenador eliminado');

    location.reload();

  } catch (error) {

    console.log('Error eliminando entrenador:', error);

  }

}


// EDITAR ENTRENADOR
async function editarEntrenador(id) {

  try {

    const res = await fetch(
      'http://localhost:3000/api/entrenadores'
    );

    const data = await res.json();

    const entrenador = data.find(
      e => e.id_entrenador === id
    );

    if (!entrenador) return;

    const p = entrenador.persona;

    entrenadorEditando = id;

    document.getElementById('nombre').value =
      p.nombre || '';

    document.getElementById('apellido1').value =
      p.apellido1 || '';

    document.getElementById('apellido2').value =
      p.apellido2 || '';

    document.getElementById('cedula').value =
      p.cedula || '';

    document.getElementById('telefono').value =
      p.telefono || '';

    document.getElementById('email').value =
      p.email || '';

    document.getElementById('direccion').value =
      p.direccion || '';

    document.getElementById('fecha_nac').value =
      p.fecha_nac || '';

    document.getElementById('especialidad').value =
      entrenador.especialidad || '';

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  } catch (error) {

    console.log('Error cargando entrenador:', error);

  }

}