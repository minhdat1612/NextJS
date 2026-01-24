"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import useSWR, { mutate } from "swr";
import { useRouter } from "next/navigation";
interface AddBlogModalProps {
  onClose: () => void;
}
const defaultFormData: TableFormData = {
  title: "",
  author: "",
  content: "",
};

const AddBlogModal = (props: AddBlogModalProps) => {
  const { onClose } = props;
  const initialData = defaultFormData;
  const [formData, setFormData] = useState<TableFormData>(initialData);
  const router = useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSave = () => {
    if (!formData.title) {
      toast.error("No empty title!");
      return;
    }
    if (!formData.author) {
      toast.error("No empty author!");
      return;
    }
    if (!formData.content) {
      toast.error("No empty conent!");
      return;
    }
    fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: formData.title,
        author: formData.author,
        content: formData.content,
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res) {
          toast.success("Create succeed!");
          onClose();
          router.refresh();
        }
      });
  };
  return (
    // The backdrop overlay
    <div className="add-blog-modal">
      <div className="mb-3">
        <label className="mb-1 block text-sm font-medium">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={(e) => handleChange(e)}
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter title"
        />
      </div>
      {/* Author */}
      <div className="mb-3">
        <label className="mb-1 block text-sm font-medium">Author</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={(e) => handleChange(e)}
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter author"
        />
      </div>

      {/* Content */}
      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium">Content</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={(e) => handleChange(e)}
          rows={4}
          className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter content"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-2">
        <button
          onClick={() => onClose()}
          className="rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
        >
          Close
        </button>
        <button
          onClick={() => handleSave()}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddBlogModal;
