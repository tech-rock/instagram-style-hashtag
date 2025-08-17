export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-instagram-primary"></div>
      <span className="ml-3 text-gray-600">Loading more images...</span>
    </div>
  )
} 