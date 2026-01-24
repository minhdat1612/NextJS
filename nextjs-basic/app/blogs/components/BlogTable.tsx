"use client";

import { useState } from "react";
import Link from "next/link";
import { useModal } from "@/app/hooks/useModal";
import { Modal } from "../modals/layout";
import AddBlogModal from "../modals/AddBlogModal";
import EditBlogModal from "../modals/EditBlogModal";
import DeleteBlogModal from "../modals/DeleteBlogModal";

interface IProps {
  blogs: IBlog[];
}
const BlogTable = (props: IProps) => {
  const { blogs } = props;
  const editModal = useModal<IBlog>();
  const deleteModal = useModal<number>();
  const addModal = useModal();

  return (
    <div className="main max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between my-4 ">
        <div className="self-center">Table Blogs</div>
        <button
          onClick={() => addModal.open()}
          className="cursor-pointer bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Add new
        </button>
      </div>

      <table className="min-w-full border-collapse bg-white">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left text-sm font-semibold">No</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Title</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Author</th>
            <th className="border px-4 py-2 text-left text-sm font-semibold">Content</th>
            <th className="border px-4 py-2 text-center text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="border">
          {blogs.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                No data available
              </td>
            </tr>
          )}
          {blogs?.map((blog) => {
            return (
              <tr key={blog.id}>
                <td className="border px-4 py-2">{blog.id}</td>
                <td className="border px-4 py-2">{blog.title}</td>
                <td className="border px-4 py-2">{blog.author}</td>
                <td className="border px-4 py-2">{blog.content}</td>
                <td className="border-gray-300 dark:border-gray-700 inline-flex  text-center w-fit px-4 py-2">
                  <Link
                    className="cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full ml-2"
                    href={`/blogs/${blog.id}`}
                  >
                    View
                  </Link>
                  <button
                    className="cursor-pointer bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-full ml-4"
                    onClick={() => editModal.open(blog)}
                  >
                    Edit
                  </button>
                  <button
                    className="cursor-pointer bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full ml-4"
                    onClick={() => deleteModal.open(blog.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Modal open={addModal.isOpen} onClose={addModal.close}>
        <AddBlogModal onClose={addModal.close} />
      </Modal>
      <Modal open={editModal.isOpen} onClose={editModal.close}>
        {editModal.data && <EditBlogModal blog={editModal.data} onClose={editModal.close} />}
      </Modal>
      <Modal open={deleteModal.isOpen} onClose={deleteModal.close}>
        <p className="text-center text-lg">Delete blog ID {deleteModal.data}?</p>
        {deleteModal.data && (
          <DeleteBlogModal onClose={deleteModal.close} blogID={deleteModal.data} />
        )}
      </Modal>
    </div>
  );
};

export default BlogTable;
