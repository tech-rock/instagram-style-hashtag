import { ImageItem } from '@/types/image'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://picsum.photos'
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000')

// Mock data generator for demo purposes
const generateMockImages = (page: number, limit: number): ImageItem[] => {
  const images: ImageItem[] = []
  const startId = (page - 1) * limit + 1
  
  for (let i = 0; i < limit; i++) {
    const id = startId + i
    const hashtags = [
      '#photography',
      '#nature',
      '#travel',
      '#architecture',
      '#portrait',
      '#landscape',
      '#street',
      '#abstract'
    ]
    
    images.push({
      id: id.toString(),
      title: `Amazing Photo ${id}`,
      author: `Photographer ${id}`,
      imageUrl: `${API_BASE_URL}/800/600?random=${id}`,
      thumbnailUrl: `${API_BASE_URL}/400/300?random=${id}`,
      width: 800,
      height: 600,
      likes: Math.floor(Math.random() * 1000) + 50,
      views: Math.floor(Math.random() * 5000) + 200,
      hashtags: hashtags.sort(() => 0.5 - Math.random()).slice(0, 4),
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    })
  }
  
  return images
}

export const fetchImages = async (page: number, limit: number): Promise<ImageItem[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // For demo purposes, we'll use mock data
    // In a real app, you would make an actual API call here
    const images = generateMockImages(page, limit)
    
    return images
  } catch (error) {
    console.error('Error fetching images:', error)
    throw new Error('Failed to fetch images')
  }
}

export const searchImages = async (query: string, page: number, limit: number): Promise<ImageItem[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // For demo purposes, filter mock data
    const allImages = generateMockImages(1, 100) // Generate more images for search
    const filtered = allImages.filter(image => 
      image.title.toLowerCase().includes(query.toLowerCase()) ||
      image.author.toLowerCase().includes(query.toLowerCase()) ||
      image.hashtags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    )
    
    const start = (page - 1) * limit
    const end = start + limit
    
    return filtered.slice(start, end)
  } catch (error) {
    console.error('Error searching images:', error)
    throw new Error('Failed to search images')
  }
} 