import { useState } from "react";
import BlogList from "./BlogList";
import BlogDetail from "./BlogDetails";

const BlogPage = () => {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className=" w-full gap-6">
      <section className="flex flex-row  w-full" >
        <BlogList onSelect={setSelectedBlogId} />
      </section>

      <section className="lg:col-span-2">
        <BlogDetail blogId={selectedBlogId} />
      </section>
    </div>
  );
};

export default BlogPage;
