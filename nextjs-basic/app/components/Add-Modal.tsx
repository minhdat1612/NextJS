"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import { mutate } from "swr";
interface Iprops {
  showAddModal: boolean;
  setShowAddModal: (v: boolean) => void;
}
const AddModal = (props: Iprops) => {
  const { showAddModal, setShowAddModal } = props;
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [content, setContent] = useState<string>("");
  if (!showAddModal) return null;
  const handleAddUser = () => {
    if (!title) {
      toast.error("No empty title!");
      return;
    }
    if (!author) {
      toast.error("No empty author!");
      return;
    }
    if (!content) {
      toast.error("No empty conent!");
      return;
    }
    fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, author, content }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res) {
          toast.success("Create succeed!");
          handleCloseModal();
          mutate("http://localhost:8000/blogs");
        }
      });
    // toast.success("Create successed. . .!");
  };
  const handleCloseModal = () => {
    setTitle("");
    setAuthor("");
    setContent("");
    setShowAddModal(false);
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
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
              value={content}
              onChange={(e) => setContent(e.target.value)}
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
          onClick={() => handleAddUser()}
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddModal;
