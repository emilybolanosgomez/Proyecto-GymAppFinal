document.addEventListener('DOMContentLoaded', async () => {

  await cargarClientes();
  await cargarAsistencias();



  // REGISTRAR ENTRADA
  document.getElementById('formAsistencia')
    .addEventListener('submit', async (e) => {

      e.preventDefault();

      const data = {

        id_cliente:
          document.getElementById('clienteSelect').value

      };

      try {

        await fetch(
          'http://localhost:3000/api/asistencias',
          {

            method: 'POST',

            headers: {
              'Content-Type': 'application/json'
            },

            body: JSON.stringify(data)

          }
        );

        alert('Entrada registrada 💪');

        location.reload();

      } catch (error) {

        console.log(
          'Error registrando asistencia:',
          error
        );

      }

    });

});



// CLIENTES
async function cargarClientes() {

  const res = await fetch(
    'http://localhost:3000/api/clientes/select',
    {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
      }
    }
  );

  const data = await res.json();

  const select =
    document.getElementById('clienteSelect');

  select.innerHTML =
    '<option value="">Seleccionar cliente</option>';

  data.forEach(c => {

    const nombre =
      `${c.persona.nombre} ${c.persona.apellido1} ${c.persona.apellido2}`;

    select.innerHTML += `
      <option value="${c.id_cliente}">
        ${nombre}
      </option>
    `;

  });

}



// ASISTENCIAS
async function cargarAsistencias() {

  const res = await fetch(
    'http://localhost:3000/api/asistencias'
  );

  const data = await res.json();

  const tabla =
    document.getElementById('tablaAsistencias');

  tabla.innerHTML = '';

  data.forEach(a => {

    const persona = a?.cliente?.persona;

    const nombre = persona
      ? `${persona.nombre} ${persona.apellido1} ${persona.apellido2}`
      : 'Cliente';

    tabla.innerHTML += `

      <tr>

        <td>${nombre}</td>

        <td>${a.fecha}</td>

        <td>${a.hora_entrada || ''}</td>

        <td>${a.hora_salida || 'Pendiente'}</td>

        <td>

          ${
            !a.hora_salida
            ?
            `
              <button
                onclick="marcarSalida('${a.id_asistencia}')"
              >
                Marcar Salida
              </button>
            `
            :
            '✔️'
          }

        </td>

      </tr>

    `;

  });

}



// MARCAR SALIDA
async function marcarSalida(id) {

  try {

    await fetch(
      `http://localhost:3000/api/asistencias/${id}`,
      {
        method: 'PUT'
      }
    );

    alert('Salida registrada 👋');

    location.reload();

  } catch (error) {

    console.log(
      'Error marcando salida:',
      error
    );

  }

}