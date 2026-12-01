<script setup>
// Composition API: reactive() y ref() se importan solos en Nuxt (auto-imports),
// pero los importamos de forma explícita para que se vea de dónde vienen.
import { reactive, ref, watch } from 'vue'

// Objeto reactivo con todos los datos del formulario.
// Cada campo está enlazado con v-model (enlace bidireccional).
const form = reactive({
  nombre: '',
  email: '',
  edad: '',
  ciudad: '',
  tipoUsuario: '',
  terminos: false
})

// Lista de ciudades que se recorre con v-for en el <select>
const ciudades = [
  { id: 1, nombre: 'Tegucigalpa' },
  { id: 2, nombre: 'San Pedro Sula' },
  { id: 3, nombre: 'La Ceiba' },
  { id: 4, nombre: 'Choluteca' }
]

// Estado de la pantalla
const mostrarError = ref(false)   // true = mostrar "Debe aceptar los términos..."
const datosGuardados = ref(null)  // copia de los datos al presionar Guardar

// La edad solo acepta números enteros positivos:
// bloqueamos las teclas que permitirían escribir negativos o decimales
function soloNumeros(evento) {
  if (['-', '+', 'e', 'E', '.', ','].includes(evento.key)) {
    evento.preventDefault()
  }
}

// Por si se pega un valor o se baja con las flechas: si no es positivo, se borra
watch(() => form.edad, (valor) => {
  if (valor !== '' && (valor < 1 || !Number.isInteger(valor))) {
    form.edad = ''
  }
})

// Se ejecuta con @click en el botón Guardar
function guardar() {
  // Validación simple: hay que aceptar los términos
  if (!form.terminos) {
    mostrarError.value = true
    datosGuardados.value = null
    return
  }

  mostrarError.value = false
  // Guardamos una copia para que lo mostrado no cambie hasta volver a presionar Guardar
  datosGuardados.value = { ...form }
}
</script>

<template>
  <main class="contenedor">
    <h1>Registro de usuario</h1>

    <!-- Formulario a la izquierda y la información registrada a la derecha -->
    <div class="zona">
    <!-- @submit.prevent evita que la página se recargue si se presiona Enter -->
    <form class="tarjeta formulario" @submit.prevent>
      <label for="nombre">Nombre</label>
      <input id="nombre" v-model="form.nombre" type="text" placeholder="Ej. Juan Pérez">

      <label for="email">Correo electrónico</label>
      <input id="email" v-model="form.email" type="email" placeholder="Ej. juan@email.com">

      <label for="edad">Edad</label>
      <input id="edad" v-model="form.edad" type="number" min="1" step="1" placeholder="Ej. 22" @keydown="soloNumeros">

      <label for="ciudad">Ciudad</label>
      <select id="ciudad" v-model="form.ciudad">
        <option value="" disabled>Seleccione una ciudad</option>
        <!-- v-for: una opción por cada ciudad del arreglo -->
        <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.nombre">
          {{ ciudad.nombre }}
        </option>
      </select>

      <span class="etiqueta">Tipo de usuario</span>
      <div class="opciones">
        <label class="opcion">
          <input v-model="form.tipoUsuario" type="radio" name="tipoUsuario" value="Estudiante">
          Estudiante
        </label>
        <label class="opcion">
          <input v-model="form.tipoUsuario" type="radio" name="tipoUsuario" value="Profesional">
          Profesional
        </label>
      </div>

      <label class="opcion terminos">
        <input v-model="form.terminos" type="checkbox">
        Acepto los términos y condiciones
      </label>

      <!-- Evento @click que llama a la función guardar -->
      <button type="button" class="boton" @click="guardar">Guardar</button>

      <!-- v-if: el mensaje solo aparece si no se aceptaron los términos -->
      <p v-if="mostrarError" class="error">Debe aceptar los términos para continuar</p>
    </form>

    <!-- v-if: los datos solo aparecen después de guardar correctamente -->
    <section v-if="datosGuardados" class="tarjeta resultado">
      <h2>Información registrada</h2>
      <p><strong>Nombre:</strong> {{ datosGuardados.nombre }}</p>
      <p><strong>Correo:</strong> {{ datosGuardados.email }}</p>
      <p><strong>Edad:</strong> {{ datosGuardados.edad }}</p>
      <p><strong>Ciudad:</strong> {{ datosGuardados.ciudad }}</p>
      <p><strong>Tipo de usuario:</strong> {{ datosGuardados.tipoUsuario }}</p>
      <p><strong>Aceptó términos:</strong> {{ datosGuardados.terminos ? 'Sí' : 'No' }}</p>
    </section>
    </div>
  </main>
</template>

<style scoped>
.contenedor {
  max-width: 1000px;
  margin: 40px auto;
  padding: 0 16px;
}

h1 {
  color: var(--morado-oscuro);
  text-align: center;
  font-size: 42px;
}

.tarjeta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #fff;
  border: 1px solid var(--borde);
  border-radius: 12px;
  padding: 24px;
}

label,
.etiqueta {
  font-weight: 600;
  font-size: 18px;
  margin-top: 8px;
}

input[type='text'],
input[type='email'],
input[type='number'],
select {
  padding: 10px;
  border: 1px solid var(--borde);
  border-radius: 8px;
  font-size: 17px;
}

input:focus,
select:focus {
  outline: 2px solid var(--morado);
  border-color: var(--morado);
}

.opciones {
  display: flex;
  gap: 24px;
}

.opcion {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: normal;
  font-size: 17px;
}

.terminos {
  margin-top: 12px;
}

.boton {
  margin-top: 16px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: var(--morado);
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
}

.boton:hover {
  background: var(--morado-oscuro);
}

.error {
  font-size: 17px;
  color: var(--error);
  font-weight: 600;
  margin: 8px 0 0;
}

.zona {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  flex-wrap: wrap; /* en pantallas pequeñas la información baja debajo del formulario */
}

.formulario {
  width: 100%;
  max-width: 488px;
}

.resultado {
  width: 100%;
  max-width: 450px;
  padding: 28px;
}

.resultado h2 {
  margin: 0 0 14px;
  color: var(--morado-oscuro);
  font-size: 24px;
}

.resultado p {
  font-size: 18px;
  margin: 10px 0;
}
</style>
