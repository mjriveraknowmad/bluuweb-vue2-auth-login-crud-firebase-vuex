import Vue from "vue";
import VueRouter from "vue-router";

import { auth } from "../firebase";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "inicio",
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/Inicio.vue"),
    meta: { requireAuth: true },
  },
  {
    path: "/editar/:id",
    name: "Editar",
    component: () =>
      import(/* webpackChunkName: "editar" */ "../views/Editar.vue"),
  },
  {
    path: "/agregar",
    name: "Agregar",
    component: () =>
      import(/* webpackChunkName: "agregar" */ "../views/Agregar.vue"),
  },
  {
    path: "/registro",
    name: "Registro",
    component: () =>
      import(/* webpackChunkName: "registro" */ "../views/Registro.vue"),
  },
  {
    path: "/acceso",
    name: "Acceso",
    component: () =>
      import(/* webpackChunkName: "acceso" */ "../views/Acceso.vue"),
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach((to, from, next) => {
  // Guard para rutas privadas, en base a la propiedad requireAuth que se le asigna a cada ruta, através de su objeto meta
  if (to.matched.some((record) => record.meta.requireAuth)) {
    const usuario = auth.currentUser;
    if (!usuario) {
      next({ path: "/acceso" });
    }
    next();
  } else {
    next();
  }
});

export default router;
