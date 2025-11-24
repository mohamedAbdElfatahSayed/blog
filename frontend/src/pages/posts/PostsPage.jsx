import { useEffect, useState } from 'react'
import Pagination from '../../componant/pagination/Pagination'
import PostList from '../../componant/posts/PostList'
import SideBar from '../../componant/sidebar/SideBar'
import {posts,categories} from "../../dummyData"
import "./post.css"
import { getAllPostsOnPageNumber } from '../../redux/silces/postSlice'
import { useDispatch, useSelector } from 'react-redux'
import { getPostCount } from '../../redux/silces/postSlice'
export default function PostsPage() {
    const POST_PER_PAGE=3;

  const {posts,postCount}=useSelector(state=>state.post)
  const [currentPage,setCurrentPage]=useState(1)
  const pages=Math.ceil(postCount/POST_PER_PAGE)
    const dispatch=useDispatch()
  useEffect(()=>{
    window.scrollTo(0,0)
    dispatch(getAllPostsOnPageNumber(currentPage))
  },[currentPage])
  useEffect(()=>{
    dispatch(getPostCount())
  },[dispatch])
  return (
  <>
   <section className='posts-section'>
    <PostList posts={posts}/>
    <SideBar categories={categories}/>
   </section>
   <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} pages={pages}/>
   </>
  )
}
