import { useBlogs} from "./BlogContext";

function BlogList(){
  const{blogs}=useBlogs();

  return (
    <div>
      {blogs.map((b)=>(
        <p key={b.id}>{b.title}</p>
      ))}
    </div>
  )
}

export default BlogList;
