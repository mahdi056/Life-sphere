import { useContext, useState } from "react"; 

import axios from "axios";
import { AuthContext } from "./Provider/AuthProvider";
import { toast, ToastContainer } from "react-toastify";

const AddBlog = () => {
  const { user } = useContext(AuthContext);
  const [content, setContent] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content) return alert("Blog content cannot be empty");

    const blogData = {
      author: user?.displayName || "Anonymous",
      content,
      createdAt: new Date()
    };

    try {
      const { data } = await axios.post("http://localhost:5000/blogs", blogData);
      if (data.insertedId) {
        setSuccess("Blog posted successfully!");
        toast.success('Blogs Posted Successfully!!!',{
            position: 'top-center',
            autoClose: 2000
        })
        setContent("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4">
        <ToastContainer></ToastContainer>
      <h2 className="text-2xl font-bold mb-4">Add a Blog</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your blog here..."
          className="w-full border rounded p-2 mb-4"
          rows={6}
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Post Blog
        </button>
      </form>
      {success && <p className="text-green-600 mt-2">{success}</p>}
    </div>
  );
};

export default AddBlog;
