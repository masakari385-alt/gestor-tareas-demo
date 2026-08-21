# CP-006 - Filtrar tareas por estado

- **Código:** CP-006
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que los filtros "Todas", "Pendientes" y "Completadas" funcionan correctamente.

## Precondiciones

- Existen al menos dos tareas: una pendiente y una completada.

## Datos de entrada

- Ninguna.

## Pasos

1. Presionar el filtro "Pendientes".
2. Presionar el filtro "Completadas".
3. Presionar el filtro "Todas".

## Resultado esperado

- "Pendientes" muestra solo las tareas no completadas.
- "Completadas" muestra solo las tareas completadas.
- "Todas" muestra todas las tareas.
- El botón del filtro activo se resalta visualmente.
- El contador de tareas refleja la cantidad de tareas del filtro activo.

## Relaciones

- Cubre: RF-006

## Notas

- Asegurarse de que cambiar el estado de una tarea actualiza los resultados del filtro activo.
