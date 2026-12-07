import React, { useState , useEffect} from 'react';
import axios from "axios"
import { useNavigate } from 'react-router-dom';


const Feed = () => {
    // posts array stores the array of objects returned by the DB
    const[posts,setPosts]=useState([
        {
            _id : '1',
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuNgDgl6Si5jmmbY08i7zg4OHzjdo64FoffduHN32SQw&s=10",
            caption :"Word to Pdf convertor"
        }
    ])

    // to control calling api and rendering application feed page
    useEffect (()=>{
      axios.get("http://localhost:3000/posts")
      .then((res)=>{
        setPosts(res.data.posts)
      })
    },[])

    const navigate = useNavigate();
    const handleCreate = () =>{
      navigate("/create-post");
    };

    const handleDelete = async (id) =>{
      axios.delete(`http://localhost:3000/posts/${id}`)
      .then((res)=>{
        console.log("post deleted")
      }).catch((err)=>{
        console.log(err)
      })
      // to refresh page
      setPosts((prevPosts) =>
        prevPosts.filter((post) => post._id !== id)
      );
    };

  return (
    <div className="flex min-h-screen flex-col items-center justify-start gap-3">
      <div className='black font-bold text-2xl text-center'>Feed</div>
      <button onClick={handleCreate} className='w-20% rounded-lg bg-blue-500 text-white p-2'>Create Post</button>
      <div className='w-full px-4'>
        {posts.length > 0 ? 
        (posts.map((post) =>(
            <div key={post._id} className="mx-auto mb-3 w-full max-w-lg rounded-xl bg-slate-200 p-6">
                <img src={post.image} alt={post.caption}/>
                <p>{post.caption}</p>
                <button onClick={() => handleDelete(post._id)} className='w-20% max-w-30% p-2 rounded-lg bg-blue-300 font-semibold'>
                  Delete
                </button>
            </div>
         ) )
        ) : (<h2>no posts available</h2>)}
      </div>
    </div>
  )
}

export default Feed
