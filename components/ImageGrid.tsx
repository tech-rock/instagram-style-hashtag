'use client'

import { ImageItem } from '@/types/image'
import ImageCard from './ImageCard'

interface ImageGridProps {
  images: ImageItem[]
  onLastImageRef: (node: HTMLDivElement) => void
  loading: boolean
}

export default function ImageGrid({ images, onLastImageRef, loading }: ImageGridProps) {
  if (images.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2v10a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
        <p className="text-gray-500">Try adjusting your search criteria or browse our collection.</p>
      </div>
    )
  }

  return (
    <div 
      className="flex flex-wrap justify-center"
      style={{ 
        gap: '0.01px',
        width: '100%'
      }}
    >
      {images.map((image, index) => (
        <div
          key={image.id}
          ref={index === images.length - 1 ? onLastImageRef : undefined}
          style={{
            width: '319.99px',
            height: '319.99px',
            margin: '0.005px'
          }}
        >
          <ImageCard image={image} />
        </div>
      ))}
    </div>
  )
} 