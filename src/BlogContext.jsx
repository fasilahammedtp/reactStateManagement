import { createContext, useContext, useState } from "react";

export const BlogData = createContext();

function BlogContext({ children }) {
  const [blogs, setBlogs] = useState([]);

  const addBlog = (title) => {
    setBlogs([...blogs,{id:Date.now(),title }]);
  };
  return (
    <BlogData.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogData.Provider>
  )
}

export default BlogContext;

export const useBlogs = () => useContext(BlogData);
