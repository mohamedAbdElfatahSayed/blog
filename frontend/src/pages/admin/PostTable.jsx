import { Link } from "react-router-dom";
import "./users-table.css"
import AdminSidebar from "./AdminSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllPosts } from "../../redux/silces/postSlice";

const PostsTable = () => {
    const {allPosts}=useSelector(state=>state.post)
      const dispatch=useDispatch()
      useEffect(()=>{
        dispatch(getAllPosts())
      },[dispatch])
    
    return ( 
        <section className="table-container">
            <AdminSidebar/>
          <div className="table-wrapper">
            <h2 className="table-title">
              posts table
            </h2>
            <table className="table">
             <thead>
                <tr>
                    <th>created</th>
                    <th>category</th>
                    <th>title</th>
                    <th>actions</th>
                </tr>
             </thead>
             <tbody>
                    {allPosts?.map((post,index)=>(
                <tr key={post?._id} className="cat-tabe-content">
                                            <td>
                     {new Date(post?.createdAt).toDateString()} 
                    </td>
                   
                    <td>
                        {post?.category}
                    </td>
                     <td>
                        {post?.title}
                    </td>
                    <td>
                        <div className="table-actions">
                            <button >
                                <Link to={`/posts/details/${post?._id}`}>
                                 view post
                                </Link>
                            </button>
                            <button>
                                delete post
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
 
export default PostsTable;