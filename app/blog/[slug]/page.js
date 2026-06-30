"use client"
import { useSearchParams } from 'next/navigation';
import React, {useEffect, useState} from 'react';
import Link from 'next/link';

function Slug({params}) {
  const [blogPost,setBlogPost] = useState([]);
  const [second,setSecond] = useState("");
  console.log(params.slug, "slugvalue");
  const searchParams = useSearchParams();
  const id = searchParams.get('id')
  console.log(id,"All Slug");
  useEffect(() => {
    fetch(`http://localhost:3000/blogsApi/getAllBlogs/api?id=${id}`)
      .then(response => response.json())
      .then((data) => {
        console.log(data);
        setBlogPost(data);
      });

      fetch('https://timeapi.io/api/time/current/zone?timeZone=Europe%2FAmsterdam')
      .then(response => response.json())
      .then((data) => {
        console.log(data, "MYtIMEZONE");
        setSecond(data.seconds);
      });
      
  },[]);
    
  return (
    <div>
      {blogPost.length > 0 && blogPost[0].key == params.slug ? (
    blogPost.map((info, index) => (
        <div key={index}>
          <h1>Title: {info.title}</h1>
          <p>Content: {info.content}</p>
          <p>Author: {info.author}</p>
          <h1>{second}</h1>
        </div>
    ))
  ) : (
    <p>No blog posts found: {params.slug}</p>
  )}
      <Link href="/">Home</Link>
    </div>
  )
}

export default Slug
