# Hashtag Photo Gallery

A modern photo gallery application built with Next.js, TypeScript, and Tailwind CSS that allows users to browse and search photos using URL parameters.

## Features

- **URL-based Search**: Search photos using URL parameters instead of a search box
- **Hashtag Support**: Filter photos by hashtags (e.g., `/?q=%23houseplants`)
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Infinite Scroll**: Load more photos as you scroll
- **Modern UI**: Clean, Instagram-inspired design

## Search Usage

### Basic Search
- Search by title: `/?q=houseplants`
- Search by author: `/?q=photographer`
- Search by hashtag: `/?q=%23houseplants`

### URL Examples
- `/?q=houseplants` - Find photos related to houseplants
- `/?q=%23photography` - Find photos with #photography hashtag
- `/?q=nature` - Find photos related to nature
- `/?q=portrait` - Find portrait photos

### Navigation
The header includes quick links to popular hashtags:
- **Explore** - View all photos
- **#Houseplants** - Filter by houseplants
- **#Photography** - Filter by photography
- **#Nature** - Filter by nature

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Try searching:**
   - Visit `/?q=%23houseplants` to see houseplant photos
   - Visit `/?q=photography` to see photography-related photos
   - Visit `/?q=nature` to see nature photos

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Images**: Picsum Photos (placeholder images)

## Search Implementation

The search functionality works by:

1. **URL Parameter Reading**: Uses Next.js `useSearchParams` hook to read the `q` parameter
2. **Real-time Filtering**: Automatically filters photos when the URL changes
3. **Multiple Search Fields**: Searches across title, author, and hashtags
4. **Hashtag Support**: Automatically handles hashtag searches (with or without # symbol)

## License

This project is open source and available under the [MIT License](LICENSE). 