import BlogTable from "@/app/blogs/components/BlogTable";
// const BlogsPage = () => {
//   const fetcher = (url: string) => fetch(url).then((res) => res.json());
//   const { blogs, error, isLoading } = useSWR(`http://localhost:8000/blogs`, fetcher, {
//     revalidateIfStale: false,
//     revalidateOnFocus: false,
//     revalidateOnReconnect: false,
//   });
//   if (isLoading) {
//     return <div>loading. . .</div>;
//   }
//   return (
//     <div>
//       <BlogTable blogs={blogs} />
//     </div>
//   );
// };

export default async function BlogPage() {
  const blogs = await fetch("http://localhost:8000/blogs").then((res) => res.json());
  return <BlogTable blogs={blogs} />;
}
