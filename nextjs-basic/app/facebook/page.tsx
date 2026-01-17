"use client";
import { useRouter } from "next/navigation";
const facebookPage = () => {
  const router = useRouter();
  const handleButtonBack = () => {
    router.push("/");
  };
  return (
    <div>
      <span>Facebook page</span>
      <button className="p-8 inline-block" onClick={() => handleButtonBack()}>
        Back to home
      </button>
    </div>
  );
};
export default facebookPage;
