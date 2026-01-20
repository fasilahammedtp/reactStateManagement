import { useState } from "react";
import { useBlogs } from "./BlogContext";

function AddBlog() {
  const [title, setTitle] = useState("");
  const { addBlog } = useBlogs();

  return (
    <div>
      <input value={title} placeholder="Enter blog title" onChange={(e) => setTitle(e.target.value)}/>
      <button onClick={() => {
          addBlog(title);
          setTitle("");
        }}>Add</button>
    </div>
  );
}
export default AddBlog;
