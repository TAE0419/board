import React, {useState } from 'react'
import usePostStore from '../store/postStore'
import styles from './PostForm.module.scss'
import useAuthStore from '../store/authStore'

const PostForm = () => {
    const [title, setTitle] = useState('')
    const [writer, setWriter] = useState('')
    const [content, setContent] = useState('')

    const user = useAuthStore((state)=>state.user)
    const addPost = usePostStore((state)=>state.addPost)
    const loading = usePostStore((state)=>state.loading)

    // 입력값을 확인후 새 게시글 데이터를 전송한다. (등록)
    const submitB = async () => {

        if(!user){
            alert('로그인 후 글을 작성할 수 있습니다')
            return
        }
        // error 체크
        if(title.trim() === '' || content.trim() === ''){
            alert('모든 내용을 다 입력하셔야 합니다')
            return
        }

        try{
            const newPost = {
            title : title,
            writer : user.email,
            content : content,
            uid : user.uid
            }
            //게시글 추가
            await addPost(newPost)
            // 등록후 입력칸은 비워준다.
            setTitle('')
            setContent('')
        }catch(error){
            alert(error.message)
        }
    }
  return (
    <div className={styles.div}>
       {/* <h3>글쓰기</h3> */}
       <input type='text' placeholder='제목입력' value={title}
         onChange={ (e)=>{
            setTitle(e.target.value)
         }} />
        <input type='text' value={writer} readOnly/>
         <textarea type='text' placeholder='글내용입력' value={content}
         onChange={ (e)=>{
            setContent(e.target.value)
         }} />
        <button onClick={submitB} disabled={loading}>
            {loading? '등록중' : '등록'}
        </button>
    </div>
  )
}

export default PostForm
