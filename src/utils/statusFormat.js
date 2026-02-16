import { useApplicantStore } from "@/stores/applicant";
 const appStore = useApplicantStore()
export const getStatus = (myApplications,jobId) => {
  const application = myApplications.find((item) => item.id == jobId);
  return application ? application.status : null;
};

export const statusColor = (status) => {

  const colors = {
    approved: "success",
    pending: "warning",
    rejected: "error",
  };

  return colors[status] || "grey";
};

    export const updateStatus = (userId,jobId,newStatus)=>{
        const application = appStore.myApplications.find(u=> u.userId==userId && u.id == jobId)
        if(application){
            application.status = newStatus
        }
    }
