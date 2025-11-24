import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import { postAction } from "../ApiCalls/postApiCall";



export const getAllPostsOnPageNumber = (pageNumber) => async (dispatch,getState) => {
  try {
    const {data} = await request.get(`/api/posts?pageNumber=${pageNumber}`
    
    );
    dispatch(postAction.getPosts(data));
  } catch (err) {
            console.log(err);
  }
};

//get posts on category
export const getPostsOnCategory = (category) => async (dispatch,getState) => {
  try {
    const {data} = await request.get(`/api/posts?category=${category}`,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
    } 
  }
       
    );
    dispatch(postAction.setPostCat(data));
  } catch (err) {
            toast.error(err?.response?.data?.message);
  }
};

export const getPostCount = () => async (dispatch) => {
    try {
      const {data} = await request.get(`/api/posts/count`);
      dispatch(postAction.setPostCount(data));
    } catch (err) {
            toast.error(err.response.data.message);
    }
};
//create post
//create post
export function createPost(newPost) {
    return async (dispatch, getState) => {
        dispatch(postAction.setLoading());
        try {
            const { data } = await request.post(`/api/posts`, newPost, {
                headers: {
                    Authorization: "Bearer " + getState().auth.user.token,
                    "Content-Type": "multipart/form-data",
                },
            });
            console.log(data)
            dispatch(postAction.setIsPostCreated());
            setTimeout(() => {
                dispatch(postAction.clearIsPostCreated());
            }, 2000);
            toast.success(data.message);
        } catch (error) {
            toast.error(error.response.data.message);


            console.log(error);
            dispatch(postAction.clearLoading());
        }
    };
}

//get post by id

export const getPostById = (postId) => async (dispatch,getState) => {
  try {
    const {data} = await request.get(`/api/posts/${postId}`
  
       
    );
    dispatch(postAction.setPost(data));
  } catch (err) {
            toast.error(err.response);
  }
};

//like post
export const likePost = (postId) => async (dispatch,getState) => {
  try {
    const {data} = await request.put(`/api/posts/likes/${postId}`,{},{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }
    });
    dispatch(postAction.setPostLikes(data));
  } catch (err) {
    toast.error(err.response.data.message);
  }
};


//update post
export const updatePost = (postId, updatedPost) => async (dispatch,getState) => {
  try {
    const {data} = await request.put(`/api/posts/${postId}`, updatedPost,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }
    });
    dispatch(postAction.setUpdatePost(data));
  } catch (err) {
    toast.error(err.response.data.message);
  }
};
//update post photo
export const updatePostPhoto = (postId, postImage) => async (dispatch,getState) => {
  try {
    const {data} = await request.put(`/api/posts/update-image/${postId}`, postImage,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }
    });
    dispatch(postAction.updatePostPhoto(data));
    toast.success("Post image updated successfully");
  } catch (err) {
    toast.error(err.response.data.message);
  }
};
//delete post
export const deletePost = (postId) => async (dispatch,getState) => {
  try {
     await request.delete(`/api/posts/${postId}`,{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }
    });
    dispatch(postAction.deletePost());
    toast.success("Post deleted successfully");
    // toast.success(data.message);
  } catch (err) {
    toast.error(err.response);
  }
};
//all posts 
export const getAllPosts=()=>async(dispatch,getState)=>{
  try {
    const {data}=await request.get('/api/posts',{
      headers:{
        Authorization:"Bearer "+getState().auth.user.token
      }

    })
     dispatch(postAction.setAllPosts(data))
  } catch (error) {
    toast.error(error?.response?.data?.message)
  }
}