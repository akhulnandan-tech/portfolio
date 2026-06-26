import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:5000/api/blog/${slug}`)
      .then((res) => res.json())
      .then((data) => { setPost(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="page-loading"><div className="spinner" /></div>
  if (!post) return <div className="page"><div className="container"><h2>Post not found</h2><Link to="/blog" className="btn btn-outline">Back to Blog</Link></div></div>

  return (
    <div className="page blog-post-page">
      <div className="container">
        <Link to="/blog" className="back-link">&larr; Back to Blog</Link>
        <article className="blog-post-article">
          <div className="blog-post-meta">
            <time>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            <span> · </span>
            <span>{post.author}</span>
          </div>
          <h1 className="blog-post-title">{post.title}</h1>
          {post.tags?.length > 0 && (
            <div className="blog-tags">
              {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
          )}
          <div className="blog-post-content">
            {post.content.split('\n').map((line, i) => line ? <p key={i}>{line}</p> : <br key={i} />)}
          </div>
        </article>
      </div>
    </div>
  )
}
