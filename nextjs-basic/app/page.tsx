"use client";
import Link from "next/link";
import AppTable from "@/app/components/App-Table";
import { useEffect } from "react";
import useSWR from "swr";
export default function Home() {
  const fetcher = (url: string) => fetch(url).then((res) => res.json());
  const { data, error, isLoading } = useSWR(`http://localhost:8000/blogs`, fetcher, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });
  // console.log("check data: ", data);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const res = await fetch("http://localhost:8000/blogs");
  //     const data = await res.json();
  //     console.log("data: ", data);
  //   };
  //   fetchData();
  // }, []);
  if (!data) {
    return <div>loading. . .</div>;
  }
  return (
    <div className="main max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AppTable blogs={data} />
    </div>
  );
}
