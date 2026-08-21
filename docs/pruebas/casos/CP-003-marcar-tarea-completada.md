# CP-003 - Marcar una tarea como completada

- **Código:** CP-003
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que el usuario puede marcar una tarea como completada y volverla a pendiente.

## Precondiciones

- Existe al menos una tarea pendiente en la lista.

## Datos de entrada

- Ninguna.

## Pasos

1. Localizar una tarea pendiente.
2. Presionar el checkbox de la tarea.
3. Presionar nuevamente el checkbox de la misma tarea.

## Resultado esperado

- Al marcar, la tarea cambia su apariencia a completada (texto tachado).
- Al desmarcar, la tarea vuelve a verse como pendiente.
- El filtro "Completadas" muestra la tarea cuando está completada.
- El filtro "Pendientes" la oculta cuando está completada.

## Relaciones

- Cubre: RF-003

## Notas

- El cambio de estado debe persistir tras recargar la página.
