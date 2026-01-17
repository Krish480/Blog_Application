import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogApi";
import BlogCard from "../components/BlogCard";
import BlogSkeleton from "../components/BlogSkeleton";

const BlogList = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <BlogSkeleton />;
  if (isError) return <p className="text-red-500">Error loading blogs</p>;

  return (
    <div className="space-y-4">
      {data?.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogList;
