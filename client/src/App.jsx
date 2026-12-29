import { useEffect, useState } from 'react'
import { getPosts, addPost, deletePost, addComment } from './api'

function Post({ post, onDelete, onComment }) {
  const [text, setText] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    if (await onComment(post._id, text.trim())) setText('')
  }

  return (
    <article className="card">
      <div className="post-header">
        <h2>{post.name}</h2>
        <button className="delete" onClick={() => onDelete(post._id)}>Delete</button>
      </div>
      <p>{post.content}</p>

      <ul>
        {post.comments.map((c, i) => (
          <li key={i}>{c.comment}</li>
        ))}
      </ul>

      <form className="row" onSubmit={submit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          aria-label="Comment"
        />
        <button>Comment</button>
      </form>
    </article>
  )
}

function App() {
  const [posts, setPosts] = useState([])
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  // Runs an API call, then reloads the posts. Returns false if it failed.
  async function run(action) {
    try {
      if (action) await action()
      setPosts(await getPosts())
      setError('')
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  useEffect(() => {
    run()
  }, [])

  async function submit(e) {
    e.preventDefault()
    if (name.trim() === '' || content.trim() === '') return
    if (await run(() => addPost({ name: name.trim(), content: content.trim() }))) {
      setName('')
      setContent('')
    }
  }

  return (
    <main className="page">
      <h1>Mini-Twitter</h1>
      {error && <p className="error">{error}</p>}

      <form className="card" onSubmit={submit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Title"
          aria-label="Title"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening?"
          aria-label="Content"
        />
        <button>Post</button>
      </form>

      {posts.map((post) => (
        <Post
          key={post._id}
          post={post}
          onDelete={(id) => run(() => deletePost(id))}
          onComment={(id, comment) => run(() => addComment(id, comment))}
        />
      ))}
    </main>
  )
}

export default App
