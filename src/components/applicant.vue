<script setup>
import { useApplicantStore } from '@/stores/applicant';
import { useAdminStore } from '@/stores/admin';
import {getStatus,statusColor} from '../utils/statusFormat'

const appStore = useApplicantStore()
const adminStore = useAdminStore()


const checkIfApplied = (jobId)=>{
    return appStore.userApplications.some(item=> item.id == jobId)
}


// const getStatus = (jobId) =>{
//     const application =  appStore.myApplications.find(item=> item.id == jobId)
//     return application ? application.status : null
// }

// const statusColor = (jobId) =>{
//     const status = getStatus(jobId)

//     const colors = {
//         approved:'success',
//         pending:'warning',
//         rejected:'error'
//     }

//     return colors[status]||'grey'
// }
</script>

<template>
  <v-container>
    <v-row class="mb-5">
      <v-col class="d-flex justify-space-between align-center">
        <h1 class="text-h4 font-weight-bold">Available Jobs</h1>
        <v-chip color="secondary" variant="outlined">
          Applications: {{ appStore.applicationCount }}
        </v-chip>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="job in adminStore.allJobs" :key="job.id" cols="12" md="6">
        <v-card border flat class="rounded-lg pa-4">
          <div class="d-flex justify-space-between">
            <div>
              <v-card-title class="pa-0">{{ job.title }}</v-card-title>
              <v-card-subtitle class="pa-0">Job ID: {{ job.id }}</v-card-subtitle>
            </div>

            <v-chip 
              v-if="checkIfApplied(job.id)" 
              :color="statusColor(getStatus(appStore.myApplications,job.id))"
              size="small"
              class="text-uppercase"
            >
              {{ getStatus(appStore.userApplications,job.id) }}
            </v-chip>
          </div>

          <v-divider class="my-4"></v-divider>

          <v-alert
            v-if="getStatus(appStore.userApplications,job.id) === 'approved'"
            type="success"
            variant="tonal"
            icon="mdi-calendar-check"
            class="mb-4"
          >
            <strong>Get ready for interview!</strong>
          </v-alert>

          <v-alert
            v-if="getStatus(appStore.userApplications,job.id) === 'rejected'"
            type="error"
            variant="tonal"
            icon="mdi-calendar-remove"
            class="mb-4"
          >
            <strong>Good luck for your future endeavours </strong>
          </v-alert>

          <v-card-actions class="pa-0">
            <v-btn
              block
              :color="checkIfApplied(job.id) ? 'grey-lighten-1' : 'primary'"
              :variant="checkIfApplied(job.id) ? 'flat' : 'elevated'"
              :disabled="checkIfApplied(job.id)"
              @click="appStore.applyJob(job)"
            >
              {{ checkIfApplied(job.id) ? 'Applied' : 'Apply for this Job' }}
            </v-btn>
          </v-card-actions>
          
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>

</style>