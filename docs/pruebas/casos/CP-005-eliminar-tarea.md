# CP-005 - Eliminar una tarea

- **Código:** CP-005
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que el usuario puede eliminar una tarea de la lista.

## Precondiciones

- Existe al menos una tarea en la lista.

## Datos de entrada

- Ninguna.

## Pasos

1. Localizar una tarea en la lista.
2. Presionar el botón "Eliminar".

## Resultado esperado

- La tarea desaparece de la lista.
- El contador de tareas se decrementa en uno.
- Si no quedan tareas, se muestra el mensaje de lista vacía.

## Relaciones

- Cubre: RF-005

## Notas

- La eliminación debe persistir tras recargar la página.
