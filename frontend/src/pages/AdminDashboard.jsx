import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:5000/api/admin'
const headers = () => ({ 'Content-Type': 'application/json', 'x-admin-key': sessionStorage.getItem('admin_key') })

export default function AdminDashboard() {
  const [tab, setTab] = useState('messages')
  const [messages, setMessages] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const key = sessionStorage.getItem('admin_key')
    if (!key) { navigate('/admin'); return }
    Promise.all([
      fetch(`${API}/messages`, { headers: headers() }).then(r => r.json()),
      fetch(`${API}/posts`, { headers: headers() }).then(r => r.json()),
    ]).then(([msgs, blogPosts]) => {
      setMessages(msgs)
      setPosts(blogPosts)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [navigate])

  const markRead = async (id) => {
    await fetch(`${API}/messages/${id}/read`, { method: 'PUT', headers: headers() })
    setMessages((prev) => prev.map(m => m._id === id ? { ...m, read: true } : m))
  }

  const deleteMessage = async (id) => {
    await fetch(`${API}/messages/${id}`, { method: 'DELETE', headers: headers() })
    setMessages((prev) => prev.filter(m => m._id !== id))
  }

  const deletePost = async (id) => {
    if (!confirm('Delete this post?')) return
    await fetch(`${API}/posts/${id}`, { method: 'DELETE', headers: headers() })
    setPosts((prev) => prev.filter(p => p._id !== id))
  }

  const logout = () => {
    sessionStorage.removeItem('admin_key')
    navigate('/admin')
  }

  if (loading) return <div className="page-loading"><div className="spinner" /></div>

  return (
    <div className="admin-page">
      <div className="admin-dashboard">
        <div className="admin-header">
          <h2>Admin Dashboard</h2>
          <button onClick={logout} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Logout</button>
        </div>
        <div className="admin-tabs">
          <button className={`admin-tab ${tab === 'messages' ? 'active' : ''}`} onClick={() => setTab('messages')}>
            Messages ({messages.length})
          </button>
          <button className={`admin-tab ${tab === 'posts' ? 'active' : ''}`} onClick={() => setTab('posts')}>
            Blog Posts ({posts.length})
          </button>
        </div>

        {tab === 'messages' && (
          <div className="admin-list">
            {messages.length === 0 ? <p className="admin-empty">No messages yet.</p> : (
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Message</th><th>Date</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {messages.map(m => (
                    <tr key={m._id} className={!m.read ? 'unread' : ''}>
                      <td>{m.name}</td>
                      <td>{m.email}</td>
                      <td className="msg-preview">{m.message.slice(0, 60)}{m.message.length > 60 ? '...' : ''}</td>
                      <td>{new Date(m.createdAt).toLocaleDateString()}</td>
                      <td>{m.read ? '✓ Read' : '○ New'}</td>
                      <td className="admin-actions">
                        {!m.read && <button onClick={() => markRead(m._id)} className="admin-btn small">Mark Read</button>}
                        <button onClick={() => deleteMessage(m._id)} className="admin-btn small danger">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'posts' && (
          <div className="admin-list">
            {posts.length === 0 ? <p className="admin-empty">No blog posts yet.</p> : (
              <table className="admin-table">
                <thead>
                  <tr><th>Title</th><th>Author</th><th>Tags</th><th>Date</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {posts.map(p => (
                    <tr key={p._id}>
                      <td>{p.title}</td>
                      <td>{p.author}</td>
                      <td>{(p.tags || []).join(', ')}</td>
                      <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td className="admin-actions">
                        <button onClick={() => deletePost(p._id)} className="admin-btn small danger">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
