<script setup>
import { useRouter } from 'vue-router';
import { useAdminStore } from '@/stores/admin';
import { ref } from 'vue';

const adminStore = useAdminStore()
const router = useRouter()

const newJobTitle = ref('')
const errorMsg = ref('')

const handlePostJob = ()=>{
    if(newJobTitle.value && newJobTitle.value.trim()!== ''){
            adminStore.addJob(newJobTitle.value)

    router.push('/admin')
        
    }else{
        errorMsg.value = "Please enter a title!"
        return
    }


}
</script>

<template>
  <v-container class="fill-height">
    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-card border flat class="pa-8 rounded-xl">
          <v-card-title class="text-h5 font-weight-bold px-0 mb-4">
            Post a New Opening
          </v-card-title>
          
          <v-text-field
            v-model="newJobTitle"
            label="Job Position Title"
            placeholder="e.g. Senior Vue Developer"
            variant="outlined"
            prepend-inner-icon="mdi-briefcase-plus"
            :error-messages="errorMsg"
            @input="errorMsg = ''"
          ></v-text-field>

          <v-card-actions class="px-0 mt-4">
            <v-btn 
              variant="text" 
              color="grey" 
              @click="router.push('/admin')"
            >
              Cancel
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn 
              color="primary" 
              elevation="2" 
              min-width="150"
              @click="handlePostJob"
            >
              Publish Job
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>