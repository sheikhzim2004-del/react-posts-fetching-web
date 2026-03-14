import { Suspense } from 'react'
import './App.css'
import Posts from './posts'


const postsFetching = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json()
}

function App() {

  const postsPromiss = postsFetching()


  return (
    <>
      <section id="center">
        
        <div>
          <h1>Get started</h1>
          <Suspense fallback={<h4>Loding posts....</h4>}>
            <Posts postsPromiss={postsPromiss}></Posts>
          </Suspense>
        </div>
        
      </section>
    </>
  )
}

export default App
