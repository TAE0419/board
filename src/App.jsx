import React, { useState, useEffect, use } from 'react'
import { Routes, Route } from 'react-router-dom'
import useAuthStore from './store/authStore'
import Board from './pages/Board'
import Detail from './pages/Detail'
import Counter from './count/Counter'
import ResetCounter from './count/ResetCounter'
import AuthForm from './components/AuthForm'
import styles from './App.module.scss';

const App = () => {
  // 아래와 같이 정확히 작성하세요. 매개변수가 state이면 내부도 state입니다.
  const user = useAuthStore((state) => state.user)
  const initialized = useAuthStore((state) => state.initialized)
  const listenAuthState = useAuthStore((state) => state.listenAuthState)
  const signOut = useAuthStore((state) => state.signOut)

  useEffect(()=>{
    const unsubscribe = listenAuthState()
    //firebase 실시간 감지를 정리
    return unsubscribe
  },[listenAuthState])

  return (
    <div>
      <header className={styles.header}>
        {user? (
          <>
            <p>{user.email}</p>
            <button onClick={signOut}>로그아웃</button>
          </>
          ) : initialized? (
            <AuthForm/>
        ):(<p>로그인 상태 확인중</p>)
        }
      </header>
      <Routes>
         <Route path='/' element={<Board/>} />
         <Route path='/detail/:id' element={ <Detail/>} />
      </Routes>
      {/* <Counter/>
      <ResetCounter/> */}
    </div>
  )
}

export default App

// react 배열 데이터를 활용하여 게시판을 만듬
// CRUD 기능을 구현
// Create :: 생성(글쓰기)
// Read :: 읽기( 글목록 상세보기)
// Update :: 수정(글 수정)
// Delete :: 삭제(글 삭제)

// 게시글 하나는 객체로 만든다
// { id : 1, title : "첫번째 글", writer : "홍길동", content : "지금 첫번째 글을 작성중이다"}
// 게시글 목록은 배열로 만든다
// [
//    { id : 1, title : "첫번째 글", writer : "홍길동", content : "지금 첫번째 글을 작성중이다"},
//    { id : 2, title : "두번째 글", writer : "이순신", content : "지금 두번째 글을 작성중이다"},
// ]
