import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function HomeBlog() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/blog')
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 3)))
      .catch(() => {})
  }, [])

  if (posts.length === 0) return null

  return (
    <section id="home-blog">
      <div className="container">
        <h2>Latest Posts</h2>
        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post._id} className="blog-card card">
              <div className="blog-meta">
                <time>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              </div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="blog-read-more">Read More &rarr;</Link>
            </article>
          ))}
        </div>
        <div className="blog-view-all">
          <Link to="/blog" className="btn btn-outline">View All Posts</Link>
        </div>
      </div>
    </section>
  )
}
