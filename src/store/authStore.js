import {create} from 'zustand';
import {
    signOutWithFirebase,
    signInWithEmail,
    signUpWithEmail,
    subscribeAuthState
} from '../services/firebaseAuth'

const mapUser = (user)=>{
    if(!user){
        return null
    }
    return {
        uid : user.uid,
        email : user.email,
    }
}

const useAuthStore = create((set)=>({
    user:null,
    initialized : false,
    loading:false,
    error:'',

    //로그인 실시간 상태 감지
    listenAuthState:()=>{
        return subscribeAuthState((user)=>{
            set({
                user:mapUser(user),
                initialized : true,
            })
        })
    },
    //회원가입
    signUp: async({email,password})=>{
        set({loading:true, error: ''}) //이 작업을 하는 동안 다른 작업을 할 수 없도록 로딩
        try{
            const user = await signUpWithEmail({email, password})
            set({user:mapUser(user), loading:false})
        }catch(error){
            set({error: error.message, loading:false})
            throw error
        }
    },
    //로그인
    signIn:async({email,password})=>{
        set({loading:true, error: ''})
        try{
            const user = await signInWithEmail({email,password})
            set({user:mapUser(user), loading:false})
        }catch(error){
            set({error: error.message, loading:false})
            throw error
        }
    },
    //로그아웃
    signOut: async()=>{
        await signOutWithFirebase()
        set({user:null,error:''})
    }
}))

export default useAuthStore