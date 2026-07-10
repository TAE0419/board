import React, { useEffect } from 'react'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import styles from './Board.module.scss'
import useAuthStore from '../store/authStore'
import usePostStore from '../store/postStore'

const Board = () => {
  const user = useAuthStore((state) => state.user)
  const fetchPosts = usePostStore((state) => state.fetchPosts)

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return (
    <main>
        <h2 className={styles.title}>REACT CRUD BOARD</h2>
        {/* 새 게시글 입력 */}
        {/* <div className={`${styles.flower} ${styles.flower1}`}></div>
        <div className={`${styles.flower} ${styles.flower2}`}></div> */}
        {user ? <PostForm /> : null}
        {/* 게시글 전체 목록 */}
        <PostList/>
    </main>
  )
}

export default Board
