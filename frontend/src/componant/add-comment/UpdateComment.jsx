import { useState } from "react";
import "./update-comment.css"
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateComment } from "../../redux/silces/commentSlice";
const UpdateComment = ({commentForUpdate,setUpdateComment}) => {
    const [text,setText]=useState(commentForUpdate?.text)
    console.log(text)
        const dispatch=useDispatch()

    const updateCommentHandler=(e)=>{
        e.preventDefault()
        if(text.trim()==="")return toast.error("comment text is required")
            dispatch(updateComment(commentForUpdate?._id,{text}))
        setUpdateComment(false)
    }
    return (
                <section className="update-comment">
         <form onSubmit={updateCommentHandler}  className="update-comment-form">
            <abbr title="close">
                <i onClick={()=>setUpdateComment(false)} className="bi bi-x-circle-fill update-comment-close"></i>
            </abbr>
            <h1 className="update-comment-title">edite comment</h1>
            <input value={text} onChange={(e)=>setText(e.target.value)} type="text" className="update-post-input" />
            <button className="update-comment-btn" type="submit">update comment</button>
         </form>
        </section>

      );
}
 
export default UpdateComment;