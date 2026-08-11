document.addEventListener('DOMContentLoaded', async () => {

  await cargarClientes();
  await cargarProgreso();

  // GUARDAR PROGRESO
  document.getElementById('formProgreso')
    .addEventListener('submit', async (e) => {

      e.preventDefault();

      const data = {

        id_cliente:
          document.getElementById('clienteSelect').value,

        peso:
          document.getElementById('peso').value,

        medida_brazo:
          document.getElementById('medida_brazo').value,

        medida_espalda:
          document.getElementById('medida_espalda').value,

        medida_cintura:
          document.getElementById('medida_cintura').value,

        medida_cadera:
          document.getElementById('medida_cadera').value,

        medida_muslo:
          document.getElementById('medida_muslo').value,

        medida_gluteo:
          document.getElementById('medida_gluteo').value,

        medida_pantorrilla:
          document.getElementById('medida_pantorrilla').value,

        observaciones:
          document.getElementById('observaciones').value

      };

      try {

        await fetch(
          'http://localhost:3000/api/progreso',
          {
            method: 'POST',

            headers: {
              'Content-Type': 'application/json'
            },

            body: JSON.stringify(data)
          }
        );

        alert('Progreso guardado');

        location.reload();

      } catch (error) {

        console.log('Error guardando progreso:', error);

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


// PROGRESO
async function cargarProgreso() {

  const res = await fetch(
    'http://localhost:3000/api/progreso'
  );

  const data = await res.json();

  const tabla =
    document.getElementById('tablaProgreso');

  tabla.innerHTML = '';

  data.forEach(p => {

    const persona = p?.cliente?.persona;

    const nombre = persona
      ? `${persona.nombre} ${persona.apellido1} ${persona.apellido2}`
      : 'Cliente';

    tabla.innerHTML += `

      <tr>

        <td>${nombre}</td>

        <td>${p.fecha}</td>

        <td>${p.peso || ''} kg</td>

        <td>${p.medida_cintura || ''}</td>

        <td>${p.medida_brazo || ''}</td>

        <td>${p.medida_muslo || ''}</td>

        <td>${p.observaciones || ''}</td>

      </tr>

    `;

  });

}