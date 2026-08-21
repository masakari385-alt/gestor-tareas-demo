# CP-007 - Persistencia de tareas en localStorage

- **Código:** CP-007
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que las tareas se almacenan en `localStorage` y se recuperan al recargar la página.

## Precondiciones

- `localStorage` está disponible en el navegador.
- La aplicación está cargada.

## Datos de entrada

- Título: `"Tarea persistente"`
- Descripción: `"Debe permanecer tras recargar"`

## Pasos

1. Crear una tarea con los datos de entrada.
2. Marcar la tarea como completada.
3. Recargar la página con `F5`.
4. Verificar que la tarea sigue en la lista con el estado correcto.
5. Abrir DevTools, pestaña Aplicación/Almacenamiento, y verificar la clave `gestor-tareas:tareas`.

## Resultado esperado

- La tarea y su estado se mantienen después de recargar.
- En `localStorage` existe una clave `gestor-tareas:tareas` con un arreglo JSON que incluye la tarea.

## Relaciones

- Cubre: RF-007

## Notas

- Si el navegador está en modo privado, `localStorage` puede no persistir entre sesiones, pero sí durante la misma sesión.
