import BlogContext, { useBlogs } from "./BlogContext";
import AddBlog from "./AddBlog";
import BlogList from "./BlogList";

function BlogCount() {
  const { blogs } = useBlogs();
  return <h3>Total Blogs: {blogs.length}</h3>;
}

function App() {
  return (
    <BlogContext>
      <BlogCount />
      <AddBlog />
      <BlogList />
    </BlogContext>
  );
}

export default App;
