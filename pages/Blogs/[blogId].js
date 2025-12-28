import { useRouter } from "next/router";
import BlogDetail from "../../components/Blogs/BlogDetail";
import axios from "axios";
import { useEffect, useState, useCallback } from "react";

function BlogId() {
  const router = useRouter();
  const { blogId } = router.query;

  const [blogData, setBlogData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBlogData = useCallback(async () => {
    try {
      const response = await axios.get(`https://dummyjson.com/posts/${blogId}`);

      console.log("response is coming");
      console.log(response.data);
      setBlogData(response.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  });
  useEffect(() => {
    getBlogData();
  }, []);

  //   let temp = [];
  //   for (let i = 0; i < blogData.length; i++) {
  //     temp.push(blogData[i].title);
  //   }
  //   console.log("this is temp");
  //   console.log(temp);
  //   setSingleBlogData(temp);

  return (
    <>
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        <BlogDetail
          title={blogData.title}
          description={blogData.body}
          tags={blogData.tags}
        />
      )}
    </>
  );
}

export default BlogId;
