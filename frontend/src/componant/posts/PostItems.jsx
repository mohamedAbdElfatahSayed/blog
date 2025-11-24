import { Link } from "react-router-dom";
import "./postitems.css";
const PostItems = ({profile, username,userId,post }) => {
  const profileLinke=userId?`/profile/${userId}`:`/profile/${post?.user?._id}`
    return (
    <div className="post-item">
    <div className="post-items">
        <div className="post-item-image-wrapper">
        <img
          src={post?.image?.url}
          alt="item-image"
          className="post-item-image"
        ></img>
      </div>
      <div className="post-item-info-wrapper">
        <div className="post-item-info">
          <div className="post-item-author">
              <img
                src={profile?profile?.profilePhoto?.url:post?.user?.profilePhoto?.url}
                alt="author"
                className="post-item-author-image"
              />
        
            <strong>Author: </strong>
            <Link
              className="post-item-username"
              to={profileLinke}
            >
              {username?username:post?.user?.username}
            </Link>
          </div>
          <div className="post-item-date">
            {new Date(post?.createdAt).toDateString()}
          </div>
        </div>
        <div className="post-item-details">
          <h4 className="post-item-title">{post?.title}</h4>
          <Link
            to={`/posts/categories/${post?.category}`}
            className="post-item-category"
          >
            {post?.category}
          </Link>
        </div>
        <p className="post-item-description">
          {post?.description} //
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti
          dicta vitae voluptate optio sequi natus perferendis hic corporis
          asperiores nostrum. Incidunt eos eum facere corrupti tempora rem sit
          dicta officiis? Lorem ipsum dolor sit amet consectetur adipisicing
          elit . Dicta dolorem tempora quaerat, unde harum exercitationem,
          maiores dolorum laborum beatae vel saepe perspiciatis excepturi
          voluptate! Rem esse perspiciatis id optio odit.
        </p>
        <Link className="post-item-link" to={`/posts/details/${post?._id}`}>
          Read More..
        </Link>
      </div>
    </div>
    </div>
  );
};

export default PostItems;
