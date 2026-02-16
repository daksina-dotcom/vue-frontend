import { defineStore } from "pinia";
import { ref } from "vue";
import { useApplicantStore } from "./applicant";



export const useAuthStore = defineStore('auth',()=>{
    const currentUser = ref(null)
    const appStore = useApplicantStore()

    const register = (userName) => {
        const newId = appStore.users.length + 1;
        const newUser = { id: newId, name: userName };
        appStore.users.push(newUser);
        currentUser.value = newUser;
    };

    const login = (user)=>{
        currentUser.value = user
    }
    
    const logout = (user)=>{
        currentUser.value = null
    }

    return {currentUser,register,login,logout}
})