<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useApplicantStore } from '@/stores/applicant';

const authStore = useAuthStore();
const appStore = useApplicantStore();
const router = useRouter();

const selectedName = ref('');
const errorMsg = ref('');

const handleLogin = () => {
    const user = appStore.users.find(
        u => u.name.toLowerCase() === selectedName.value.toLowerCase()
    );

    if (user) {
        authStore.login(user);
        router.push('/applicant');
    } else {
        errorMsg.value = "User not found. Please register first!";
    }
};
</script>

<template>
  <v-container class="fill-height">
    <v-row justify="center">
      <v-col cols="12" md="4">
        <v-card border flat class="pa-8 rounded-xl shadow-lg">
          <v-card-title class="text-h5 font-weight-bold text-center mb-6">
            Welcome Back
          </v-card-title>

          <v-text-field
            v-model="selectedName"
            label="Enter your Full Name"
            variant="outlined"
            prepend-inner-icon="mdi-account"
            :error-messages="errorMsg"
            @keyup.enter="handleLogin"
            @input="errorMsg = ''"
          ></v-text-field>

          <v-btn
            block
            color="primary"
            size="large"
            elevation="2"
            class="mt-4 text-none"
            @click="handleLogin"
          >
            Login
          </v-btn>

          <div class="text-center mt-6">
            <span class="text-grey">New here?</span>
            <v-btn to="/register" variant="text" color="secondary" class="text-none">
              Create an account
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>