import { useState } from "react";
import "./list-comment.css";
import swal from "sweetalert";
import UpdateComment from "./UpdateComment";
import { useDispatch, useSelector } from "react-redux";
import { deleteComment } from "../../redux/silces/commentSlice";
const ListComment = ({comments}) => {
      const [updateComment,setUpdateComment]=useState(false)
      const [commentForUpdate,setCommentForUpdate]=useState(null)
      const dispatch=useDispatch()
     const {user}=useSelector(state=>state.auth)
     const updateCommentHandler=(comment)=>{
    
      setCommentForUpdate(comment)
      setUpdateComment(true)
     }
  const deleteCommenthandle=(commentId)=>{
    swal({
  title: "Are you sure to delete comment?",
  text: "Once deleted, you will not be able to recover this imaginary file!",
  icon: "warning",
  buttons: true,
  dangerMode: true,
})
.then((isOk) => {
  if (isOk) {
    dispatch(deleteComment(commentId))
  }
});
  }
  return (
    <div className="comment-list">
      <h1 style={{textTransform:"capitalize",margin:"10px"}}>{comments?.length} comments </h1>
      {comments?.map((comment) => (
        <div key={comment?._id} className="comment-item">
          <div className="comment-item-info">
            <div className="comment-user-item">{comment?.username}</div>
            <div className="comment-item-deta"> {new Date(comment?.createdAt).toDateString()} </div>
          </div>
          <div className="comment-text-item">
            {comment?.text}
          </div>
          {user&& (user._id===comment?.user || user.isAdmin) && ( <div className="comment-icon-item">
            <i onClick={()=>deleteCommenthandle(comment?._id)} className="bi bi-trash-fill"></i>
            <i onClick={()=>updateCommentHandler(comment)} className="bi bi-pencil-square"></i>
          </div>)}
        </div>
      ))}
      {updateComment&&<UpdateComment commentForUpdate={commentForUpdate} setUpdateComment={setUpdateComment}/>}
    </div>
  );
};

export default ListComment;
