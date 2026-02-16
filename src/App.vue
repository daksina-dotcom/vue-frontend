<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useAuthStore } from "@/stores/authStore";
import { useApplicantStore } from "@/stores/applicant";

const authStore = useAuthStore();
const appStore = useApplicantStore();
</script>

<template>
  <v-app>
    <v-app-bar color="primary" flat>
      <v-container class="d-flex align-center">
        <v-btn to="/applicant" variant="text">Jobs</v-btn>
        <v-btn to="/admin" variant="text" :disabled="authStore.currentUser"
          >Admin</v-btn
        >
        <v-spacer></v-spacer>

        <div v-if="!authStore.currentUser">
          <v-btn to="/login" variant="text">Login</v-btn>
          <v-btn to="/register" color="secondary" variant="flat" class="ms-2"
            >Register</v-btn
          >
        </div>

        <div v-else class="d-flex align-center">
          <span class="text-subtitle-2 me-4"
            >Hello, {{ authStore.currentUser.name }}</span
          >
          <v-btn variant="outlined" size="small" @click="authStore.logout"
            >Logout</v-btn
          >
        </div>
      </v-container>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<style>
/* Global resets to ensure Vuetify takes full control */
#app {
  max-width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  display: block !important;
}

body {
  display: block !important;
  place-items: initial !important;
}
</style>
