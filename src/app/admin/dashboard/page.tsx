'use client'
import { useEffect, useState } from 'react'
import { collection, getDocs, doc, setDoc, deleteDoc, updateDoc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuth } from '../../../context/AuthContext'
import { generateBlogContent, refreshBlogContent, saveBlogToFirestore } from '../../../cms/blogGenerator'
import Link from 'next/link'
import { format } from 'date-fns'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const [drafts, setDrafts] = useState<any[]>([])
  const [published, setPublished] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [refreshingId, setRefreshingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const { user, isAllowed, loading: authLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !isAllowed) {
      router.push('/admin/login')
      return
    }
    if (isAllowed) {
      fetchBlogs()
    }
  }, [isAllowed, authLoading, router])

  const showError = (message: string) => {
    setError(message)
    setTimeout(() => setError(null), 5000)
  }

  const showSuccess = (message: string) => {
    setSuccessMessage(message)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const draftsQuery = collection(db, 'blogDrafts')
      const draftsSnapshot = await getDocs(draftsQuery)
      const draftsData = draftsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      const publishedQuery = collection(db, 'publishedBlogs')
      const publishedSnapshot = await getDocs(publishedQuery)
      const publishedData = publishedSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime())
      setDrafts(draftsData)
      setPublished(publishedData)
    } catch (error) {
      console.error('❌ Error fetching blogs:', error)
      showError('Failed to fetch blogs from database')
    } finally {
      setLoading(false)
    }
  }

  const generateNewBlog = async () => {
    if (!isAllowed) return
    setGenerating(true)
    setError(null)
    
    try {
      const newBlog = await generateBlogContent()
      const blogId = await saveBlogToFirestore({
        ...newBlog,
        status: 'draft',
        generatedBy: user?.email || 'admin'
      })
      const blogWithId = { id: blogId, ...newBlog, status: 'draft' }
      setDrafts(prev => [blogWithId, ...prev])
      showSuccess(`Blog "${newBlog.title}" generated successfully!`)
    } catch (error: any) {
      console.error('💥 Error generating blog:', error)
      showError(error.message || 'Failed to generate blog. An unknown error occurred.')
    } finally {
      setGenerating(false)
    }
  }

  const refreshBlog = async (blogId: string) => {
    if (!isAllowed) return
    setRefreshingId(blogId)
    setError(null)
    
    try {
      const draftRef = doc(db, 'blogDrafts', blogId)
      const draftSnap = await getDoc(draftRef)
      if (draftSnap.exists()) {
        const existingData = draftSnap.data()
        const newContent = await refreshBlogContent(existingData)
        const updatedData = {
          ...newContent,
          createdAt: existingData.createdAt,
          generatedAt: new Date().toISOString(),
          status: 'draft',
          generatedBy: existingData.generatedBy,
          refreshedBy: user?.email || 'admin'
        }
        await updateDoc(draftRef, updatedData)
        setDrafts(prev => prev.map(d => d.id === blogId ? { id: blogId, ...updatedData } : d))
        showSuccess('Blog refreshed successfully!')
      }
    } catch (error: any) {
      console.error('❌ Error refreshing blog:', error)
      showError('Failed to refresh blog: ' + (error.message || 'Unknown error'))
    } finally {
      setRefreshingId(null)
    }
  }

  const publishBlog = async (blogId: string) => {
    if (!isAllowed) return
    try {
      const draftRef = doc(db, 'blogDrafts', blogId)
      const draftSnap = await getDoc(draftRef)
      if (draftSnap.exists()) {
        const blogData = draftSnap.data()
        const publishRef = doc(db, 'publishedBlogs', blogId)
        await setDoc(publishRef, {
          ...blogData,
          publishedAt: new Date().toISOString(),
          publishedBy: user?.email || 'admin',
          status: 'published'
        })
        await deleteDoc(draftRef)
        setDrafts(prev => prev.filter(b => b.id !== blogId))
        setPublished(prev => [{ id: blogId, ...blogData, publishedAt: new Date().toISOString() }, ...prev])
        showSuccess('Blog published successfully!')
      }
    } catch (error) {
      console.error('❌ Error publishing blog:', error)
      showError('Failed to publish blog')
    }
  }

  const unpublishBlog = async (blogId: string) => {
    if (!isAllowed) return
    try {
      const publishedRef = doc(db, 'publishedBlogs', blogId)
      const publishedSnap = await getDoc(publishedRef)
      if (publishedSnap.exists()) {
        const blogData = publishedSnap.data()
        const draftRef = doc(db, 'blogDrafts', blogId)
        await setDoc(draftRef, {
          ...blogData,
          status: 'draft',
          unpublishedAt: new Date().toISOString(),
          unpublishedBy: user?.email || 'admin'
        })
        await deleteDoc(publishedRef)
        setPublished(prev => prev.filter(b => b.id !== blogId))
        setDrafts(prev => [{ id: blogId, ...blogData, status: 'draft' }, ...prev])
        showSuccess('Blog unpublished successfully!')
      }
    } catch (error) {
      console.error('❌ Error unpublishing blog:', error)
      showError('Failed to unpublish blog')
    }
  }

  const deleteDraft = async (blogId: string) => {
    if (!isAllowed) return
    if (!confirm('Are you sure you want to delete this draft?')) return
    try {
      await deleteDoc(doc(db, 'blogDrafts', blogId))
      setDrafts(prev => prev.filter(b => b.id !== blogId))
      showSuccess('Draft deleted successfully!')
    } catch (error) {
      console.error('❌ Error deleting draft:', error)
      showError('Failed to delete draft')
    }
  }

  const deletePublished = async (blogId: string) => {
    if (!isAllowed) return
    if (!confirm('Are you sure you want to permanently delete this published blog?')) return
    try {
      await deleteDoc(doc(db, 'publishedBlogs', blogId))
      setPublished(prev => prev.filter(b => b.id !== blogId))
      showSuccess('Published blog deleted successfully!')
    } catch (error) {
      console.error('❌ Error deleting blog:', error)
      showError('Failed to delete blog')
    }
  }

  const viewTrendAnalysis = (blog: any) => {
    if (!blog.trendAnalysis) {
      showError('No trend analysis data available for this blog')
      return
    }
    const analysis = `
      Trend Analysis for: ${blog.title}
      -------------------------------------
      Total Trends: ${blog.trendAnalysis.summary?.totalTrends || 'N/A'}
      Sources: ${blog.trendAnalysis.summary?.sourcesAnalyzed?.join(', ') || 'N/A'}
      Analysis Time: ${blog.trendAnalysis.summary?.analysisTimestamp ? format(new Date(blog.trendAnalysis.summary.analysisTimestamp), 'PPPp') : 'N/A'}

      Top Keywords:
      ${blog.trendAnalysis.summary?.topLocalKeywords?.map((k: any, i: number) => 
        `${i+1}. ${k.keyword} (Volume: ${k.volume}, Trend: ${k.trendDirection})`
      ).join('\n') || 'No keywords available'}

      Local Trends Found: ${blog.trendAnalysis.summary?.localTrends?.length || 0}
    `
    alert(analysis)
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-black text-gray-200 p-8 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!isAllowed) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {error && (
          <div className="mb-4 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          </div>
        )}
        {successMessage && (
          <div className="mb-4 p-4 bg-green-900/50 border border-green-500 rounded-lg text-green-200">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {successMessage}
            </div>
          </div>
        )}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Manage your AI-generated blog content</p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/blogs" className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              View Blog →
            </Link>
            <button onClick={() => router.push('/')} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              Home
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Total Drafts</p>
            <p className="text-3xl font-bold text-white">{drafts.length}</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Published</p>
            <p className="text-3xl font-bold text-white">{published.length}</p>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Total Blogs</p>
            <p className="text-3xl font-bold text-white">{drafts.length + published.length}</p>
          </div>
        </div>
        <div className="mb-8">
          <button
            onClick={generateNewBlog}
            disabled={generating}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
          >
            {generating ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Generate New Blog Post</span>
              </>
            )}
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Drafts ({drafts.length})
            </h2>
            {drafts.length === 0 ? (
              <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800 text-center">
                <p className="text-gray-400">No drafts available</p>
                <p className="text-sm text-gray-500 mt-2">Generate your first AI blog post!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {drafts.map(blog => (
                  <div key={blog.id} className="bg-gray-900/50 backdrop-blur-sm p-5 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                    <h3 className="text-xl font-semibold text-white mb-1">{blog.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">
                      {format(new Date(blog.createdAt), 'PPPp')}
                      {blog.refreshedBy && ` • Refreshed by ${blog.refreshedBy}`}
                    </p>
                    <p className="text-gray-300 mb-4 line-clamp-3">{blog.metaDescription || 'No description available.'}</p>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => viewTrendAnalysis(blog)} className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-sm rounded transition-colors">
                        View Trends
                      </button>
                      <button onClick={() => refreshBlog(blog.id)} className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-sm rounded transition-colors" disabled={refreshingId === blog.id}>
                        {refreshingId === blog.id ? 'Refreshing...' : 'Refresh'}
                      </button>
                      <button onClick={() => publishBlog(blog.id)} className="px-3 py-1 bg-green-600 hover:bg-green-700 text-sm rounded transition-colors">
                        Publish
                      </button>
                      <button onClick={() => deleteDraft(blog.id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-sm rounded transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Published ({published.length})
            </h2>
            {published.length === 0 ? (
              <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-800 text-center">
                <p className="text-gray-400">No published blogs yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {published.map(blog => (
                  <div key={blog.id} className="bg-gray-900/50 backdrop-blur-sm p-5 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                    <h3 className="text-xl font-semibold text-white mb-1">{blog.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">
                      {format(new Date(blog.publishedAt || blog.createdAt), 'PPPp')}
                      {blog.publishedBy && ` • Published by ${blog.publishedBy}`}
                    </p>
                    <p className="text-gray-300 mb-4 line-clamp-3">{blog.metaDescription || 'No description available.'}</p>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => viewTrendAnalysis(blog)} className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-sm rounded transition-colors">
                        View Trends
                      </button>
                      <button onClick={() => unpublishBlog(blog.id)} className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-sm rounded transition-colors">
                        Unpublish
                      </button>
                      <button onClick={() => deletePublished(blog.id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-sm rounded transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}