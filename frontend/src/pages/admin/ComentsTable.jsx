import { Link } from "react-router-dom";
import "./users-table.css"
import AdminSidebar from "./AdminSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { deleteComment, getAllComments } from "../../redux/silces/commentSlice";

const CommentsTable = () => {
    const {comments}=useSelector(state=>state.comment)
      const dispatch=useDispatch()
      useEffect(()=>{
        dispatch(getAllComments())
      },[dispatch])
    
    return ( 
        <section className="table-container">
            <AdminSidebar/>
          <div className="table-wrapper">
            <h2 className="table-title">
              comments table
            </h2>
            <table className="table">
             <thead>
                <tr>
                    <th>created</th>
                    <th>text</th>
                    <th>actions</th>
                </tr>
             </thead>
             <tbody>
                    {comments?.map((comment,index)=>(
                <tr key={comment?._id} className="cat-tabe-content">
                     <td>
                      {new Date(comment?.createdAt).toDateString()}
                    </td>
                   
                    <td>
                        {comment?.text}
                    </td>
                    <td>
                        <div className="table-actions">
                          
                            <button onClick={()=>dispatch(deleteComment(comment?._id))}>
                                delete comment
                            </button>
                        </div>
                    </td>

                </tr>
                    ))}
             </tbody>
            </table>
          </div>
        </section>
     );
}
 
export default CommentsTable;