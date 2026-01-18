import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogApi";
import BlogCard from "../components/BlogCard";
import BlogSkeleton from "../components/BlogSkeleton";
import { Blog } from "../types/blog";

const BlogList = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <BlogSkeleton />;
  if (isError)
    return <p className="text-red-500">Error loading blogs</p>;

  return (
    <div className="grid lg:grid-cols-2 xl:grid-cols-2 gap-6">
      {data?.map((blog: Blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogList;
