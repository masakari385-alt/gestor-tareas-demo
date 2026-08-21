# CP-001 - Crear una tarea

- **Código:** CP-001
- **Tipo:** funcional
- **Estado:** activo
- **Automatizado:** no

## Objetivo

Comprobar que el usuario puede crear una tarea con título obligatorio y descripción opcional.

## Precondiciones

- La aplicación está cargada en el navegador.
- El formulario de nueva tarea es visible.

## Datos de entrada

- Título: `"Comprar leche"`
- Descripción: `"Ir al supermercado"`

## Pasos

1. Escribir `"Comprar leche"` en el campo de título.
2. Escribir `"Ir al supermercado"` en el campo de descripción.
3. Presionar el botón "Agregar" o la tecla `Enter`.

## Resultado esperado

- La nueva tarea aparece en la lista.
- El contador de tareas se incrementa en uno.
- Los campos del formulario se limpian.

## Relaciones

- Cubre: RF-001

## Notas

- Validar que no se permite crear una tarea con título vacío o solo espacios.
