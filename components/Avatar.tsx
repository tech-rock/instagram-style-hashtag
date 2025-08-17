'use client'

import { useState, useEffect } from 'react'
import { getHashtagPostCount } from '@/lib/hashtag'

interface HashtagInfo {
  name: string
  image: string | null
  color: string
}

interface AvatarProps {
  hashtagInfo: HashtagInfo
  isSearchResult?: boolean
  resultCount?: number
  postCount?: number
}

export default function Avatar({ hashtagInfo, isSearchResult = false, resultCount = 0, postCount: initialPostCount = 0 }: AvatarProps) {
  const [postCount, setPostCount] = useState(initialPostCount)
  const [loading, setLoading] = useState(false)

  // 格式化数字为千分位格式
  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US')
  }

  // 获取 hashtag 的 post 个数
  useEffect(() => {
    const fetchPostCount = async () => {
      // 如果已经有传入的postCount，则直接使用，不需要API调用
      if (initialPostCount > 0) {
        setPostCount(initialPostCount)
        return
      }
      
      // 如果是搜索结果页面，使用resultCount
      if (isSearchResult && resultCount > 0) {
        setPostCount(resultCount)
        return
      }
      
      // 只有在没有传入任何postCount且不是搜索结果页面时才调用API
      if (!isSearchResult && hashtagInfo.name && initialPostCount === 0) {
        setLoading(true)
        try {
          const count = await getHashtagPostCount(hashtagInfo.name)
          setPostCount(count)
        } catch (error) {
          console.error('Error fetching post count:', error)
        } finally {
          setLoading(false)
        }
      }
    }

    fetchPostCount()
  }, [hashtagInfo.name, isSearchResult, initialPostCount, resultCount])

  // 当传入的postCount改变时更新状态
  useEffect(() => {
    if (initialPostCount > 0) {
      setPostCount(initialPostCount)
      setLoading(false) // 确保loading状态被重置
    }
  }, [initialPostCount])

  return (
    <div className="flex items-center space-x-4">
      {/* Avatar Circle */}
      <div className={`w-[120px] h-[120px] rounded-full overflow-hidden bg-gradient-to-br ${hashtagInfo.color} flex items-center justify-center`}>
        {hashtagInfo.image ? (
          <img 
            src={hashtagInfo.image} 
            alt={hashtagInfo.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <img 
            src={`https://picsum.photos/200/200?random=${hashtagInfo.name.length}`}
            alt={`${hashtagInfo.name} logo`}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      
      {/* Content */}
      <div className="pl-6">
        <h4 className="text-4xl font-bold text-gray-900">
          #{hashtagInfo.name}
        </h4>
        
        {isSearchResult ? (
          // 搜索结果页面
          <>
            <p className="text-gray-600 font-semibold text-lg mt-1">
              {formatNumber(resultCount)} posts
            </p>
          </>
        ) : (
          // 主页
          <p className="text-gray-600 font-semibold text-lg mt-1">
            {loading ? (
              <span className="text-gray-400">Loading posts...</span>
            ) : (
              `${formatNumber(postCount)} posts`
            )}
          </p>
        )}
      </div>
    </div>
  )
} 