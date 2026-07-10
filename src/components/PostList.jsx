import React, { use } from 'react'
import { Link } from 'react-router-dom'
import usePostStore from '../store/postStore'
import styles from './PostList.module.scss'
import useAuthStore from '../store/authStore'

const PostList = () => {
    const user = useAuthStore((state)=>state.user)
    const posts = usePostStore((state) => state.posts)
    const deletePost = usePostStore((state) => state.deletePost)
    const loading = usePostStore((state)=>state.loading)
    const error = usePostStore((state)=>state.error)

  return (
    <section>
       <h3>게시판 목록</h3>
       { error && <p>{error}</p>}
       {loading && <p className={styles.loading}>불러오는 중입니다</p>}
       {
          posts.length === 0 && !loading ? (<h3>등록된 게시글이 없습니다</h3>) : (
            <table>
                <thead>
                    <tr>
                        <th className={styles.th}>번호</th>
                        <th className={styles.th}>제목</th>
                        <th className={styles.th}>작성자</th>
                        <th className={styles.th}>비고</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        posts.map((item, index) => {
                            return (
                                <tr key={item.id}>
                                    <td className={styles.td}>{index + 1}</td>
                                    <td className={styles.td}><Link to={`/detail/${item.id}`} className={styles.td2}>{item.title}</Link></td>
                                    <td className={styles.td}>{item.writer}</td>
                                    <td className={styles.td}>
                                        { user ? (
                                            <>
                                                <Link to={`/detail/${item.id}`} className={styles.button}>수정</Link>
                                                <button onClick={() =>{ deletePost(item.id)}}>삭제</button>
                                            </>
                                        ) : (
                                            <span>읽기</span>
                                        )}
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
          )
       }
    </section>
  )
}

export default PostList
