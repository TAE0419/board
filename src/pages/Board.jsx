import React from 'react'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import styles from './Board.module.scss'
import useAuthStore from '../store/authStore'

const Board = () => {
  const user = useAuthStore((state) => state.user)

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
