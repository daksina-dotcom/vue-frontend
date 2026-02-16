<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

const authStore = useAuthStore();
const router = useRouter();

const name = ref('');
const error = ref('');

const handleRegister = () => {
    if (name.value.trim().length < 3) {
        error.value = "Name must be at least 3 characters long";
        return;
    }
    authStore.register(name.value);
    alert('Redirecting to login')
    router.push('/login');
};
</script>

<template>
  <v-container class="fill-height">
    <v-row justify="center">
      <v-col cols="12" md="4">
        <v-card border flat class="pa-6 rounded-lg">
          <v-card-title class="text-h5 text-center mb-4">Create Account</v-card-title>
          
          <v-text-field
            v-model="name"
            label="Full Name"
            variant="outlined"
            placeholder="Enter your name"
            :error-messages="error"
            @input="error = ''"
            @keyup.enter="handleRegister"
          ></v-text-field>

          <v-btn
            block
            color="primary"
            size="large"
            class="mt-4"
            @click="handleRegister"
          >
            Sign Up
          </v-btn>
          
          <v-btn 
            block 
            variant="text" 
            class="mt-2 text-none"
            to="/login"
          >
            Already have an account? Login
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>