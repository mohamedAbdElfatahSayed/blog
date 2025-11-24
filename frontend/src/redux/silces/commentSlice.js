import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import { commentAction } from "../ApiCalls/CommentApiCall";
import { postAction } from "../ApiCalls/postApiCall";



//create comment
          export const createComment=(newComment)=> async (dispatch,getState)=>{
              try{
                  const {data}=await request.post(`/api/comments`,newComment,{
                      headers:{ 
                          Authorization:"Bearer "+getState().auth.user.token
                      }
                  });
                  dispatch(postAction.addCommnentToPost(data));
              }catch(err){
                  toast.error(err.response.data.message);
              }
          };

//update comment
export const updateComment=(commentId,updatedComment)=> async (dispatch,getState)=>{
    try{
        const {data}=await request.put(`/api/comments/${commentId}`,updatedComment,{
            headers:{
                Authorization:"Bearer "+getState().auth.user.token
            }
        });
        dispatch(postAction.updateCommentPost(data));
    }catch(err){
        toast.error(err.response.data.message);
    }
};
//delete comment
export const deleteComment=(commentId)=> async (dispatch,getState)=>{
    try{
        const {data}=await request.delete(`/api/comments/${commentId}`,{
            headers:{
                Authorization:"Bearer "+getState().auth.user.token
            }
        });
        dispatch(postAction.deleteCommentToPost(data));
        toast.success(data.message)
    }catch(err){
        toast.error(err?.response?.data?.message);
    }
};

//delete comment
export const getAllComments=()=> async (dispatch,getState)=>{
    try{
        const {data}=await request.get(`/api/comments`,{
            headers:{
                Authorization:"Bearer "+getState().auth.user.token
            }
        });
        dispatch(commentAction.setComments(data));
    }catch(err){
        toast.error(err?.response?.data?.message);
    }
};