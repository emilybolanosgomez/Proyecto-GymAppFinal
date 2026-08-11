# Mejoras aplicadas al proyecto GymApp

Este documento resume todos los cambios realizados sobre el proyecto original,
organizados por el criterio que atienden.

---

## 🐛 Bugs reales encontrados y corregidos

1. **El modo claro/oscuro no funcionaba en absoluto.**
   `js/theme.js` agregaba la clase `dark-mode` al `<body>`, pero
   `css/style.css` tenía las variables del tema oscuro puestas por
   defecto en `:root`, y un bloque `:root.light-theme` (el que en teoría
   debía dar el tema claro) que **ninguna parte del código activaba
   nunca**. Además había un segundo bloque `body.dark-mode { ... }` con
   colores fijos (no variables) que pisaba estilos de componentes que ni
   siquiera existían con esos nombres de clase (`.btn-ghost`, `.btn-secondary`)
   en el resto de la hoja de estilos. Resultado: el botón de tema
   cambiaba el texto ("🌙 Oscuro" / "☀️ Claro") pero la apariencia de la
   página casi no cambiaba.
   **Solución:** se reescribió el sistema de theming usando únicamente
   variables CSS. `:root` ahora define el tema claro por defecto y
   `body.dark-mode` sobreescribe esas mismas variables. Como el resto del
   CSS ya usaba `var(--bg-card)`, `var(--text-primary)`, etc., con esto
   basta para que **todo el sitio** cambie de tema correctamente.

