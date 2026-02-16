import { defineStore } from "pinia";
import { ref } from "vue";
import { useApplicantStore } from "./applicant";

export const useAdminStore = defineStore('admin',()=>{
    const appStore = useApplicantStore()

    const allJobs = ref([
        { id:1, title: 'Full Stack Developer',applicationCount:0},
        { id:2, title: 'Frontend Engineer',applicationCount:0 },
        { id:3, title: 'UI/UX Designer',applicationCount:0 }
    ])

    const addJob = (title)=>{
        if(!title){
            return
        }

        const isDuplicate = allJobs.value.some(
        (job) => job.title.toLowerCase() === title.toLowerCase()
    );

    if (isDuplicate) {
        alert("This job title already exists!");
        return;
    }

        const newId = allJobs.value.length>0?Math.max(...allJobs.value.map(i=>i.id))+1:1
        allJobs.value.push({
            id:newId,
            title:title,
            applicationCount:0
        })
    }

    const getJobCount = (jobId)=>{
        return appStore.myApplications.filter(item=> item.id==jobId).length
    }

    const getApplicants = (jobId)=>{
        return appStore.myApplications.filter(item=> item.id==jobId).map(item=>{
            const user = appStore.users.find(u => u.id===item.userId)
            return { ...item, userName: user ? user.name : 'Unknown' }
        })
    }

    const approveApplicant = (jobId) =>{
        const application = appStore.myApplications.find(item=> item.id==jobId)
        if (application){
            application.status='approved'
        }

    }
    
    const rejectApplicant = (jobId) =>{
        const application = appStore.myApplications.find(item=> item.id==jobId)
        if (application){
            application.status='rejected'
        }

    }
    return {allJobs,addJob,getJobCount,getApplicants,approveApplicant,rejectApplicant}
})