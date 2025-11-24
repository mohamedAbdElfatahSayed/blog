import { useState } from "react";
import { toast } from "react-toastify";
import "./add-comment.css";
import { useDispatch } from "react-redux";
import { createComment } from "../../redux/silces/commentSlice";
const AddComment = ({postId}) => {
  const [text, setText] = useState("");
  const dispatch=useDispatch()

  const AddCommenthandle = (e) => {
    e.preventDefault();
    if (text === "") return toast.warning("Pleas Write somthing");
    dispatch(createComment({postId,text}))
    setText("")
  };
  return (
    <form onSubmit={AddCommenthandle} className="add-comment-form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        className="comment-input"
      />
      <button type="submit" className="btn-comment">
        add comment
      </button>
    </form>
  );
};

export default AddComment;
