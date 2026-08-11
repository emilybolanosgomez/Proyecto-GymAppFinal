document.addEventListener('DOMContentLoaded', async () => {

  const usuario = JSON.parse(
    localStorage.getItem('usuario')
  );


  // SALUDO
  document.getElementById('saludo')
    .innerText =
    `Bienvenido ${usuario.nombre} 💪`;




  // CLIENTES
  try {

    const clientesRes = await fetch(
      'http://localhost:3000/api/clientes'
    );

    const clientes =
      await clientesRes.json();

    document.getElementById(
      'totalClientes'
    ).innerText = clientes.length;

  } catch (error) {

    console.log(error);

  }



  // RUTINAS
  try {

    const rutinasRes = await fetch(
      'http://localhost:3000/api/rutinas'
    );

    const rutinas =
      await rutinasRes.json();

    document.getElementById(
      'totalRutinas'
    ).innerText = rutinas.length;

  } catch (error) {

    console.log(error);

  }



  // ASISTENCIAS
  try {

    const asistenciasRes = await fetch(
      'http://localhost:3000/api/asistencias'
    );

    const asistencias =
      await asistenciasRes.json();

    document.getElementById(
      'totalAsistencias'
    ).innerText =
      asistencias.length;

  } catch (error) {

    console.log(error);

  }



  // PROGRESO
  try {

    const progresoRes = await fetch(
      'http://localhost:3000/api/progreso'
    );

    const progreso =
      await progresoRes.json();

    document.getElementById(
      'totalProgresos'
    ).innerText =
      progreso.length;

  } catch (error) {

    console.log(error);

  }

});