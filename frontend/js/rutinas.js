document.addEventListener('DOMContentLoaded', async () => {

  await cargarClientes();
  await cargarEntrenadores();
  await cargarEjercicios();
  await cargarRutinasSelect();
  await cargarRutinas();

  // CREAR RUTINA
  const form = document.getElementById('formRutina');

  form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const data = {

      id_cliente:
        document.getElementById('clienteSelect').value,

      id_entrenador:
        document.getElementById('entrenadorSelect').value,

      nombre:
        document.getElementById('nombre').value,

      objetivo:
        document.getElementById('objetivo').value,

      fecha_inicio:
        document.getElementById('fecha_inicio').value,

      fecha_fin:
        document.getElementById('fecha_fin').value

    };

    try {

      const res = await fetch(
        'http://localhost:3000/api/rutinas',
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

      alert('Rutina creada');

      location.reload();

    } catch (error) {

      console.log('Error creando rutina:', error);

    }

  });


  // AGREGAR EJERCICIO
  document.getElementById('formEjercicioRutina')
    .addEventListener('submit', async (e) => {

      e.preventDefault();

      const data = {

        id_rutina:
          document.getElementById('rutinaSelect').value,

        id_ejercicio:
          document.getElementById('ejercicioSelect').value,

        dia:
          document.getElementById('dia').value,

        series:
          document.getElementById('series').value,

        repeticiones:
          document.getElementById('repeticiones').value,

        peso_kg:
          document.getElementById('peso_kg').value,

        observaciones:
          document.getElementById('observaciones').value

      };

      try {

        const res = await fetch(
          'http://localhost:3000/api/rutinas/ejercicio',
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

        alert('Ejercicio agregado');

        location.reload();

      } catch (error) {

        console.log('Error agregando ejercicio:', error);

      }

    });

});


// CLIENTES
async function cargarClientes() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/clientes/select',
      {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      }
    );

    const data = await res.json();

    if (!res.ok || !Array.isArray(data)) {
      throw new Error(data?.error || 'No se pudieron cargar los clientes');
    }

    const select =
      document.getElementById('clienteSelect');

    select.innerHTML =
      '<option value="">Cliente</option>';

    data.forEach(c => {

      const nombre =
        `${c.persona.nombre} ${c.persona.apellido1} ${c.persona.apellido2}`;

      select.innerHTML += `
        <option value="${c.id_cliente}">
          ${nombre}
        </option>
      `;

    });

  } catch (error) {

    console.error('Error cargando clientes:', error);
    alert(error.message || 'No se pudieron cargar los clientes');

  }

}


// ENTRENADORES
async function cargarEntrenadores() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/entrenadores',
      {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      }
    );

    const data = await res.json();

    const select =
      document.getElementById('entrenadorSelect');

    select.innerHTML =
      '<option value="">Entrenador</option>';

    data.forEach(e => {

      const nombre =
        `${e.persona.nombre} ${e.persona.apellido1} ${e.persona.apellido2}`;

      select.innerHTML += `
        <option value="${e.id_entrenador}">
          ${nombre}
        </option>
      `;

    });

  } catch (error) {

    console.log('Error cargando entrenadores:', error);

  }

}


// RUTINAS
async function cargarRutinas() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/rutinas',
      {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      }
    );

    const data = await res.json();

    const tabla =
      document.getElementById('tablaRutinas');

    tabla.innerHTML = '';

    data.forEach(r => {

      const cliente = r?.cliente?.persona;

      const nombreCliente = cliente
        ? `${cliente.nombre} ${cliente.apellido1} ${cliente.apellido2}`
        : 'Sin cliente';

      const entrenador = r?.entrenador?.persona;

      const nombreEntrenador = entrenador
        ? `${entrenador.nombre} ${entrenador.apellido1} ${entrenador.apellido2}`
        : 'Sin entrenador';

      let ejerciciosHTML = '';

      if (r.rutina_ejercicio && r.rutina_ejercicio.length > 0) {

        r.rutina_ejercicio.forEach(e => {

          ejerciciosHTML += `
            <div class="ejercicio">

              ${e.ejercicio?.nombre || 'Ejercicio'}

              |

              ${e.ejercicio?.grupo_muscular || 'General'}

              |

              ${e.dia}

              |

              ${e.series}x${e.repeticiones}

              |

              ${e.peso_kg || 0}kg

            </div>
          `;

        });

      } else {

        ejerciciosHTML = `
          <div class="ejercicio">
            Sin ejercicios
          </div>
        `;

      }

      tabla.innerHTML += `
        <tr>

          <td>${nombreCliente}</td>

          <td>${nombreEntrenador}</td>

          <td>${r.nombre}</td>

          <td>${r.objetivo || ''}</td>

          <td>${r.estado}</td>

        </tr>

        <tr>

          <td colspan="5" style="background:#0f172a;">

            ${ejerciciosHTML}

          </td>

        </tr>
      `;

    });

  } catch (error) {

    console.log('Error cargando rutinas:', error);

  }

}


// EJERCICIOS
async function cargarEjercicios() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/ejercicio'
    );

    const data = await res.json();

    const select =
      document.getElementById('ejercicioSelect');

    select.innerHTML =
      '<option value="">Seleccionar ejercicio</option>';

    data.forEach(e => {

      select.innerHTML += `
        <option value="${e.id_ejercicio}">
          ${e.nombre} - ${e.grupo_muscular}
        </option>
      `;

    });

  } catch (error) {

    console.log('Error cargando ejercicios:', error);

  }

}


// RUTINAS SELECT
async function cargarRutinasSelect() {

  try {

    const res = await fetch(
      'http://localhost:3000/api/rutinas',
      {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      }
    );

    const data = await res.json();

    const select =
      document.getElementById('rutinaSelect');

    select.innerHTML =
      '<option value="">Seleccionar rutina</option>';

    data.forEach(r => {

      select.innerHTML += `
        <option value="${r.id_rutina}">
          ${r.nombre}
        </option>
      `;

    });

  } catch (error) {

    console.log('Error cargando rutinas:', error);

  }

}