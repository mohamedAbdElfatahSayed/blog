import  { useEffect, useState } from "react";
import "./post.css";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../../redux/silces/postSlice";
import { useNavigate } from "react-router-dom";
import {RotatingLines} from  'react-loader-spinner'
import { getAllCategories } from "../../redux/silces/categorySlice";
const CreatePostPage = () => {
  const dispatch = useDispatch();
  const { isPostCreated, Loading } = useSelector((state) => state.post);
   const {categories}=useSelector(state=>state.category)
    useEffect(()=>{
    dispatch(getAllCategories())
  },[dispatch])
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return toast.error("Title is required");
    if (description.trim() === "") return toast.error("Description is required");
    if (category.trim() === "") return toast.error("Category is required");
    if (!file) return toast.error("File is required");

    // يمكنك هنا إرسال البيانات للسيرفر مثلاً
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("image", file);
    dispatch(createPost(formData));
  };
  const navigate = useNavigate();
  useEffect(() => {
    if (isPostCreated) {
      navigate("/");

    }},[isPostCreated,navigate]
    )

  return (
    <div className="create-post">
      <h2 className="post-title">Create New Post</h2>
<ToastContainer/>
      <form onSubmit={handleSubmit} className="post-form">
        {/* Title */}

        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
          placeholder="Enter title..."
        />

        {/* Category */}
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select"
        >
          <option value="">Select category</option>
          {categories?.map((cat, index) => (
            <option key={index} value={cat?.title}>
              {cat?.title}
            </option>
          ))}
        </select>

        {/* Description */}

        <textarea
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea"
          placeholder="Write something..."
        ></textarea>
        <input
          type="file"
          name="file"
          id="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="input"
        ></input>
        <button className="button" type="submit">{Loading ? <RotatingLines
visible={true}
height="40"
width="40"
color="white"
strokeWidth="5"
animationDuration="0.75"
ariaLabel="rotating-lines-loading"
wrapperStyle={{}}
wrapperClass=""
/>: "Create"}</button>
      </form>
    </div>
  );
};

export default CreatePostPage;
