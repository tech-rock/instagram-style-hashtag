'use client'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900" style={{ 
                  fontFamily: 'Instagram Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
                  fontWeight: '600'
                }}>
                  Instagram
                </span>
              </div>
            </div>
          </div>

          {/* Sign In and Sign Up Buttons */}
          <div className="flex items-center space-x-4">
            <button 
              className="px-2 py-1 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => {}}
            >
              Sign In
            </button>
            <button 
              className="px-2 py-1 text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
              onClick={() => {}}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  )
} 