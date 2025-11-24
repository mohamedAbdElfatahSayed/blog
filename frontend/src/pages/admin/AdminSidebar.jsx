import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <Link to={`/admin-dashboard`} className="admin-sidebar-title">
      <i className="bi bi-columns"></i> dashboard</Link>
      <ul className="admin-sidebar-list">
        <Link className="admin-sidebar-link"  to={`/admin-dasboard/users-table`}>
          <i className="bi bi-person"></i>
          users
        </Link>{" "}
        <Link className="admin-sidebar-link"  to={`/admin-dasboard/categories-table`}>
          <i className="bi bi-tags-fill"></i>
          category
        </Link>{" "}
        <Link className="admin-sidebar-link"  to={`/admin-dasboard/posts-table`}>
          <i className="bi bi-file-earmark-post"></i> posts
        </Link>{" "}
        <Link className="admin-sidebar-link" to={`/admin-dasboard/comments-table`}>
          <i className="bi bi-chat"></i> comments
        </Link>{" "}
      </ul>
    </div>
  );
};

export default AdminSidebar;
