import React, { useEffect, useState } from 'react'

const Post = () => {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => setPosts(data))
            .catch(error => console.log(error));
    }, []);
  return (
    <div>
        <h1>Posts</h1>
        {posts.length === 0 ? (
            <p>No posts...</p>
        ) : (
            <ul>
                {posts.map(post => (
                    <li>{post.body}</li>
                ))}
            
            </ul>
        )}
    </div>
  )
}

export default Post