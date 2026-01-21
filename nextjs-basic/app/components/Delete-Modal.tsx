"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { mutate } from "swr";
interface Iprops {
  showDeleteModal: boolean;
  setShowDeleteModal: (v: boolean) => void;
  blogItem: IBlog;
  setBlogItem: (value: IBlog) => void;
}
const DeleteModal = (props: Iprops) => {
  const emptyBlog: IBlog = {
    id: 0,
    title: "",
    author: "",
    content: "",
  };

  const { showDeleteModal, setShowDeleteModal, blogItem, setBlogItem } = props;
  const [form, setForm] = useState<IBlog>(emptyBlog);
  useEffect(() => {
    if (blogItem) setForm(blogItem);
  }, [blogItem]);
  if (!showDeleteModal) return null;

  const handleDeleteUser = () => {
    fetch(`http://localhost:8000/blogs/${form.id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => {
        if (res) {
          toast.success("Delete succeed!");
          handleCloseModal();
          mutate("http://localhost:8000/blogs");
        }
      });
  };
  const handleCloseModal = () => {
    setShowDeleteModal(false);
  };

  return (
    // The backdrop overlay
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm mx-auto min-w-150">
        <div className="text-center ">DELETE</div>
        <button
          onClick={() => handleCloseModal()}
          className="mt-4 bg-gray-500  hover:bg-gray-700 text-white font-bold py-2 px-4 mr-4 rounded"
        >
          Close
        </button>
        <button
          onClick={() => handleDeleteUser()}
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteModal;
