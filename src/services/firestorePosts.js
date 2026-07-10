import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
} from 'firebase/firestore'
import {db} from '../../firebase.js'

//컬렉션 지정
const postsRef = collection(db,'posts')
//firestore가 가진 데이터를 react가 쓰기 쉬운 객체 형태로 변환
const mapDocumentToPost = (document)=>{
    const data = document.data()
    return{
        id : document.id || '',
        title : data.title || '',
        writer : data.writer || '',
        content : data.content || '',
        uid : data.uid || '', 
        createdAt : data.createdAt?.toDate?.().toISOString(),
        updateAt: data.updateAt?.toDate?.().toISOString(),
    }
}
//게시글 목록 최신순으로 가져옴
export const fetchPostsFromFirestores = async()=>{
    const postsQuery = query(postsRef,orderBy('createdAt','desc'))
    const sanpshot = await getDocs(postsQuery)

    return sanpshot.docs.map(mapDocumentToPost)
}
//새 게시글 추가
export const addPostTofirestore = async (post)=>{
    const document = await addDoc(postsRef,{
        title : post.title,
        writer : post.writer,
        content : post.content,
        uid : post.uid, 
        createdAt : serverTimestamp(),
        updateAt: serverTimestamp(),
    })
    return {
        id:document.id,
        ...post,
        createdAt : new Date().toISOString(),
        updateAt : new Date().toISOString(),
    }
}

//게시글 삭제
export const deletePostFromFirestore= async(id)=>{
    await deleteDoc(doc(db,'posts',id))
}
//게시글 수정
export const updatePostInFirestore = async(post)=>{
    const postsRef = doc(db,'posts',post.id)

    await updateDoc(postsRef,{
        title : post.title,
        content : post.content,
        updatedAt : serverTimestamp(), //파이어베이스에게 보내는 명령어기 때문에 파이어베이스언어
    })
    return {
        ...post,
        updatedAt : new Date().toISOString(), //프론트엔드 언어
    }
}