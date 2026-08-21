# Plan inicial: gestor-tareas-demo

- **Fecha:** 2026-08-21
- **Estado:** aprobado
- **Responsable:** usuario + agente ai-dev

## Objetivo

Implementar una aplicación web simple que permita administrar tareas personales: crear, listar, editar, eliminar, marcar como completadas y filtrar por estado. Los datos deben persistir entre sesiones del navegador.

## Alcance

### Incluido

- Interfaz web con HTML semántico.
- Estilos CSS básicos y responsive.
- Lógica en JavaScript vanilla.
- CRUD de tareas en memoria y persistencia en `localStorage`.
- Filtrado por estado: todas, pendientes, completadas.
- Pruebas manuales en navegador.

### No incluido

- Backend, base de datos remota o API.
- Autenticación de usuarios.
- Sincronización entre dispositivos.
- Pruebas automatizadas complejas (se evaluarán en una siguiente iteración si es necesario).

## Tareas

1. Crear `index.html` con la estructura semántica de la aplicación.
2. Crear `css/styles.css` con estilos básicos y responsive.
3. Crear `js/app.js` con el modelo de datos y funciones:
   - Agregar tarea.
   - Listar tareas.
   - Editar tarea.
   - Eliminar tarea.
   - Marcar/desmarcar como completada.
   - Filtrar por estado.
   - Persistir y recuperar desde `localStorage`.
4. Ejecutar pruebas manuales: crear, editar, eliminar, marcar, filtrar y recargar la página.
5. Revisar que no haya errores en consola ni secretos en el código.
6. Preparar commit con `/guardar`.

## Dependencias

- Ninguna externa. Solo navegador moderno.

## Criterios de aceptación

- [ ] Se puede crear una tarea con título obligatorio.
- [ ] Se puede editar el título y la descripción de una tarea existente.
- [ ] Se puede eliminar una tarea.
- [ ] Se puede marcar una tarea como completada y volverla a pendiente.
- [ ] Se puede filtrar la lista por todas, pendientes o completadas.
- [ ] Las tareas persisten después de recargar la página.
- [ ] No se observan errores en la consola del navegador durante el uso normal.

## Riesgos

- Los datos de `localStorage` se pierden si el usuario limpia los datos del navegador. Este riesgo es aceptable para el alcance actual.
- Si el proyecto crece hacia multiusuario o sincronización, será necesario migrar a un backend y base de datos.

## Notas

- Se decidió utilizar JavaScript vanilla para mantener la simplicidad. Ver `docs/decisiones/2026-08-21-stack-aplicacion-web.md`.
- La documentación se mantendrá proporcional al nivel PROJECT; no se crearán carpetas vacías.
