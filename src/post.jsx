export default function Post({post}){

  // destructuring post
  const {body, id, title} = post;

  return (
    <div className="card">
      <h3>User ID: {id}</h3>
      <h4>Title: {title}</h4>
      <p>Body: {body}</p>
    </div>
  )
}