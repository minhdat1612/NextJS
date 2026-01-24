import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface DeleteBlogProps {
  blogID: number;
  onClose: () => void;
}

const DeleteBlogModal = (props: DeleteBlogProps) => {
  const { blogID, onClose } = props;
  const router = useRouter();

  const handleDelete = () => {
    fetch(`http://localhost:8000/blogs/${blogID}`, {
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
          onClose();
          router.refresh();
        }
      });
  };
  return (
    <div className="flex justify-center gap-2 mt-4">
      <button
        onClick={() => onClose()}
        className="cursor-pointer rounded-md border px-4 py-2 text-white text-sm bg-gray-500 hover:bg-gray-700"
      >
        Close
      </button>
      <button
        onClick={() => handleDelete()}
        className="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
      >
        Delete
      </button>
    </div>
  );
};
export default DeleteBlogModal;
