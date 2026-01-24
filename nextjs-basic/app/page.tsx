// "use client";

export default function Home() {
  // console.log("check data: ", data);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const res = await fetch("http://localhost:8000/blogs");
  //     const data = await res.json();
  //     console.log("data: ", data);
  //   };
  //   fetchData();
  // }, []);

  return <h1 className="main max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">Wellcome to blogs app</h1>;
}
