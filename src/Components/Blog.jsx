import { useEffect, useState } from "react";
import axios from "axios";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/blogs");
        // Sort blogs by newest first
        const sorted = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setBlogs(sorted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <p className="text-center mt-4">Loading blogs...</p>;
  }

  if (blogs.length === 0) {
    return <p className="text-center mt-4">No blogs found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Latest Blogs</h2>
      {blogs.map((blog) => (
        <div key={blog._id} className="border rounded-lg p-4 mb-6 shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-gray-700">{blog.author}</span>
            <span className="text-gray-500 text-sm">
              {new Date(blog.createdAt).toLocaleString()}
            </span>
          </div>
          <p className="text-gray-800 whitespace-pre-line">{blog.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Blog;
