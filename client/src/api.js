const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, method = 'GET', body) {
  const res = await fetch(`${API}/api/posts${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}

export const getPosts = () => request('')
export const addPost = (post) => request('', 'POST', post)
export const deletePost = (id) => request(`/${id}`, 'DELETE')
export const addComment = (id, comment) => request(`/${id}/comments`, 'POST', { comment })
