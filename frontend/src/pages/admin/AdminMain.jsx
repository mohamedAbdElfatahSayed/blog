import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllUsers } from "../../redux/silces/profileSlice";
import { createCategory, getAllCategories } from "../../redux/silces/categorySlice";
import { getAllPosts } from "../../redux/silces/postSlice";
import { getAllComments } from "../../redux/silces/commentSlice";

const AdminMain = () => {
  const { profiles } = useSelector((state) => state.profile);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);
  const { categories } = useSelector((state) => state.category);
  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);
  const { allPosts } = useSelector((state) => state.post);
  useEffect(() => {
    dispatch(getAllPosts());
  }, [dispatch]);
  const { comments } = useSelector((state) => state.comment);
  useEffect(() => {
    dispatch(getAllComments());
  }, [dispatch]);
   
  const [title, setTitle] = useState("");
  const formSubmitHandler = (e) => {
    e.preventDefault();
    console.log(title)
    dispatch(createCategory({title}))
    setTitle("")
  };
  return (
    <div className="admin-main">
      <div className="admin-main-header">
        <div className="admin-main-card">
          <h5 className="admin-card-title">users</h5>
          <div className="admin-card-count">{profiles?.length}</div>
          <div className="admin-card-link-wrapper">
            <Link to={`/admin-dasboard/users-table`}>see all users</Link>
          </div>
          <div className="admin-card-icon">
            <i className="bi bi-person"></i>
          </div>
        </div>
        <div className="admin-main-card">
          <h5 className="admin-card-title">categories</h5>
          <div className="admin-card-count">{categories?.length}</div>
          <div className="admin-card-link-wrapper">
            <Link to={`/admin-dasboard/categories-table`}>
              see all categories
            </Link>
          </div>
          <div className="admin-card-icon">
            <i className="bi bi-tags"></i>
          </div>
        </div>
        <div className="admin-main-card">
          <h5 className="admin-card-title">All Posts</h5>
          <div className="admin-card-count">{allPosts?.length}</div>
          <div className="admin-card-link-wrapper">
            <Link to={`/admin-dasboard/posts-table`}>see all posts</Link>
          </div>
          <div className="admin-card-icon">
            <i className="bi bi-file-earmark-post-fill"></i>
          </div>
        </div>
        <div className="admin-main-card">
          <h5 className="admin-card-title">comments</h5>
          <div className="admin-card-count">{comments?.length}</div>
          <div className="admin-card-link-wrapper">
            <Link to={`/admin-dasboard/comments-table`}>see all comments</Link>
          </div>
          <div className="admin-card-icon">
            <i className="bi bi-chat-left-text-fill"></i>{" "}
          </div>
        </div>
      </div>
      <div className="category-content">
        <form onSubmit={formSubmitHandler} className="form-category">
          <h2>add category</h2>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="enter category"
          />
          <button type="submit">add</button>
        </form>
      </div>
    </div>
  );
};

export default AdminMain;
