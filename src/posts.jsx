import { Suspense, use } from "react"
import Post from "./post"

export default function Posts({ postsPromiss }) {

  const posts = use(postsPromiss)
  console.log(posts)
  return (
    <>
      <div className="card-container">
        <h2>User Posts Under Bellow</h2>
        <div className="grid">
          {
            posts.map(post => <Post key={post.id} post={post}></Post>)
          }
        </div>
      </div>
    </>
  )
}