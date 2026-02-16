import { defineStore } from "pinia";
import {ref,computed} from 'vue'
import { useAuthStore } from "./authStore";

export const useApplicantStore = defineStore('applicant',()=>{
    const authStore = useAuthStore()
    const users = ref([
        { id: 1, name: 'Mitchell Johnson' },
        { id: 2, name: 'Steve Smith' }
    ])

    const myApplications = ref([
        {id:1,userId:1,title:'Full Stack Developer',status:'pending'}
    ])
    
    const applicationCount = computed(()=> userApplications.value.length)

    const userApplications = computed(() => {
        if (!authStore.currentUser) return []
        return myApplications.value.filter(app => app.userId === authStore.currentUser.id)
    })

    const applyJob = (job) =>{
        if(!authStore.currentUser.id){
            return alert("Please Login!")
        }
        const exists = myApplications.value.find(item => item.id==job.id && item.userId==authStore.currentUser.id)
        if(!exists){
            myApplications.value.push({
                ...job,
                userId:authStore.currentUser.id,
                status:'pending',
            })
        }
    }

    return {myApplications,users,applicationCount,userApplications,applyJob,}
})

