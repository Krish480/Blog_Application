import Layout from "./layout/Layout";
import { Routes, Route, Navigate } from "react-router-dom";
import BlogPage from "./pages/BlogPage";
import CreateBlogPage from "./pages/CreateBlogPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/blogs" />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/create-blog" element={<CreateBlogPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
