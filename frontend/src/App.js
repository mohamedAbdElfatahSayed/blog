import Header from "./componant/header/Header";
import { BrowserRouter, Navigate, Route, Routes,  } from 'react-router-dom'
import HomePage from "./pages/home/HomePage";
import LoginPage from "./pages/forms/LoginPage";
import RegisterPage from "./pages/forms/Register";
import PostsPage from "./pages/posts/PostsPage";
import CreatePostPage from "./pages/createpost/CreatePostPage";
import AdminPage from "./pages/admin/AdminPage";
import Footer from "./componant/footer/Footer";
import PostDetails from "./pages/post-detailes/PostDetails";
import { ToastContainer } from "react-toastify";
import CategoryPage from "./pages/category/CategoryPage";
import ProfilePage from "./pages/profile/ProfilePage";
import UsersTable from "./pages/admin/UserTable";
import ForgotPassword from "./pages/forms/ForgotPassword";
import ResetPassword from "./pages/forms/ResetPassword";
import NotFound from "./pages/not-found/NotFound";
import { useSelector } from "react-redux";
import CategoriesTable from "./pages/admin/CategoriesTable";
import PostsTable from "./pages/admin/PostTable";
import CommentsTable from "./pages/admin/ComentsTable";
import VerifyEmail from "./pages/verfiy-email/VerfiyEmail"
function App() {
  const {user}=useSelector(state=>state.auth)
  return (
    <div className="App">
      <BrowserRouter>
        <ToastContainer position="top-center" theme="colored" />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin-dashboard" element={user?.isAdmin?<AdminPage />:<Navigate to="/"/>} />
          <Route path="/admin-dasboard/users-table" element={user?.isAdmin?<UsersTable />:<Navigate to="/"/>} />
          <Route path="/admin-dasboard/categories-table" element={user?.isAdmin?<CategoriesTable />:<Navigate to="/"/>} />
          <Route path="//admin-dasboard/posts-table" element={user?.isAdmin?<PostsTable />:<Navigate to="/"/>} />
          <Route path="//admin-dasboard/comments-table" element={user?.isAdmin?<CommentsTable />:<Navigate to="/"/>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:userId/:token" element={<ResetPassword />} />
          <Route path="/login" element={!user?<LoginPage />:<Navigate to="/"/>} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/users/:userId/verify/:token" element={!user?<VerifyEmail />:<Navigate to="/"/>} />
          <Route path="profile/:id" element={<ProfilePage />} />

          <Route path="posts">
            <Route index element={<PostsPage />} />
            <Route path="create-post" element={user?<CreatePostPage />:<Navigate to="/"/>} />
            <Route path="details/:id" element={<PostDetails />} />
            <Route path="categories/:category" element={<CategoryPage />} />

          </Route>
          <Route path="*" element={<NotFound/>} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
