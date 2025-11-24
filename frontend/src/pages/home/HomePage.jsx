import PostList from "../../componant/posts/PostList";

import SideBar from "../../componant/sidebar/SideBar";
import "./home.css"
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllPostsOnPageNumber } from "../../redux/silces/postSlice";
const HomePage = () => {
    const {posts}=useSelector(state=>state.post)
    
    const dispatch=useDispatch()
     useEffect(()=>{
    window.scrollTo(0,0)
    dispatch(getAllPostsOnPageNumber(1))
  },[dispatch])
    return (  
        <section className="home">
            <div className="home-hero-header">
                <div className="home-hero-header-lyout">
                    <h1 className="home-title">Wellcom to blog</h1>
                </div>
            </div>
            <div className="home-latest-post">latest post</div>
            <div className="home-container">
                <PostList posts={posts}/>
                <SideBar  />
            </div>
            <div className="home-see-posts-link">
                <Link className="posts-link" to={`/posts`}>
                see all posts
                </Link>
            </div>
        </section>
    );
}
 
export default HomePage;