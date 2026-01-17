import { useState } from "react";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetails";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold">CA Monk Blog</h1>
          <p className="text-muted-foreground mt-1">
            Articles on finance, technology and career growth
          </p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-1">
          <BlogList onSelect={setSelectedBlogId} />
        </section>

        <section className="md:col-span-2">
          <BlogDetail blogId={selectedBlogId} />
        </section>
      </main>
    </div>
  );
}

export default App;
