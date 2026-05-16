'use client'
import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { format } from 'date-fns'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import DarkVeil from './DarkVeil'

export default function BlogPost() {
  const [blog, setBlog] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const params = useParams()
  const slug = params?.slug as string

  useEffect(() => {
    if (!slug) {
      setError('Invalid blog URL')
      setLoading(false)
      return
    }

    const fetchBlog = async () => {
      try {
        const publishedRef = doc(db, 'publishedBlogs', slug)
        const publishedSnap = await getDoc(publishedRef)

        if (publishedSnap.exists()) {
          const data = publishedSnap.data()
          setBlog({
            id: publishedSnap.id,
            ...data,
            published: true,
          })
        } else {
          setError('Blog post not found')
        }
      } catch (err) {
        console.error('Error fetching blog:', err)
        setError('Failed to load blog post')
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-lg text-blue-300">Loading the future...</p>
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-black flex flex-col justify-center items-center text-white text-center px-6">
        <h2 className="text-3xl font-bold text-red-400 mb-4">🚫 {error || 'Blog post not found'}</h2>
        <button
          onClick={() => router.back()}
          className="text-blue-400 hover:text-blue-300 mb-2 transition"
        >
          ← Go back
        </button>
        <Link href="/blogs" className="text-blue-400 hover:text-blue-300 transition">
          Browse all blog posts →
        </Link>
      </div>
    )
  }

  const publisherName = blog.publishedBy?.split('@')[0] || 'Admin'

  return (
    <div className="min-h-screen bg-black flex justify-center items-center px-4 py-10 relative">
      
      {/* DarkVeil Background */}
      <div className="absolute inset-0 z-0">
        <DarkVeil />
      </div>

      {/* HUD Frame wrapper */}
      <div className="relative max-w-6xl w-full text-white p-2 md:p-4 z-10">
        <div className="bg-black/70 rounded-xl p-2 md:p-4">
          
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {blog.title}
          </h1>

          {/* Tags */}
          {blog.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4 text-sm">
              {blog.tags.map((tag: string, i: number) => (
                <span
                  key={i}
                  className="bg-gray-900/70 border border-blue-500 px-2 py-1 rounded text-blue-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Blog content */}
          <div
            className="prose prose-invert max-w-none leading-relaxed text-gray-200"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Bottom Info */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-blue-900/80 px-3 py-1 rounded-lg text-sm">
              {blog.createdAt ? format(new Date(blog.createdAt), 'MMMM dd, yyyy') : 'Unknown date'}
            </span>
            <span className="bg-blue-900/80 px-3 py-1 rounded-lg text-sm">
              Published by : {publisherName}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
