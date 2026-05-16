"use client";

import { useEffect, useState } from "react";
import { collection, query, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const blogsQuery = query(
          collection(db, "publishedBlogs"),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(blogsQuery);
        const blogsData = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            slug: data.slug || doc.id,
            published: true,
          };
        });
        setBlogs(blogsData);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        router.push("/error?code=blog_fetch_failed");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-lg text-purple-400">
            Loading futuristic thoughts...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white px-4 py-10 md:px-10">
      <div className="max-w-4xl mx-auto space-y-10">
        {blogs.map((blog) => {
          const slug = blog.slug || blog.id;
          if (!slug) return null;

          return (
            <div
              key={blog.id}
              className="relative bg-[#120c1f] rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Title Bar */}
              <div className="bg-gradient-to-r from-purple-900 to-purple-400 px-6 py-3">
                <Link href={`/blog/${slug}`}>
                  <h2 className="text-lg md:text-xl font-semibold text-white">
                    {blog.title}
                  </h2>
                </Link>
              </div>

              {/* Content */}
              <div className="p-6 pb-14">
                <p className="text-sm text-gray-400 mb-3">
                  Published by : Anjali Jha
                </p>
                <p className="text-gray-300 text-base leading-relaxed line-clamp-3">
                  {blog.metaDescription ||
                    blog.content?.substring(0, 200) ||
                    "No description available."}
                </p>
              </div>

              {/* Footer */}
              <div className="absolute bottom-4 left-6 right-6 flex justify-between items-center">
                <Link
                  href={`/blog/${slug}`}
                  className="text-white hover:underline"
                >
                  Read More
                </Link>
                <p className="text-sm text-gray-400">
                  {blog.createdAt
                    ? format(new Date(blog.createdAt), "MMMM dd, yyyy")
                    : "Unknown date"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
