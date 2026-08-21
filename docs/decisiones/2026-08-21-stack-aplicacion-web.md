# Decisión de stack para la aplicación web

- **Fecha:** 2026-08-21
- **Estado:** aprobada
- **Responsable:** usuario + agente ai-dev

## Contexto

Se requiere elegir una tecnología para construir una aplicación web simple de administración de tareas personales, bajo el nivel PROJECT de ai-dev. El objetivo es mantener la solución lo más simple posible sin sacrificar funcionalidad ni buenas prácticas.

## Opciones consideradas

1. **A.** HTML + CSS + JavaScript vanilla + `localStorage`
2. **B.** Node.js + Express + SQLite
3. **C.** Framework frontend (React/Vue/Svelte)

## Evaluación

| Criterio | Opción A | Opción B | Opción C |
|---|---|---|---|
| Cobertura de requerimientos | Completa | Completa | Completa |
| Complejidad | Muy baja | Media | Media-alta |
| Curva de aprendizaje | Baja | Media | Media-alta |
| Infraestructura | Cualquier servidor estático | Servidor Node activo | Build + servidor estático |
| Mantenimiento | Mínimo | Mayor | Mayor |
| Costo | Cero | Cero | Cero |
| Adecuación al alcance | Alta | Sobre dimensionada | Sobre dimensionada |
| Dependencias | Ninguna | Varias | Varias |

## Decisión

Se elige la **Opción A: HTML + CSS + JavaScript vanilla con `localStorage`**.

La aplicación no necesita backend, autenticación, sincronización en red ni estado global complejo. Usar Node o un framework frontend agregaría complejidad sin aportar valor real al objetivo actual, contradiciendo el principio de no modernizar por modernizar.

## Consecuencias

- **Positivas:** rápida de implementar, fácil de probar, desplegable en cualquier hosting estático, sin dependencias.
- **Negativas:** los datos se almacenan solo en el navegador del usuario; si se limpian los datos del navegador, se pierden. Para futuras versiones con sincronización o multiusuario se deberá reconsiderar el stack.

## Notas adicionales

La decisión fue revisada y aprobada por el usuario antes de crear el proyecto.
