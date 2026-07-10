import React, {useState} from 'react'
import useAuthStore from '../store/authStore'
import styles from './AuthForm.module.scss'

const AuthForm = () => {
    const [mode, setMode] = useState('signIn')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    
    // const {signIn, signOut, loading} = useAuthStore() ->한번에 불러오기 가능. 성능 저하.
    const signIn = useAuthStore((state)=>state.signIn)
    const signUp = useAuthStore((state)=>state.signUp)
    const signOut = useAuthStore((state)=>state.signOut)
    const loading = useAuthStore((state)=>state.loading)
    const error = useAuthStore((state)=>state.error)

    const isSignIn = mode === 'signIn'

    const submitAuth = async (e)=>{
        e.preventDefault()
        if(email.trim()===''||password.trim()===''){
            alert('이메일과 비밀번호를 입력해주세요')
            return
        }
        try{
            if(isSignIn){
                await signIn({email,password})
            }else{
                await signUp({email,password})
            }
        }catch(err){
            alert(err.message)
        }
    }
  return (
    <div className={styles.auth}>
        
        <h2 className={styles.authTitle}>{isSignIn? '로그인' : '회원가입'}</h2>
        <form onSubmit={submitAuth}>
            <input className={styles.authInput} type='email' placeholder='이메일 입력' value={email}
                onChange={(e)=>setEmail(e.target.value)}/>
            <input className={styles.authInput} type='password' placeholder='비밀번호 입력' value={password}
                onChange={(e)=>setPassword(e.target.value)}/>

            <button type='submit' disabled={loading}>
                {loading?'처리중': isSignIn ? '로그인' : '회원가입'}
            </button>
        </form>
        <br/><br/>
        <button onClick={()=>setMode(isSignIn?'signUp':'signIn')}>{isSignIn?'회원가입하기':'로그인하기'}</button>
    </div>
  )
}

export default AuthForm
