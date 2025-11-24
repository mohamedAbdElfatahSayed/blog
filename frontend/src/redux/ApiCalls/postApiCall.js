import { createSlice } from"@reduxjs/toolkit";



const postSlice=createSlice({
    name:'post',
    initialState:{
        posts:[],
        postCount:null,
        postCat:[],
        Loading:false,
        isPostCreated:false,
        post:null,
        allPosts:[],
    },
    reducers:{
        getPosts(state,action){
            state.posts=action.payload
        },
        setPostCount(state,action){
            state.postCount=action.payload
        },
        setPostCat(state,action){
            state.postCat=action.payload
        },
        setLoading(state){
            state.Loading=true
        },
        clearLoading(state){
            state.Loading=false
        },
        setIsPostCreated(state){
            state.isPostCreated=true;
            state.Loading=false
        },
        clearIsPostCreated(state){
            state.isPostCreated=false
        },
        setPost(state,action){
            state.post=action.payload;
            
        },
        setPostLikes(state,action){
            state.post.likes=action.payload.likes;
        },
        setUpdatePost(state,action){
            state.post=action.payload;
        },updatePostPhoto(state,action){
            state.post.image=action.payload;
        },
        deletePost(state){
            state.post=null;
            state.post.image=null;
            state.post.likes=null;
            state.post.comments=null;
        },
        addCommnentToPost(state,action){
            state.post.comments.push(action.payload)
        },
        updateCommentPost(state,action){
           state.post.comments= state.post.comments.map(comment=>{
                if(comment._id===action.payload._id){
                    return action.payload
                }
                return comment
            })
        },
        deleteCommentToPost(state,action){
            const comment=state.post.comments.find(c=>c._id===action.payload)
            const commentIndex=state.post.comments.indexOf(comment)
            state.post.comments.splice(commentIndex,1)
        },
        setAllPosts(state,action){
            state.allPosts=action.payload
        }
      

    }
    


})

const postReducer=postSlice.reducer;
const postAction=postSlice.actions;
export{postAction,postReducer}