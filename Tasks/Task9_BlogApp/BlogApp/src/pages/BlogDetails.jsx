import { useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();

  return (
    <div>
      <h2>Blog Details</h2>
      <p>Showing details for Blog ID: {id}</p>
    </div>
  );
}

export default BlogDetails;