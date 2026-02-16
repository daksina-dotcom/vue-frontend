<script setup>
import { useAdminStore } from '@/stores/admin';
import { updateStatus,statusColor } from '@/utils/statusFormat';

const adminStore = useAdminStore()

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
    <v-row align="center" class="mb-6">
      <v-col>
        <h2 class="text-h4 font-weight-bold">Job Postings & Applicants</h2>
      </v-col>
      <v-col class="text-right">
        <v-btn color="primary" prepend-icon="mdi-plus" to="/admin/postJob"   >
          Post New Job
        </v-btn>
      </v-col>
    </v-row>
    
    <v-expansion-panels variant="accordion">
      <v-expansion-panel v-for="job in adminStore.allJobs" :key="job.id">
        
        <v-expansion-panel-title>
          <div class="d-flex justify-space-between w-100 align-center">
            <span>{{ job.title }}</span>
            <v-chip size="small" color="primary" class="me-4">
              {{ adminStore.getJobCount(job.id) }} Applicants
            </v-chip>
          </div>
        </v-expansion-panel-title>

        <v-expansion-panel-text>
          <v-list v-if="adminStore.getApplicants(job.id).length > 0">
            <v-list-item v-for="applicant in adminStore.getApplicants(job.id)" :key="applicant.userId">
              <div class="d-flex align-center justify-space-between w-100">
                
                <div>
                  <v-list-item-title class="font-weight-bold">
                    {{ applicant.userName }}
                  </v-list-item-title>
                  <v-chip :color="statusColor(applicant.status)" size="x-small">
                    {{ applicant.status }}
                  </v-chip>
                </div>

                <div class="ga-2 d-flex">
                  <v-btn
                    size="small"
                    color="success"
                    variant="tonal"
                    :disabled="applicant.status !== 'pending'"
                    @click="updateStatus(applicant.userId, job.id, 'approved')"
                  >
                    Approve
                  </v-btn>
                  <v-btn
                    size="small"
                    color="error"
                    variant="tonal"
                    :disabled="applicant.status !== 'pending'"
                    @click="updateStatus(applicant.userId, job.id, 'rejected')"
                  >
                    Reject
                  </v-btn>
                </div>
              </div>
              <v-divider class="my-2"></v-divider>
            </v-list-item>
          </v-list>
          <p v-else class="text-caption text-grey pa-4">No one has applied for this position yet.</p>
        </v-expansion-panel-text>

      </v-expansion-panel>
    </v-expansion-panels>
  </v-container>
</template>