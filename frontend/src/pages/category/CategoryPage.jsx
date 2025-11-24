import { Link, useParams } from "react-router-dom";
import PostList from "../../componant/posts/PostList";
// import { posts } from "../../dummyData";
import "./category.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getPostsOnCategory } from "../../redux/silces/postSlice";
const CategoryPage = () => {
  const { category } = useParams();
  const { postCat } = useSelector((state) => state.post);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getPostsOnCategory(category));
  }, [category]);
  return (
    <section className="category">
      {postCat.length === 0 ? (
        <>
          <div className="no-posts-cat">
            <h2 className="no-posts-category-title">
              no posts in <span className="no-posts-category">{category}</span>  category
            </h2>
            <Link to={"/posts"}>
              <button className="back-to-posts-btn">back to posts</button>
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 className="category-title">post base on {category}</h1>
          <PostList posts={postCat} />
        </>
      )}
    </section>
  );
};

export default CategoryPage;
