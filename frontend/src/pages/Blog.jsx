import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5000/api/blog')
      .then((res) => res.json())
      .then((data) => { setPosts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="page-loading"><div className="spinner" /></div>

  return (
    <div className="page blog-page">
      <div className="container">
        <h2>Blog</h2>
        {posts.length === 0 ? (
          <p className="blog-empty">No posts yet. Check back soon!</p>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <article key={post._id} className="blog-card card">
                <div className="blog-meta">
                  <time>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                  <span className="blog-author">{post.author}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                {post.tags?.length > 0 && (
                  <div className="blog-tags">
                    {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                )}
                <Link to={`/blog/${post.slug}`} className="blog-read-more">Read More &rarr;</Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
