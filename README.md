# gestor-tareas-demo

Aplicación web simple para administrar tareas personales.

## Nivel

PROJECT

## Tecnología

HTML, CSS y JavaScript vanilla con persistencia en `localStorage`.

## Requisitos

- Navegador web moderno.

## Instalación

No requiere instalación. Abrir `index.html` en un navegador o servir la carpeta con cualquier servidor estático.

## Ejecución

```bash
# Opción 1: abrir directamente
start index.html

# Opción 2: servidor estático con Python
python -m http.server 8000
```

## Pruebas

```bash
# Pruebas manuales mediante navegador.
# Pruebas automatizadas: por definir según evolución del proyecto.
```

## Estructura

```
.
├── README.md
├── METODOLOGIA.md
├── .gitignore
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

La carpeta `docs/` se crea bajo demanda cuando existen decisiones, planes o resúmenes que justifiquen persistir contexto.

## Variables de entorno

No aplica. No se utilizan secretos ni variables de entorno.

## Decisiones

Las decisiones importantes se documentan en `docs/decisiones/`.
