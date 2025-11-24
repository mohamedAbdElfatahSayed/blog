import { Link, useNavigate, useParams } from "react-router-dom";
// import { posts } from "../../dummyData";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./postdetails.css";
import swal from "sweetalert";
import AddComment from "../../componant/add-comment/AddComment";
import ListComment from "../../componant/add-comment/ListComment";
import UpdatePost from "./UpdatePost";
import { useDispatch, useSelector } from "react-redux";
import {  deletePost, getPostById, likePost, updatePostPhoto } from "../../redux/silces/postSlice";
const PostDetails = () => {
  const [updatePost, setUpdatePost] = useState(false);
 const [file, setFile] = useState(null);
  const {post}=useSelector(state=>state.post)
    const{user}=useSelector(state=>state.auth)
  const {id}=useParams()
  const navigate=useNavigate()
  const dispatch=useDispatch()
  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getPostById(id))
  }, [id]);
  const updateImageHandle = (e) => {
    e.preventDefault();
    if (!file) return toast.warning("File is  required");
    const formData = new FormData();
    formData.append("image", file);
    dispatch(updatePostPhoto(post?._id,formData))

  };
  const deletePostHandler = () => {
    swal({
      title: "Are you sure?",
      text: "sure you want to delete Post",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((isOk) => {
      if (isOk) {
       dispatch(deletePost(post?._id))
       navigate(`/profile/${user?._id}`)

      }
    });
  };
  return (
    // <section className="post-details">
    //   <div className="post-item">
    //     <ToastContainer/>
    //     <div className="post-item-image-wrapper">
    //       <img
    //         src={file?URL.createObjectURL(file):post.image}
    //         alt="item-image"
    //         className="post-item-image"
    //       ></img>
    //       <form className="form-details" style={{margin:"10px"}} onSubmit={updateImageHandle} >
    //         <label className="post-update-image-label" htmlFor="file">
    //             <i className="bi bi-image-fill"></i>
    //             select new image
    //         </label>
    //         <input style={{display:"none"}} type="file" name="file" id="file" onChange={(e)=>setFile(e.target.files[0])} />
    //         <button  type="submit" className="btn-submit">upload</button>
    //       </form>
    //     </div>
    //     <div className="post-item-info-wrapper">
    //       <div className="post-item-info">
    //         <div className="post-item-author">
    //             <img
    //               src={post.user.image}
    //               alt="author"
    //               className="post-item-author-image"
    //             />

    //           <strong>Author: </strong>
    //           <Link className="post-item-username" to={`/profile/1`}>
    //           {post.user.username}
    //           </Link>
    //         </div>
    //         <div className="post-item-date">
    //           {new Date(post?.createdAt).toDateString()}
    //         </div>
    //       </div>
    //       <div className="post-item-details">
    //         <h4 className="post-item-title">{post?.title}</h4>
    //         <Link
    //           to={`/posts/categories/${post?.category}`}
    //           className="post-item-category"
    //         >
    //           {post?.category}
    //         </Link>
    //       </div>
    //       <p className="post-item-description">
    //         {post.description}
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti
    //         dicta vitae voluptate optio sequi natus perferendis hic corporis
    //         asperiores nostrum. Incidunt eos eum facere corrupti tempora rem sit
    //         dicta officiis? Lorem ipsum dolor sit amet consectetur adipisicing
    //         elit . Dicta dolorem tempora quaerat, unde harum exercitationem,
    //         maiores dolorum laborum beatae vel saepe perspiciatis excepturi
    //         voluptate! Rem esse perspiciatis id optio odit.
    //       </p>

    //     </div>
    //   </div>
    // </section>
    <section className="post-details">
      <div className="post-details-image-wrapper">
        <img
          src={file ? URL.createObjectURL(file) : post?.image?.url}
          alt=""
          className="post-details-image"
        />
        {user&&user._id===post?.user?._id&&(
        <form onSubmit={updateImageHandle} className="update-post-image-form">
            <label htmlFor="file" className="update-post-label">
            <i className="bi bi-image-fill"></i>
            Select new image
          </label>
          <input
            style={{ display: "none" }}
            type="file"
            name="file"
            id="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button className="btn-submit" type="submit">
            upload
          </button>
        </form>
        )}
      </div>
      <h1 className="post-details-title">{post?.title}</h1>
      <div className="post-details-user-info">
        <img
          src={post?.user?.profilePhoto?.url}
          alt=""
          className="post-details-user-image"
        />
        <div className="post-details-user">
          <strong>
            <Link className="post-username" to={`/profile/${post?.user?._id}`}>{post?.user?.username}</Link>
          </strong>
          <span>{new Date(post?.createdAt).toDateString()}</span>
        </div>
      </div>
      <p className="post-details-description">
        {post?.description}
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero est
        reprehenderit, molestiae officia non corrupti iusto, molestias quod
        repellat, distinctio temporibus explicabo? Placeat, dolorum atque fugiat
        vitae suscipit ratione quo? Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Vero est reprehenderit, molestiae officia non corrupti
        iusto, molestias quod repellat, distinctio temporibus explicabo?
        Placeat, dolorum atque fugiat vitae suscipit ratione quo?
      </p>
      <div className="post-details-icon-wrapper">
          {user&&(
                    <div>

            <i onClick={()=>dispatch(likePost(post?._id))}
             className={
              post?.likes.includes(user._id) 
            ?("bi bi-hand-thumbs-up-fill like-icon")
              : ("bi bi-hand-thumbs-up  like-icon")}></i>

          <small className="like-icon">{post?.likes?.length} likes</small>
           </div>
          )}
       
        {user&&user._id===post?.user?._id&&(<div>
          <i
            onClick={() => setUpdatePost(true)}
            className="bi bi-pencil-square"
          ></i>
          <i onClick={deletePostHandler} className="bi bi-trash-fill"></i>
        </div>)}
      </div>
      
       {user ?<AddComment postId={post?._id} />:<p className="post-details-info-write">
        to write a comment you should login first
      </p>}
      
      <ListComment comments={post?.comments} />
      {updatePost && <UpdatePost post={post}  setUpdatePost={setUpdatePost} />}
    </section>
  );
};

export default PostDetails;
