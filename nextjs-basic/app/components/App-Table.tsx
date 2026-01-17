"use client";
interface IProps {
  blogs: IBlog[];
}
const AppTable = (props: IProps) => {
  const { blogs } = props;
  console.log("blogs: ", blogs);

  return (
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
              <td className="border border-gray-300 dark:border-gray-700  text-center flex">
                <button className="inline-block px-4 py-2 rounded-sm border mr-2">View</button>
                <button className="inline-block px-4 py-2 rounded-sm border mr-2">Edit</button>
                <button className="inline-block px-4 py-2 rounded-sm border">Delete</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default AppTable;
