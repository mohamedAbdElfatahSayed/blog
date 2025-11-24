import { useEffect, useState } from "react";
import "./update-post.css"
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { updatePost } from "../../redux/silces/postSlice";
import { getAllCategories } from "../../redux/silces/categorySlice";
const UpdatePost = ({setUpdatePost,post}) => {
     const {categories}=useSelector(state=>state.category)
  const dispatch=useDispatch()
    useEffect(()=>{
    dispatch(getAllCategories())
  },[dispatch])
    const [title, setTitle] = useState(post.title);
  const [category, setCategory] = useState(post.category);
  const [description, setDescription] = useState(post.description);
    const updatePostHandel=(e)=>{
        e.preventDefault()
        if(title.trim()==="")return toast.error("title is required")
        if(category.trim()==="")return toast.error("category is required")
        if(description.trim()==="")return toast.error("description is required")
        dispatch(updatePost(post._id,{title,category,description}))
    }
    return ( 
        <section className="update-post">
         <form onSubmit={updatePostHandel} className="update-post-form">
            <abbr title="close">
                <i onClick={()=>setUpdatePost(false)} className="bi bi-x-circle-fill update-post-close"></i>
            </abbr>
            <h1 className="update-post-title">update post</h1>
            <input value={title} onChange={(e)=>setTitle(e.target.value)} type="text" className="update-post-input" />
            <select className="update-post-input" value={category}
            onChange={(e)=>setCategory(e.target.value)}>
                <option disabled value="">
                    SelectCategory
                </option>{
                    categories.map(cat=>(
                                        <option key={cat._id} value="music">{cat?.title}</option>

                    ))
                }
            </select>
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)} className="update-post-input" ></textarea>
            <button onClick={()=>setUpdatePost(false)} className="update-post-btn" type="submit">update post</button>
         </form>
        </section>
     );
}
 
export default UpdatePost;