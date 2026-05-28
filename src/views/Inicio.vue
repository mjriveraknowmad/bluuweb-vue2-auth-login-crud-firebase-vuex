<template>
    <div>
        <h1 class="mb-3">
            Lista Tareas
            <router-link to="/agregar" class="float-right">
                <button class="btn btn-success">Agregar Tarea</button>
            </router-link>
        </h1>


        <form @submit.prevent="buscador(texto)">
            <input type="text" placeholder="Buscar...." v-model="texto" class="form-control"
                v-on:keyup="buscador(texto)">
        </form>

        <div v-if="loading" class="text-center mt-5">
            <h3>Cargando contenido....</h3>
            <pulse-loader :loading="loading"></pulse-loader>
        </div>



        <ul class="list-group mt-5" v-if="!loading">
            <li class="list-group-item" v-for="item of arrayFiltrado" :key="item.id">
                {{ item.nombre }}

                <div class="float-right">

                    <router-link :to="{ name: 'Editar', params: { id: item.id } }" class="btn btn-warning btn-sm mr-2">
                        Editar
                    </router-link>
                    <button class="btn btn-danger btn-sm float-right" @click="eliminarTarea(item.id)">Eliminar</button>

                </div>


            </li>
        </ul>
    </div>
</template>
<script>
import PulseLoader from 'vue-spinner/src/PulseLoader.vue'

import { mapActions, mapState, mapGetters } from 'vuex'

export default {
    name: 'Inicio',
    data() {
        return {
            texto: ""
        }
    },
    created() {
        this.getTareas()
    },
    methods: {
        ...mapActions(['getTareas', 'eliminarTarea', 'buscador'])
    },
    computed: {
        ...mapState(['tareas', 'usuario', 'loading']),
        ...mapGetters(['arrayFiltrado'])
    },
    components: {
        PulseLoader
    }
}
</script>
<style scoped></style>