import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogApi";
import BlogCard from "../components/BlogCard";
import BlogSkeleton from "../components/BlogSkeleton";
import { Blog } from "../types/blog";

interface BlogListProps {
  onSelect: (id: number) => void;
}

const BlogList = ({ onSelect }: BlogListProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <BlogSkeleton />;
  if (isError)
    return <p className="text-red-500">Error loading blogs</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
      {data?.map((blog: Blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onClick={() => onSelect(blog.id!)}
        />
      ))}
    </div>
  );
};

export default BlogList;
