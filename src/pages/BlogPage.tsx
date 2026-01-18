import { useState } from "react";
import BlogList from "./BlogList";
import BlogDetail from "./BlogDetail";

const BlogPage = () => {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  // Initial full-grid view
  if (!selectedBlogId) {
    return (
      <div className="max-w-7xl mx-auto">
        <BlogList onSelect={setSelectedBlogId} />
      </div>
    );
  }

  // Split layout when blog selected
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* LEFT */}
      <aside className="lg:col-span-1">
        <BlogList onSelect={setSelectedBlogId} />
      </aside>

      {/* RIGHT */}
      <main className="lg:col-span-2 space-y-12">
        {/* Selected blog */}
        <BlogDetail blogId={selectedBlogId} />

        {/* More blogs */}
        <section>
          <h2 className="text-xl font-semibold mb-6">
            More Blogs
          </h2>

          <BlogList onSelect={setSelectedBlogId} />
        </section>
      </main>
    </div>
  );
};

export default BlogPage;
