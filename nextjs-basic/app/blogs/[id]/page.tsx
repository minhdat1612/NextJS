"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const ViewDetailBlog = () => {
  const [blog, setBlog] = useState<IBlog>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`http://localhost:8000/blogs/${id}`);
      const data = await res.json();
      setBlog(data);
    };
    fetchData();
  }, []);
  return (
    <div>
      <span>id: {id}</span>
      <div className="max-w-sm rounded overflow-hidden shadow-lgmain max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={"/blogs"}
          className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full my-8"
        >
          Back
        </Link>
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">{blog?.title}</div>
          <p className="text-gray-700 text-base">{blog?.content}</p>
        </div>
        <div className="px-6 pt-4 pb-2">
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
            {blog?.author}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailBlog;
