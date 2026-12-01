# Formulario de registro con Nuxt 3

Página web hecha con **Nuxt 3** que captura los datos de un formulario de registro con `v-model`
y, al presionar **Guardar**, los muestra a la derecha del formulario.

## Cómo correrlo

Necesitas **Node.js 20.19 o superior** (o 22.12+).

```bash
npm install
npm run dev
```

Abre http://localhost:3000/registro (la página de inicio `/` también te lleva ahí).

Otros comandos: `npm run build` (genera la versión final en `.output/`) y `npm run preview` (la sirve).

## Estructura

```
nuxt-registro/
├── app.vue               # Raíz: <NuxtPage /> muestra la página según la URL
├── nuxt.config.ts        # Configuración de Nuxt (título, CSS global)
├── package.json
├── assets/css/main.css   # Colores y estilos generales
└── pages/
    ├── index.vue         # Redirige a /registro
    └── registro.vue      # El formulario (lo que pide la actividad)
```

En Nuxt, cada archivo dentro de `pages/` se convierte en una ruta automáticamente:
`pages/registro.vue` es la dirección `/registro`.

## Cómo se cumple cada requisito

| Requisito | Dónde y cómo (en `pages/registro.vue`) |
|---|---|
| **Nuxt 3** | Proyecto con `nuxt` 3.21 y la página en `pages/registro.vue`. |
| **Composition API** | Todo está en `<script setup>`. |
| **`reactive()`** | `const form = reactive({ nombre, email, edad, ciudad, tipoUsuario, terminos })`, igual al del enunciado. |
| **`v-model`** | En los 6 campos: nombre, correo, edad, ciudad (select), tipo de usuario (2 radios) y términos (checkbox). |
| **`v-for`** | Las opciones del select salen del arreglo `ciudades` con `v-for="ciudad in ciudades" :key="ciudad.id"`. |
| **`v-if`** | El mensaje de error y el bloque "Información registrada" solo aparecen cuando corresponde. |
| **Eventos (`@click`)** | El botón Guardar tiene `@click="guardar"`. |
| **Validación** | Si no se marcó "Acepto los términos", sale en rojo: *Debe aceptar los términos para continuar*. |

## Decisiones

- **El punto 6 del enunciado está cortado** ("al hacer clic:"). Lo interpretamos así: al hacer clic en
  Guardar se revisan los términos; si no están aceptados sale el mensaje de error, y si sí, se muestra
  la información capturada con el mismo formato del ejemplo (Nombre, Correo, Edad, Ciudad, Tipo de
  usuario, Aceptó términos: Sí).
- **Se muestra una copia de los datos** del momento en que se presionó Guardar. Así la información
  mostrada no cambia mientras escribes; para actualizarla se vuelve a presionar Guardar.
- **Se valida el checkbox de términos**, que es lo que pide la actividad.
- **La edad solo acepta números enteros positivos**: no deja escribir `-`, `+`, `e` ni decimales, y si se pega un valor menor que 1 el campo se borra.
- Si después de guardar desmarcas los términos y presionas Guardar otra vez, se oculta la información
  y vuelve a salir el mensaje de error.
