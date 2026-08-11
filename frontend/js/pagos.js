document.addEventListener('DOMContentLoaded', async () => {

  await cargarClientes();
  await cargarPagos();



  // CREAR PAGO
  document.getElementById('formPago')
    .addEventListener('submit', async (e) => {

      e.preventDefault();

      const data = {

        id_cliente:
          document.getElementById('clienteSelect').value,

        monto:
          document.getElementById('monto').value,

        metodo_pago:
          document.getElementById('metodo_pago').value,

        estado:
          document.getElementById('estado').value,

        descripcion:
          document.getElementById('descripcion').value

      };

      try {

        await fetch(
          'http://localhost:3000/api/pagos',
          {

            method: 'POST',

            headers: {
              'Content-Type': 'application/json'
            },

            body: JSON.stringify(data)

          }
        );

        alert('Pago registrado 💰');

        location.reload();

      } catch (error) {

        console.log(
          'Error registrando pago:',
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



// PAGOS
async function cargarPagos() {

  const res = await fetch(
    'http://localhost:3000/api/pagos'
  );

  const data = await res.json();

  const tabla =
    document.getElementById('tablaPagos');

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

        <td>₡${p.monto}</td>

        <td>${p.metodo_pago}</td>

        <td>

          <span class="badge ${p.estado}">
            ${p.estado}
          </span>

        </td>

        <td>${p.descripcion || ''}</td>

      </tr>

    `;

  });

}