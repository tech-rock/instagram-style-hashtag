'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import ImageGrid from '@/components/ImageGrid'
import LoadingSpinner from '@/components/LoadingSpinner'
import Avatar from '@/components/Avatar'
import { ImageItem } from '@/types/image'

export default function Home() {
  const searchParams = useSearchParams()
  const [images, setImages] = useState<ImageItem[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [filteredImages, setFilteredImages] = useState<ImageItem[]>([])
  const [totalPostCount, setTotalPostCount] = useState(0) // 新增：存储hashtag的总post数量
  const observer = useRef<IntersectionObserver>()

  const itemsPerPage = 18 // 6 rows × 3 columns = 18 images per page

  // Get search query from URL parameters
  const searchQuery = searchParams.get('q') || ''

  // Get hashtag info for display
  const getHashtagInfo = (query: string) => {
    if (!query.trim()) {
      return {
        name: 'photos',
        image: null,
        color: 'from-purple-400 to-pink-500'
      }
    }
    
    const cleanQuery = query.startsWith('#') ? query.slice(1) : query
    const lowerQuery = cleanQuery.toLowerCase()
    
    // 根据搜索内容返回相应的hashtag信息
    if (lowerQuery.includes('houseplant') || lowerQuery.includes('plant')) {
      return {
        name: 'Houseplants',
        image: 'https://picsum.photos/200/200?random=7', // House Plants Collection 图片
        color: 'from-green-400 to-emerald-500'
      }
    } else if (lowerQuery.includes('photography')) {
      return {
        name: 'Photography',
        image: 'https://picsum.photos/200/200?random=1', // Beautiful Sunset 图片
        color: 'from-blue-400 to-purple-500'
      }
    } else if (lowerQuery.includes('nature')) {
      return {
        name: 'Nature',
        image: 'https://picsum.photos/200/200?random=2', // Mountain Landscape 图片
        color: 'from-green-400 to-blue-500'
      }
    } else if (lowerQuery.includes('portrait')) {
      return {
        name: 'Portrait',
        image: 'https://picsum.photos/200/200?random=4', // Portrait Session 图片
        color: 'from-pink-400 to-red-500'
      }
    } else if (lowerQuery.includes('architecture') || lowerQuery.includes('urban')) {
      return {
        name: 'Architecture',
        image: 'https://picsum.photos/200/200?random=3', // Urban Architecture 图片
        color: 'from-gray-400 to-blue-500'
      }
    } else if (lowerQuery.includes('street')) {
      return {
        name: 'Street',
        image: 'https://picsum.photos/200/200?random=5', // Street Photography 图片
        color: 'from-yellow-400 to-orange-500'
      }
    } else if (lowerQuery.includes('abstract') || lowerQuery.includes('art')) {
      return {
        name: 'Abstract Art',
        image: 'https://picsum.photos/200/200?random=6', // Abstract Art 图片
        color: 'from-purple-400 to-indigo-500'
      }
    } else {
      // 默认情况
      return {
        name: cleanQuery.charAt(0).toUpperCase() + cleanQuery.slice(1),
        image: 'https://picsum.photos/200/200?random=99',
        color: 'from-purple-400 to-pink-500'
      }
    }
  }

  const hashtagInfo = getHashtagInfo(searchQuery)

  // 获取hashtag的总post数量
  const fetchTotalPostCount = useCallback(async () => {
    if (!hashtagInfo.name) return
    
    try {
      const response = await fetch('/api/images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ hashtag: hashtagInfo.name }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setTotalPostCount(data.postCount || 0)
      }
    } catch (error) {
      console.error('Error fetching total post count:', error)
      // 如果API调用失败，设置一个默认值避免无限loading
      setTotalPostCount(0)
    }
  }, [hashtagInfo.name])

  // 调用API获取图片数据
  const loadImages = useCallback(async (pageNum: number, append = false) => {
    try {
      setLoading(true)
      console.log('Loading images for page:', pageNum, 'searchQuery:', searchQuery)
      
      // 构建API请求URL
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: itemsPerPage.toString()
      })
      
      if (searchQuery) {
        params.append('q', searchQuery)
      }
      
      const apiUrl = `/api/images?${params}`
      console.log('API URL:', apiUrl)
      
      const response = await fetch(apiUrl)
      console.log('API response status:', response.status)
      
      if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.status}`)
      }
      
      const data = await response.json()
      console.log('API response data:', data)
      
      // 转换API数据格式为ImageItem格式
      const newImages: ImageItem[] = data.images.map((img: any) => ({
        id: img.id.toString(),
        title: img.title,
        author: img.author,
        imageUrl: img.imageUrl,
        thumbnailUrl: img.imageUrl,
        width: 800,
        height: 600,
        likes: Math.floor(Math.random() * 2000) + 100,
        views: Math.floor(Math.random() * 10000) + 1000,
        hashtags: img.hashtags,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString()
      }))
      
      console.log('Converted images:', newImages)
      
      if (append) {
        setImages(prev => [...prev, ...newImages])
      } else {
        setImages(newImages)
      }
      
      setHasMore(data.hasMore)
    } catch (error) {
      console.error('Error loading images:', error)
    } finally {
      setLoading(false)
    }
  }, [itemsPerPage, searchQuery])

  // 初始加载图片和获取总post数量
  useEffect(() => {
    // 并行执行两个操作，减少总等待时间
    Promise.all([
      loadImages(1, false),
      fetchTotalPostCount()
    ]).catch(error => {
      console.error('Error during initial load:', error)
    })
  }, [searchQuery]) // 移除loadImages和fetchTotalPostCount依赖，避免无限循环

  // 过滤图片基于搜索查询
  useEffect(() => {
    setFilteredImages(images)
  }, [images])

  const lastImageElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return
    
    if (observer.current) observer.current.disconnect()
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        const nextPage = page + 1
        setPage(nextPage)
        loadImages(nextPage, true)
      }
    })
    
    if (node) observer.current.observe(node)
  }, [loading, hasMore, page, loadImages])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 居中的容器，内部左对齐 */}
        <div className="flex justify-center">
          <div className="w-full max-w-[1024px]">
            {/* Avatar部分 */}
            <div className="mb-8">
              {searchQuery ? (
                // 搜索结果页面 - 显示hashtag Avatar和名称
                <Avatar 
                  hashtagInfo={hashtagInfo}
                  isSearchResult={true}
                  resultCount={totalPostCount} // 使用总post数量而不是当前加载的数量
                />
              ) : (
                // 主页 - 显示hashtag Avatar和名称
                <Avatar 
                  hashtagInfo={hashtagInfo}
                  isSearchResult={false}
                  postCount={totalPostCount} // 传递总post数量
                />
              )}
            </div>
            
            {/* ImageGrid部分 */}
            <div className="mt-8">
              {/* 添加 "top posts" 文字说明 */}
              <div className="mb-4">
                <h2 className="text-xl text-gray-800">top posts</h2>
              </div>
              
              <ImageGrid 
                images={filteredImages} 
                onLastImageRef={lastImageElementRef}
                loading={loading}
              />
              
              {loading && (
                <div className="flex justify-center mt-8">
                  <LoadingSpinner />
                </div>
              )}
              
              {!loading && !hasMore && images.length > 0 && (
                <div className="text-center mt-8 text-gray-500">
                  <p>You've reached the end! No more images to load.</p>
                </div>
              )}
              
              {!loading && filteredImages.length === 0 && searchQuery && (
                <div className="text-center mt-8 text-gray-500">
                  <p>No images found matching "{searchQuery}". Try a different search term.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 