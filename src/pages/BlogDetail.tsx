import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogApi";
import { Blog } from "../types/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface BlogDetailProps {
  blogId: number | null;
}

const BlogDetail = ({ blogId }: BlogDetailProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId as number),
    enabled: Boolean(blogId),
    staleTime: 1000 * 60 * 5,
  });

  if (!blogId) {
    return (
      <Card className="h-full flex items-center justify-center border-dashed">
        <CardContent className="text-center space-y-4 py-20">
          <h2 className="text-xl font-semibold">
            Select a blog to read
          </h2>
          <p className="text-muted-foreground max-w-sm">
            Choose a blog from the left to view its full content,
            insights, and details here.
          </p>
        </CardContent>
      </Card>
    );
  }


  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 space-y-4">
          <Skeleton className="h-60 w-full rounded-lg" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (isError || !data) {
    return (
      <Card>
        <CardContent className="p-6 text-red-500">
          Unable to load blog details.
        </CardContent>
      </Card>
    );
  }

  const blog: Blog = data;

  return (
    <Card className="overflow-hidden border shadow-sm">
      {/* Hero / Cover Image */}
      <div className="relative">
        <img
          src={blog.coverImage}
          alt={blog.title}
          loading="lazy"
          className="w-full h-[220px] md:h-[360px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <CardContent className="p-6 md:p-10">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {blog.category.map((cat) => (
              <Badge key={cat} variant="secondary">
                {cat}
              </Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            {blog.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              {new Date(blog.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span>•</span>
            <span>5 min read</span>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-border" />

          {/* Blog Content */}
          <article className="prose prose-gray max-w-none prose-headings:scroll-mt-24">
            {blog.content}
          </article>
        </div>
      </CardContent>
    </Card>
  );

};

export default BlogDetail;
