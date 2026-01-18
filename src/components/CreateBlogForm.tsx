import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogApi";
import { Blog } from "../types/blog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const CreateBlogForm = () => {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<Omit<Blog, "id">>({
    title: "",
    description: "",
    category: [],
    coverImage: "",
    content: "",
    date: new Date().toISOString(),
  });

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      setFormData({
        title: "",
        description: "",
        category: [],
        coverImage: "",
        content: "",
        date: new Date().toISOString(),
      });
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <Card className="shadow-sm">
      <CardContent className="space-y-4 p-6">
        <h2 className="text-lg font-semibold">Create New Blog</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            name="title"
            placeholder="Blog title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Input
            name="description"
            placeholder="Short description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <Input
            name="coverImage"
            placeholder="Cover image URL"
            value={formData.coverImage}
            onChange={handleChange}
            required
          />

          <Input
            name="category"
            placeholder="Categories (comma separated)"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                category: e.target.value.split(",").map((c) => c.trim()),
              }))
            }
          />

          <textarea
            name="content"
            placeholder="Blog content"
            className="w-full border rounded-md p-2 text-sm"
            rows={4}
            value={formData.content}
            onChange={handleChange}
            required
          />

          <Button className="w-full" type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Creating..." : "Create Blog"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreateBlogForm;
