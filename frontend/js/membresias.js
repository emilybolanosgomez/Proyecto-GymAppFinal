document.addEventListener('DOMContentLoaded', async () => {

  // 🔥 cargar todo al abrir la página
  await cargarClientes();
  await cargarMembresias();


  // CREAR MEMBRESÍA
  document.getElementById('formMembresia').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
      id_cliente: document.getElementById('clienteSelect').value,
      nombre: document.getElementById('nombre').value,
      tipo: document.getElementById('tipo').value,
      duracion: document.getElementById('duracion').value,
      fecha_inicio: document.getElementById('fecha_inicio').value,
      fecha_fin: document.getElementById('fecha_fin').value,
      precio: document.getElementById('precio').value
    };

    try {

      await fetch('http://localhost:3000/api/membresias', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify(data)
      });

      alert('Membresía creada correctamente 💪');

      location.reload();

    } catch (error) {
      console.log('Error creando membresía:', error);
    }

  });

});



// CARGAR CLIENTES (DROPDOWN)
async function cargarClientes() {

  try {

    const res = await fetch('http://localhost:3000/api/clientes/select', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
      }
    });
    const data = await res.json();

    if (!res.ok || !Array.isArray(data)) {
      throw new Error(data?.error || 'No se pudieron cargar los clientes');
    }

    const select = document.getElementById('clienteSelect');

    select.innerHTML = '<option value="">Seleccionar cliente</option>';

    data.forEach(c => {

      const nombre = `${c.persona.nombre} ${c.persona.apellido1} ${c.persona.apellido2}`;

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



// CARGAR MEMBRESÍAS
async function cargarMembresias() {

  try {

    const res = await fetch('http://localhost:3000/api/membresias');
    const data = await res.json();

    const tabla = document.getElementById('tablaMembresias');

    tabla.innerHTML = '';

    data.forEach(m => {

      const persona = m?.cliente?.persona;

      const nombreCompleto = persona
        ? `${persona.nombre} ${persona.apellido1} ${persona.apellido2}`.trim()
        : 'Sin cliente';

      tabla.innerHTML += `
        <tr>
          <td>${nombreCompleto}</td>
          <td>${m.nombre}</td>
          <td>${m.tipo}</td>
          <td>
            <span class="badge ${m.estado}">
              ${m.estado}
            </span>
          </td>
          <td>${m.fecha_fin}</td>
        </tr>
      `;

    });

  } catch (error) {
    console.log('Error cargando membresías:', error);
  }

}