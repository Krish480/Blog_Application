import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogApi";
import { Blog } from "../types/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogDetailProps {
  blogId: number | null;
}

const BlogDetail = ({ blogId }: BlogDetailProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId as number),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="text-center text-muted-foreground mt-10">
        Select a blog from the list to read
      </div>
    );
  }

  if (isLoading) {
    return <p className="text-muted-foreground">Loading blog...</p>;
  }

  if (isError) {
    return <p className="text-red-500">Failed to load blog</p>;
  }

  const blog = data as Blog;

  return (
    <Card>
      <CardContent className="space-y-6 p-6">
        {/* Cover Image */}
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full max-h-72 object-cover rounded-lg"
        />

        {/* Categories */}
        <div className="flex gap-2 flex-wrap">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold leading-tight">
          {blog.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-muted-foreground">
          {new Date(blog.date).toDateString()}
        </p>

        {/* Content */}
        <p className="leading-relaxed text-gray-700">
          {blog.content}
        </p>
      </CardContent>
    </Card>
  );
};

export default BlogDetail;
