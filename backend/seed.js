const mongoose = require('mongoose');
require('dotenv').config();

const BlogPost = require('./models/BlogPost');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

const posts = [
  {
    title: 'Getting Started with React in 2026',
    slug: 'getting-started-with-react-2026',
    excerpt: 'A comprehensive guide to building modern React applications with the latest tools and best practices.',
    content: `React continues to evolve rapidly, and 2026 brings exciting new features that make building user interfaces even more enjoyable.

In this post, I'll walk through the essential tools and patterns you need to know to build production-ready React applications today.

The React ecosystem has matured significantly. With the latest version, we get improved server components, better streaming support, and enhanced developer tooling. Let's dive into what matters most for building real applications.

First, understand the component model. Components are the building blocks of any React application. They let you split the UI into independent, reusable pieces. Think of them as JavaScript functions that return markup.

Next, learn about state management. Modern React encourages using hooks like useState and useReducer for local state. For global state, consider using Context or a lightweight library.

Finally, focus on performance. Use React.memo, useMemo, and useCallback judiciously. The React DevTools profiler is your best friend for identifying bottlenecks.`,
    author: 'Your Name',
    tags: ['React', 'JavaScript', 'Web Development'],
  },
  {
    title: 'Building RESTful APIs with Node.js and Express',
    slug: 'building-restful-apis-nodejs-express',
    excerpt: 'Learn how to design and implement scalable REST APIs using Node.js, Express, and MongoDB.',
    content: `REST APIs power most modern web applications. In this guide, I'll show you how to build a robust API using Node.js and Express.

We start with setting up the project structure. A well-organized codebase makes maintenance and scaling much easier. I recommend separating concerns into routes, controllers, models, and middleware.

Express makes routing straightforward. Use express.Router() to create modular route handlers. Group related endpoints together and apply middleware at the router level when possible.

Validation is crucial. Always validate incoming data before processing it. Libraries like Joi or Zod make this simple and declarative.

Error handling deserves special attention. Create a centralized error handler middleware that catches all errors and returns consistent responses. This makes debugging and client-side handling much easier.`,
    author: 'Your Name',
    tags: ['Node.js', 'Express', 'API', 'Backend'],
  },
  {
    title: 'CSS Grid vs Flexbox: When to Use What',
    slug: 'css-grid-vs-flexbox',
    excerpt: 'Understanding the differences between CSS Grid and Flexbox and choosing the right layout tool for your project.',
    content: `CSS Grid and Flexbox are both powerful layout tools, but they serve different purposes. Knowing when to use each will make your development workflow much smoother.

Flexbox is one-dimensional. It excels at distributing space along a single axis, either horizontally or vertically. Use it for navigation bars, centering content, card rows, and form layouts.

CSS Grid is two-dimensional. It works on rows and columns simultaneously. Use it for complex page layouts, image galleries, dashboard designs, and any layout that needs precise control over both axes.

The key insight: Flexbox is content-first (start with the items and let them determine the layout), while Grid is layout-first (define the grid structure and place items into it).

In practice, you'll often use both together. Grid for the overall page layout, and Flexbox for the components within each grid cell.`,
    author: 'Your Name',
    tags: ['CSS', 'Frontend', 'Web Design'],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    await BlogPost.deleteMany({});
    console.log('Cleared existing posts');

    await BlogPost.insertMany(posts);
    console.log(`Seeded ${posts.length} blog posts`);

    await mongoose.disconnect();
    console.log('Done');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
