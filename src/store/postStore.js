import {create} from 'zustand'
import {
    updatePostInFirestore,
    deletePostFromFirestore,
    addPostTofirestore,
    fetchPostsFromFirestores,
} from '../services/firestorePosts'

const getPostErrorMessage = (error)=>{
    if(error.code ==='permission-denied'){
        return '게시글 목록을 읽을 권한이 없습니다 Firebase rules error'
    }
    return
}
const usePostStore = create((set)=>({
    // posts : [
    //     { id : 2, title : "두번째 글", writer : "관리자", content : "두번째 글입니다"},
    //     { id : 1, title : "CRUD 게시 첫번째 글", writer : "관리자", content : "상세보기, 수정, 삭제 기능이 있습니다"},
    // ],
    posts:[],
    loading : false,
    error:'',

    //게시글 목록 최신순 정렬
    fetchPosts: async()=>{
        set({loading:true, error:''})
        try{
            const posts = await fetchPostsFromFirestores()
            set({posts:posts,loading:false})
        }catch(error){
            set({error:getPostErrorMessage(error), loading:false})
        }
    },
    //게시글 추가
    addPost : async (newPost)=>{
        //set()함수는 수정하는 함수이다. state는 수정하기 전의 상태이다.
        set({loading:true,error:''})
            
        try{
            const aPost = await addPostTofirestore(newPost)
            set((state)=>({
                posts:[aPost,...state.posts],
                loading:false,
                
            }))
        }catch(error){
            set({error:getPostErrorMessage(error),loading:false})
            throw error
        }
    },
    //게시글 삭제
    deletePost: async (id)=>{
        set({loading:true,error:''})
        try{
           await deletePostFromFirestore(id)
           set((state)=>({
            posts:state.posts.filter((item)=>item.id!==id),
            loading:false,
           }))
        }catch(error){
            set({error:getPostErrorMessage(error),loading:false})
            throw error
        }
    } ,
    //게시글 수정
    updatePost : async (updatePost)=>{
        set({loading:true,error:''})
        try{
           const savePost = await updatePostInFirestore(updatePost)
           set((state)=>({
            posts:state.posts.map((item)=>(item.id ===savePost.id? savePost : item)),
            loading:false,
           }))
           
        }catch(error){
            set({error:getPostErrorMessage(error),loading:false})
            throw error
        }
    }
}))
export default usePostStore

/*
    zustand :: 전역(모든 컴포넌드)의 상태(state)를 관리하는 라이브러리. 공용 저장소

    유사 라이브러리 :: Redux Toolkit(RTK) => 대형 프로젝트에서 사용. 단점 : 학습하기 어려움

    Context API : 소형 프로젝트에서 사용됨



    하나의 컴포넌트에서 상태관리
    const [count, setCount] = useState(0)
    setCount(10);
    <h1>{count}</h1>

    전체 컴퍼넌트 관리(zustand)
    초기 설정 ::
    const useStore = create((set)=>({
        count : 0,
        str : ''
    })) 
    값 수정 ::
    set({
        count : 10,
        str : '안녕하세요'
    })
    => setCount를 쓰지 않고 전역에 set을 붙여 count를 수정할 수 있게 함 
    값 사용 ::
    const count = useStore((state)=>state.count) :: 변수 하나가 변화했을 때 그것만 콕 집어 상태관리
    const str = useStore((state)=>state.str) 
    <h1>{count}</h1>
    <h2>{str}</h2>
*/