2. **Texto de markdown (` ``` `) pegado literalmente en el HTML.**
   `frontend/pages/dashboard.html` y `frontend/pages/cliente-dashboard.html`
   tenían líneas sueltas con ` ``` ` que se renderizaban como texto visible
   en el navegador. Se eliminaron.

3. **El registro de clientes no validaba nada.**
   `backend/src/routes/authRoutes.js` tenía su propia lógica de
   `/register` (duplicada de `authController.js`, que de hecho nunca se
   usa) sin ninguna validación: no revisaba formato de correo, longitud
   de contraseña, ni si el correo/cédula ya existían. Esto permitía
   crear usuarios duplicados o con datos vacíos, y solo fallaría —de
   forma confusa— si la base de datos tenía una restricción `UNIQUE`.
   **Solución:** se agregaron validaciones de campos obligatorios,
   formato de correo, formato de cédula (9–12 dígitos), longitud mínima
   de contraseña (8) y verificación explícita de correo/cédula
   duplicados antes de insertar, con mensajes de error claros.

4. **No existía función "Editar" para clientes**, a pesar de que el
   backend ya tenía un endpoint `updateClient`. Ese endpoint, además,
   **no actualizaba los datos personales** (nombre, correo, teléfono),
   solo peso/altura/objetivo — es decir, aunque hubiera existido un
   botón de editar en el frontend, no habría podido cambiar el nombre o
   el correo de un cliente.
   **Solución:** se implementó edición completa (frontend + backend).

5. **`.language-toggle` no tenía ningún estilo CSS** — el botón de
   cambio de idioma se veía sin diseño (heredaba estilos de botón por
   defecto del navegador).

---

## ✅ Funcionalidades obligatorias

### Modo claro / oscuro
- Sistema de variables CSS corregido (ver bug #1). Ahora se aplica de
  forma consistente en toda la app: sidebar, tarjetas, tablas, modales,
  formularios, badges, toasts.
- Persistencia en `localStorage` (ya existía en `theme.js`, se mantuvo).

### Internacionalización Español/Inglés
- Se agregaron ~90 claves nuevas de traducción (ES/EN) en `js/i18n.js`
  para toda la sección de Clientes: formulario de alta, modal de
  edición, columnas de la tabla, filtros, mensajes de éxito/error,
  validaciones y confirmaciones.
- `clientes.html` ahora incluye `i18n.js` y `theme.js` (antes no los
  cargaba en absoluto, así que ni el tema ni el idioma funcionaban en
  esa página) y usa atributos `data-i18n` / `data-i18n-placeholder` en
  todos los textos.
- Los textos que se generan dinámicamente por JavaScript (badges de
  estado y de membresía, botones "Editar"/"Eliminar", mensajes de
  paginación) también se traducen, y se vuelven a pintar automáticamente
  si el usuario cambia de idioma sin recargar la página (evento
  `languageChanged`).

### Filtros, búsqueda y paginación
- Se mantuvo y se pulió la búsqueda (ahora con *debounce* de 250 ms para
  no re-filtrar en cada tecla) por nombre, apellidos, cédula, correo y
  teléfono, el filtro por estado y la paginación de 5 en 5.
- Se agregó una columna de **Membresía** con badge de color (ver más
  abajo) que también se puede usar como referencia visual además del
  filtro de estado del cliente.

### Responsive
- Se revisó y mantuvo el diseño responsive existente (tabla con scroll
  horizontal, formulario en columnas que colapsan en móvil, paginación
  centrada en pantallas pequeñas) y se ajustó el nuevo modal de edición
  para verse bien en móvil (`max-height: 90vh`, ancho fluido,
  `form-grid-2` que colapsa a una columna bajo 560px).

---

## ✅ Calidad general del sistema

### Loading states
- La tabla de clientes muestra un spinner + texto "Cargando..." mientras
  llega la respuesta del servidor, en vez de aparecer vacía.
- Los botones de crear, editar y eliminar muestran un spinner y se
  deshabilitan mientras la petición está en curso, evitando doble envío.

### Validaciones
- **Frontend:** validación en vivo del formulario de alta y del de
  edición (nombre y apellido obligatorios, correo con formato válido,
  cédula de 9–12 dígitos, teléfono de al menos 8 dígitos, contraseña de
  mínimo 8 caracteres), con mensaje de error debajo de cada campo y
  borde rojo en el input.
- **Backend:** las mismas reglas se validan también en el servidor
  (`authRoutes.js` para el registro, `clientController.js` para la
  edición), porque la validación del cliente nunca debe ser la única
  línea de defensa.

### Mensajes de error
- Se reemplazaron **todos** los `alert()` y `confirm()` nativos del
  módulo de clientes por:
  - un sistema de **toasts** (notificaciones flotantes, con variantes de
    éxito/error/advertencia) para mensajes de resultado, y
  - un **modal de confirmación** propio para eliminar un cliente, en vez
    del `confirm()` del navegador.
- Los mensajes de error que vienen del backend (por ejemplo "ya existe
  un usuario con ese correo") se muestran tal cual en el toast, en vez
  de un mensaje genérico.

### Alertas de membresía
- El backend (`getClients` / `getClientById`) ahora calcula, para cada
  cliente, el estado de su membresía más reciente comparando
  `fecha_fin` con la fecha actual:
  - **Sin membresía** — el cliente no tiene ninguna membresía registrada.
  - **Vencida** — la fecha de fin ya pasó.
  - **Vence pronto** — quedan 7 días o menos (se muestra cuántos).
  - **Al día** — todo en orden.
- Esto se muestra como un badge de color en la columna "Membresía" de la
  tabla de clientes, dando visibilidad inmediata a qué clientes hay que
  contactar para renovar.

### Experiencia de usuario
- Botón de editar junto al de eliminar en cada fila.
- El modal de edición se pre-llena con los datos actuales del cliente.
- Foco visual (borde de color) en los campos al hacer clic.
- Transiciones suaves al abrir modales y al cambiar de tema.

---

## ✅ Gestión de clientes (CRUD completo)

| Acción | Antes | Ahora |
|---|---|---|
| Crear | ✅ (sin validaciones) | ✅ con validaciones cliente + servidor |
| Leer / listar | ✅ | ✅ (+ datos de membresía) |
| Leer uno | ❌ no existía endpoint | ✅ `GET /api/clientes/:id` |
| Actualizar | ⚠️ solo actualizaba peso/altura/objetivo | ✅ actualiza también nombre, apellidos, teléfono, correo, dirección — con validaciones |
| Eliminar | ✅ (con `confirm()` nativo) | ✅ con modal de confirmación propio |

### Backend (`clientController.js`)
- `getClients`: ahora trae también los datos de `membresia` relacionada
  y calcula la alerta.
- `getClientById`: nuevo, para poblar el modal de edición.
- `updateClient`: separa correctamente la actualización entre la tabla
  `persona` (datos personales) y `cliente` (peso, altura, objetivo,
  estado), valida formato de correo y estado, y maneja el caso de
  correo duplicado con un mensaje claro.
- `deleteClient`: valida que el cliente exista antes de intentar
  borrarlo, para dar un 404 claro en vez de un error genérico.

### Frontend (`clientes.js` / `clientes.html`)
- Modal de edición con todos los campos relevantes (persona + cliente).
- Modal de confirmación de borrado.
- Manejo centralizado de peticiones (`apiFetch`) que redirige a login
  si el token expiró (401) y normaliza los mensajes de error.

---

## Archivos modificados

```
frontend/css/style.css              — sistema de tema reescrito + componentes nuevos (toasts, modal, spinner, badges)
frontend/js/i18n.js                 — ~90 claves nuevas ES/EN
frontend/js/clientes.js             — reescrito completo
frontend/pages/clientes.html        — reescrito completo (modal editar, modal confirmar, toasts, sidebar con tema/idioma)
frontend/pages/dashboard.html       — limpieza de fences de markdown rotos
frontend/pages/cliente-dashboard.html — limpieza de fences de markdown rotos
backend/src/controllers/clientController.js — CRUD completo + alerta de membresía
backend/src/routes/clientRoutes.js  — nueva ruta GET /:id
backend/src/routes/authRoutes.js    — validaciones + verificación de duplicados en registro/login
```

## Qué NO se tocó (fuera del alcance pedido)

No se modificaron las páginas de Entrenadores, Rutinas, Asistencias,
Pagos ni Progreso — el pedido se enfocó en clientes, calidad general y
las funcionalidades obligatorias, que ya aplican de forma global
(tema/idioma) gracias a los cambios en `style.css` e `i18n.js`. Si
quieres que se repliquen las mismas mejoras (validaciones, toasts,
loading states) en esos otros módulos, dímelo y seguimos con ellos.
