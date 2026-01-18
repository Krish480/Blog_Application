import CreateBlogForm from "../components/CreateBlogForm";

const CreateBlogPage = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Create New Blog
      </h1>

      <CreateBlogForm />
    </div>
  );
};

export default CreateBlogPage;
