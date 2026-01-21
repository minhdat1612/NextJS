"use client";

import { useState } from "react";
import AddModal from "./Add-Modal";
import EditModal from "./Edit-Modal";
import DeleteModal from "./Delete-Modal";
import Link from "next/link";

interface IProps {
  blogs: IBlog[];
}
const AppTable = (props: IProps) => {
  const { blogs } = props;
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [blogItem, setBlogItem] = useState<IBlog>();

  const handlEditBlog = (blog: IBlog) => {
    setShowEditModal(true);
    setBlogItem({ ...blog });
  };
  const handleDeleteBlog = (blog: IBlog) => {
    setShowDeleteModal(true);
    setBlogItem({ ...blog });
  };
  return (
    <div className="main max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between my-4 ">
        <div className="self-center">Table Blogs</div>
        <button
          onClick={() => setShowAddModal(true)}
          className="cursor-pointer bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Add new
        </button>
      </div>

      <AddModal showAddModal={showAddModal} setShowAddModal={setShowAddModal} />
      {blogItem && (
        <EditModal
          showEditModal={showEditModal}
          setShowEditModal={setShowEditModal}
          blogItem={blogItem}
          setBlogItem={setBlogItem}
        />
      )}
      {blogItem && (
        <DeleteModal
          showDeleteModal={showDeleteModal}
          setShowDeleteModal={setShowDeleteModal}
          blogItem={blogItem}
          setBlogItem={setBlogItem}
        />
      )}
      <table className="border-separate border-spacing-2 border border-gray-400 dark:border-gray-500 block">
        <thead>
          <tr>
            <th className="border border-gra-300 dark:border-gray-600">No</th>
            <th className="border border-gray-300 dark:border-gray-600">Title</th>
            <th className="border border-gray-300 dark:border-gray-600">Author</th>
            <th className="border border-gray-300 dark:border-gray-600">Content</th>
            <th className="border border-gray-300 dark:border-gray-600">Action</th>
          </tr>
        </thead>
        <tbody>
          {blogs?.map((blog) => {
            return (
              <tr key={blog.id}>
                <td className="border border-gray-300 dark:border-gray-700">{blog.id}</td>
                <td className="border border-gray-300 dark:border-gray-700">{blog.title}</td>
                <td className="border border-gray-300 dark:border-gray-700">{blog.author}</td>
                <td className="border border-gray-300 dark:border-gray-700">{blog.content}</td>
                <td className=" border-gray-300 dark:border-gray-700  text-center flex">
                  <Link
                    className="bg-white-500 hover:bg-gray-700 hover:text-white text-black font-bold border py-2 px-4 rounded-full ml-4"
                    href={`/blogs/${blog.id}`}
                  >
                    View
                  </Link>
                  <button
                    className="cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full ml-4"
                    onClick={() => handlEditBlog(blog)}
                  >
                    Edit
                  </button>
                  <button
                    className="cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full ml-4"
                    onClick={() => handleDeleteBlog(blog)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AppTable;
