"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { mutate } from "swr";
interface Iprops {
  showEditModal: boolean;
  setShowEditModal: (v: boolean) => void;
  blogItem: IBlog;
  setBlogItem: (value: IBlog) => void;
}
const EditModal = (props: Iprops) => {
  const emptyBlog: IBlog = {
    id: 0,
    title: "",
    author: "",
    content: "",
  };
  const [form, setForm] = useState<IBlog>(emptyBlog);
  const { showEditModal, setShowEditModal, blogItem, setBlogItem } = props;

  useEffect(() => {
    if (blogItem) setForm(blogItem);
  }, [blogItem]);

  if (!showEditModal || !blogItem) return null;
  const handleEditUser = () => {
    if (!form.title) {
      toast.error("No empty title!");
      return;
    }
    if (!form.author) {
      toast.error("No empty author!");
      return;
    }
    if (!form.content) {
      toast.error("No empty conent!");
      return;
    }
    fetch(`http://localhost:8000/blogs/${form.id}`, {
      method: "PATCH",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: form.title, author: form.author, content: form.content }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res) {
          toast.success("Edit succeed!");
          handleCloseModal();
          mutate("http://localhost:8000/blogs");
        }
      });
    // toast.success("Create successed. . .!");
  };
  const handleCloseModal = () => {
    setShowEditModal(false);
  };

  return (
    // The backdrop overlay
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm mx-auto min-w-150">
        <form className="w-100%">
          <div className="box-input flex w-100% mb-2">
            <label htmlFor="title-input" className="mb-2 inline-block min-w-20">
              Title
            </label>
            <input
              className="border border-black rounded-sm w-80"
              value={form?.title}
              onChange={(e) =>
                setForm((prev) => (prev ? { ...prev, title: e.target.value } : prev))
              }
              name="query"
              placeholder=". . ."
              id="title-input"
            />
          </div>
          <div className="box-author">
            <label htmlFor="author-input" className="mb-2 inline-block min-w-20">
              Author
            </label>
            <input
              className="border border-black rounded-sm w-80"
              value={form?.author}
              onChange={(e) =>
                setForm((prev) => (prev ? { ...prev, author: e.target.value } : prev))
              }
              name="query"
              placeholder=". . ."
              id="author-input"
            />
          </div>
          <div className="box-content">
            <label htmlFor="content-input" className="mb-2 inline-block min-w-20 ">
              Content
            </label>
            <input
              className="border border-black rounded-sm w-80"
              value={form?.content}
              onChange={(e) =>
                setForm((prev) => (prev ? { ...prev, content: e.target.value } : prev))
              }
              name="query"
              placeholder=". . ."
              id="content-input"
            />
          </div>
        </form>
        <button
          onClick={() => handleCloseModal()}
          className="mt-4 bg-gray-500  hover:bg-gray-700 text-white font-bold py-2 px-4 mr-4 rounded"
        >
          Close
        </button>
        <button
          onClick={() => handleEditUser()}
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default EditModal;
