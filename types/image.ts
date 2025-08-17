export interface ImageItem {
  id: string
  title: string
  author: string
  imageUrl: string
  thumbnailUrl: string
  width: number
  height: number
  likes: number
  views: number
  hashtags: string[]
  createdAt: string
}

export interface ApiResponse {
  images: ImageItem[]
  total: number
  page: number
  hasMore: boolean
} 