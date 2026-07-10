import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import usePostStore from '../store/postStore'
import useAuthStore from '../store/authStore'
import styles from './Detail.module.scss'

const Detail = () => { 
   const { id } = useParams()  // { id : id, img : img1 }  const aa =  useParams() , const id = aa.id
   const posts = usePostStore((state)=>state.posts)
   const updatePost = usePostStore((state)=>state.updatePost)
   const user = useAuthStore((state)=>state.user)
   const post = posts.find((item)=>{
            return String(item.id) === String(id)
   })
   const postIndex = posts.findIndex((item)=> String(item.id) === String(id)) + 1

   // 수정모드
   const [isEdit, setIsEdit] = useState(false)
   const [title, setTitle] = useState( post ? post.title : '' )
   const [writer, setWriter] = useState( post ? post.writer : '' )
   const [content, setContent] = useState( post ? post.content : '' )

   const updatefunc= async()=>{
      if(title.trim() === '' || writer.trim() === '' || content.trim() === ''){
            alert('모든 내용을 다 입력하셔야 합니다')
            return
        }
        try {
            await updatePost({
                id: post.id,
                title: title,
                writer: writer,
                content: content
            })
            setIsEdit(false)
        } catch (error) {
            alert(error.message)
        }
   }
   if(!post){
     return (
        <div>
            <h2>게시글이 없습니다</h2>
            <Link to='/'>목록으로</Link>
        </div>
     )
   }

   
  return (
    <div className={styles.detailDiv}>
        <h2 className={styles.detailTitle}>게시글 상세보기</h2>
        {/* <hr /> */}
        {/* <div className={`${styles.flower} ${styles.flower1}`}></div> */}
        {
            isEdit ? (
                // 수정모드 일때
                <>
                  <p>
                     <strong> 번호 </strong> : {postIndex}
                   </p>
                   <input type='text' value={title} onChange={(e)=>{
                      setTitle(e.target.value)
                   }}/>
                   <input type='text' value={writer} onChange={(e)=>{
                      setWriter(e.target.value)
                   }}/>
                   <textarea type='text' value={content} onChange={(e)=>{
                      setContent(e.target.value)
                   }}/>
                    <br/><br/>
                    <button onClick={updatefunc}>저장</button>
                    <button onClick={
                      ()=>{
                        setTitle(post.title)
                        setWriter(post.writer)
                        setContent(post.content)
                      }
                    }>취소</button>
                </>
            ) : (
                // 읽기모드 일때
                <div  className={styles.detailDiv}>
                  <div className={styles.info}>
                   <div className={styles.p}>
                     <h1> 번호 </h1><span>{postIndex}</span>
                   </div>
                    <div className={styles.p}>
                     <h1> 제목 </h1> <span>{post.title}</span>
                   </div>
                   <div className={styles.p}>
                     <h1> 작성자 </h1> <span>{post.writer}</span>
                   </div>
                   <div className={styles.p}>
                     <h1> 내용 </h1> <span className={styles.span}>{post.content}</span>
                   </div> 
                   
                  </div>         
                    {user ? (
                      <button onClick={ () =>{
                          setIsEdit(true)
                      }}>수정</button>
                    ) : null}
                    <Link to='/' className={styles.link}>목록으로</Link>
                </div>
            )
        }
    </div>
  )
}

export default Detail
