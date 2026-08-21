# Plan de pruebas

- **Proyecto:** gestor-tareas-demo
- **Versión:** 0.1.0
- **Fecha:** 2026-08-21
- **Responsable:** usuario + agente ai-dev

## Alcance

### Incluido

Probar las funcionalidades principales de la aplicación web estática de gestión de tareas:

- Crear tareas.
- Listar tareas.
- Editar tareas.
- Eliminar tareas.
- Marcar tareas como completadas o pendientes.
- Filtrar tareas por estado.
- Persistencia de datos mediante `localStorage`.
- Comportamiento de la interfaz en navegadores modernos.

### No incluido

- Pruebas de backend (no aplica).
- Pruebas de autenticación (no aplica).
- Pruebas de seguridad avanzada.
- Pruebas de rendimiento o carga.
- Pruebas en múltiples dispositivos físicos (se valida responsive básico con DevTools).

## Funcionalidades a probar

- Creación de tareas con título obligatorio.
- Creación de tareas con descripción opcional.
- Visualización de la lista de tareas.
- Edición del título y la descripción de una tarea.
- Eliminación de una tarea.
- Cambio de estado completada/pendiente.
- Filtrado por todas, pendientes y completadas.
- Persistencia tras recargar la página.

## Tipos de prueba

- [x] Funcionales
- [x] UI
- [ ] Integración
- [ ] API
- [ ] Regresión
- [ ] Seguridad
- [ ] Rendimiento
- [ ] Otros

## Ambientes

- **DEV:** ejecución local abriendo `index.html` en un navegador moderno o sirviendo la carpeta con un servidor estático.

## Datos necesarios

- Título de tarea: `"Comprar leche"`.
- Descripción de tarea: `"Ir al supermercado antes de las 20:00"`.
- Varias tareas de ejemplo para validar listado, filtrado y persistencia.

## Criterios de entrada

- La aplicación debe cargarse sin errores en la consola del navegador.
- `localStorage` debe estar disponible y limpio, o contener datos conocidos.

## Criterios de salida

- Todos los casos de prueba definidos en `docs/pruebas/casos/` se ejecutan exitosamente.
- No se observan errores de JavaScript en la consola durante la ejecución normal.
- Los datos persisten correctamente entre recargas de página.

## Riesgos

- `localStorage` puede estar deshabilitado o lleno en el navegador del probador.
- Datos preexistentes en `localStorage` pueden interferir con los resultados esperados.
- El modo privado de algunos navegadores puede restringir `localStorage`.

## Herramientas

- Navegador web moderno (Chrome, Firefox, Edge).
- DevTools del navegador (consola y elementos).
- Servidor estático opcional: `python -m http.server 8000`.

## Estrategia de evidencias

- Las evidencias se generan bajo demanda mediante capturas de pantalla del navegador.
- No se almacenan capturas ni videos en Git por ser archivos pesados.
- Los resultados de cada ejecución se registran directamente en los casos de prueba si se requiere trazabilidad.
