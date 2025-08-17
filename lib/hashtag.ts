// 获取特定 hashtag 的 post 个数
export const getHashtagPostCount = async (hashtag: string): Promise<number> => {
  try {
    const response = await fetch('/api/images', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ hashtag }),
    })

    if (!response.ok) {
      throw new Error('Failed to fetch hashtag post count')
    }

    const data = await response.json()
    return data.postCount || 0
  } catch (error) {
    console.error('Error fetching hashtag post count:', error)
    return 0
  }
} 