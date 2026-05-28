import { Link } from "react-router-dom";

function Blogs() {
  const blogData = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "JavaScript Tips" },
    { id: 3, title: "Web Development Guide" }
  ];

  return (
    <div>
      <h2>Blogs List</h2>

      {blogData.map((blog) => (
        <div key={blog.id}>
          <Link to={`/blog/${blog.id}`}>
            {blog.title}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Blogs;