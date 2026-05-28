<template>
  <div class="container mt-5">
    <div>
      <template v-if="!existeUsuario">
        <router-link to="/registro" class="mr-2 btn btn-link">Registro</router-link> |
        <router-link to="/acceso" class="mr-2 btn btn-link">Acceso</router-link>
      </template>
      <template v-else>
        <router-link to="/" v-if="existeUsuario">Inicio</router-link>
        <div class="float-right">
          <span class="mr-2">{{ usuario.email }}</span>
          <button @click="cerrarSesion" v-if="existeUsuario" class="mr-2 btn btn-link">Cerrar Sesion</button>
        </div>
      </template>
    </div>
    <div class="mt-5">
      <router-view />
    </div>
  </div>
</template>


<script>
import { mapActions, mapGetters, mapState } from 'vuex'
export default {
  data() {
    return {

    }
  },
  methods: {
    ...mapActions(['cerrarSesion'])
  },
  computed: {
    ...mapGetters(['existeUsuario']),
    ...mapState([ 'usuario']),
  }
}
</script>
