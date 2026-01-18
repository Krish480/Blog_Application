import { Blog } from "../types/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  blog: Blog;
  onClick: () => void;
}

const BlogCard = ({ blog, onClick }: BlogCardProps) => {
  return (
    <Card
      onClick={onClick}
      className="cursor-pointer w-full hover:shadow-md transition hover:ring-2 hover:ring-primary/40"
    >
      <img
        src={blog.coverImage}
        alt={blog.title}
        className="h-40 w-full object-cover rounded-t-lg"
      />

      <CardContent className="space-y-2">
        <div className="flex gap-2 flex-wrap">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>

        <h2 className="text-lg font-semibold">{blog.title}</h2>

        <p className="text-sm text-muted-foreground">
          {blog.description}
        </p>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
