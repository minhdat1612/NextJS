import { Metadata } from "next";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}
export const metadata: Metadata = {
  title: "Detail Blog",
  description: "Blog detail page",
};

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;

  const blog = await fetch(`http://localhost:8000/blogs/${id}`).then((res) => res.json());

  return (
    <div className="flex justify-center my-8">
      <div className="w-full max-w-3xl rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
        <div className="rounded overflow-hidden shadow-lgmain max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={"/blogs"}
            className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full my-8"
          >
            Back
          </Link>
          <div className="px-6 py-4">
            <h3 className="mb-2 text-lg font-semibold text-gray-800">{blog?.title}</h3>
            <p className="text-gray-700 text-base">{blog?.content}</p>
          </div>
          <div className="px-6 pt-4 pb-2">
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
              {blog?.author}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
