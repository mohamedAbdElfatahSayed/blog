import PostItems from "./PostItems";
const PostList = ({posts}) => {
    

    return ( 
        <div className="post-list">
         {posts?.map(post=><PostItems post={post} key={post._id} />)}
        </div>
     );
}
 
export default PostList;