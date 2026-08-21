# CP-004 - Editar una tarea

- **Código:** CP-004
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que el usuario puede editar el título y la descripción de una tarea existente.

## Precondiciones

- Existe al menos una tarea en la lista.

## Datos de entrada

- Nuevo título: `"Comprar leche descremada"`
- Nueva descripción: `"Antes del viernes"`

## Pasos

1. Presionar el botón "Editar" de una tarea existente.
2. Modificar el título y la descripción.
3. Presionar el botón "Guardar".
4. Presionar nuevamente "Editar" y luego "Cancelar".

## Resultado esperado

- Al guardar, la tarea muestra los nuevos valores.
- Al cancelar, la tarea conserva sus valores anteriores sin modificaciones.
- No se permite guardar un título vacío.

## Relaciones

- Cubre: RF-004

## Notas

- Verificar que la edición se refleja correctamente en los diferentes filtros.
