import { NextResponse } from 'next/server'

// 生成180个测试图片数据的函数
function generateMockImages() {
  const titles = [
    "Beautiful Sunset", "Mountain Landscape", "Urban Architecture", "Portrait Session", "Street Photography",
    "Abstract Art", "House Plants Collection", "Succulent Garden", "Ocean Waves", "Forest Path",
    "City Night Lights", "Desert Landscape", "Vintage Car", "Coffee Art", "Mountain Lake",
    "Street Market", "Modern Interior", "Wildlife Portrait", "Flower Garden", "Beach Sunset",
    "Mountain Peak", "City Skyline", "Rural Countryside", "Lakeside View", "Desert Dunes",
    "Tropical Paradise", "Arctic Wonder", "Mountain Stream", "Urban Graffiti", "Classic Portrait",
    "Street Fashion", "Food Photography", "Travel Adventure", "Nature Documentary", "Urban Life",
    "Wilderness Exploration", "Cultural Heritage", "Modern Art", "Vintage Photography", "Contemporary Design",
    "Natural Wonders", "Human Stories", "Urban Development", "Rural Traditions", "Coastal Beauty",
    "Mountain Majesty", "Desert Mysteries", "Forest Secrets", "Ocean Depths", "Sky Views",
    "City Rhythms", "Country Peace", "Mountain Air", "Desert Heat", "Forest Cool",
    "Ocean Breeze", "Urban Energy", "Rural Serenity", "Mountain Power", "Desert Solitude",
    "Forest Magic", "Ocean Mystery", "City Dreams", "Country Reality", "Mountain Spirit",
    "Desert Soul", "Forest Heart", "Ocean Mind", "Urban Soul", "Rural Spirit",
    "Mountain Essence", "Desert Beauty", "Forest Grace", "Ocean Majesty", "City Charm",
    "Country Elegance", "Mountain Grandeur", "Desert Wonder", "Forest Mystery", "Ocean Magic",
    "Urban Wonder", "Rural Magic", "Mountain Charm", "Desert Grace", "Forest Beauty",
    "Ocean Charm", "City Majesty", "Country Wonder", "Mountain Magic", "Desert Charm",
    "Forest Majesty", "Ocean Wonder", "Urban Grace", "Rural Beauty", "Mountain Wonder",
    "Desert Majesty", "Forest Charm", "Ocean Grace", "City Beauty", "Country Magic",
    "Mountain Beauty", "Desert Wonder", "Forest Grace", "Ocean Charm", "Urban Majesty",
    "Rural Wonder", "Mountain Charm", "Desert Beauty", "Forest Magic", "Ocean Wonder",
    "City Grace", "Country Majesty", "Mountain Magic", "Desert Grace", "Forest Beauty",
    "Ocean Majesty", "Urban Charm", "Rural Magic", "Mountain Wonder", "Desert Beauty",
    "Forest Majesty", "Ocean Charm", "City Wonder", "Country Grace", "Mountain Beauty",
    "Desert Magic", "Forest Wonder", "Ocean Grace", "Urban Charm", "Rural Beauty",
    "Mountain Majesty", "Desert Wonder", "Forest Charm", "Ocean Beauty", "City Magic",
    "Country Wonder", "Mountain Grace", "Desert Majesty", "Forest Beauty", "Ocean Wonder",
    "Urban Magic", "Rural Charm", "Mountain Beauty", "Desert Grace", "Forest Majesty",
    "Ocean Charm", "City Wonder", "Country Beauty", "Mountain Magic", "Desert Wonder",
    "Forest Grace", "Ocean Majesty", "Urban Beauty", "Rural Magic", "Mountain Charm",
    "Desert Beauty", "Forest Wonder", "Ocean Grace", "City Majesty", "Country Charm",
    "Mountain Wonder", "Desert Magic", "Forest Beauty", "Ocean Charm", "Urban Grace",
    "Rural Majesty", "Mountain Beauty", "Desert Wonder", "Forest Magic", "Ocean Beauty",
    "City Charm", "Country Wonder", "Mountain Grace", "Desert Majesty", "Forest Charm",
    "Ocean Wonder", "Urban Beauty", "Rural Magic", "Mountain Majesty", "Desert Grace",
    "Forest Beauty", "Ocean Magic", "City Wonder", "Country Majesty", "Mountain Charm",
    "Desert Beauty", "Forest Wonder", "Ocean Grace", "Urban Magic", "Rural Beauty"
  ]

  const authors = [
    "Nature Lover", "Adventure Seeker", "City Explorer", "Portrait Artist", "Street Photographer",
    "Abstract Artist", "Plant Enthusiast", "Garden Designer", "Ocean Lover", "Forest Walker",
    "Night Photographer", "Desert Explorer", "Car Enthusiast", "Coffee Artist", "Mountain Hiker",
    "Market Explorer", "Interior Designer", "Wildlife Photographer", "Flower Gardener", "Beach Comber",
    "Mountain Climber", "City Dweller", "Country Farmer", "Lake Observer", "Desert Wanderer",
    "Tropical Explorer", "Arctic Adventurer", "Stream Walker", "Graffiti Artist", "Portrait Master",
    "Fashion Photographer", "Food Artist", "Travel Blogger", "Nature Documentarian", "Urban Observer",
    "Wilderness Guide", "Cultural Historian", "Modern Artist", "Vintage Collector", "Design Enthusiast",
    "Wonder Seeker", "Story Teller", "Urban Planner", "Rural Resident", "Coastal Dweller",
    "Mountain Resident", "Desert Nomad", "Forest Guardian", "Ocean Explorer", "Sky Watcher",
    "City Resident", "Country Dweller", "Mountain Guide", "Desert Resident", "Forest Walker",
    "Ocean Sailor", "Urban Resident", "Rural Resident", "Mountain Climber", "Desert Walker",
    "Forest Guardian", "Ocean Diver", "City Dreamer", "Country Resident", "Mountain Spirit",
    "Desert Soul", "Forest Heart", "Ocean Mind", "Urban Soul", "Rural Spirit",
    "Mountain Essence", "Desert Beauty", "Forest Grace", "Ocean Majesty", "City Charm",
    "Country Elegance", "Mountain Grandeur", "Desert Wonder", "Forest Mystery", "Ocean Magic",
    "Urban Wonder", "Rural Magic", "Mountain Charm", "Desert Grace", "Forest Beauty",
    "Ocean Charm", "City Majesty", "Country Wonder", "Mountain Magic", "Desert Charm",
    "Forest Majesty", "Ocean Wonder", "Urban Grace", "Rural Beauty", "Mountain Wonder",
    "Desert Majesty", "Forest Charm", "Ocean Grace", "City Beauty", "Country Magic",
    "Mountain Beauty", "Desert Wonder", "Forest Grace", "Ocean Charm", "Urban Majesty",
    "Rural Wonder", "Mountain Charm", "Desert Beauty", "Forest Magic", "Ocean Wonder",
    "City Grace", "Country Majesty", "Mountain Magic", "Desert Grace", "Forest Beauty",
    "Ocean Majesty", "Urban Charm", "Rural Magic", "Mountain Wonder", "Desert Beauty",
    "Forest Majesty", "Ocean Charm", "City Wonder", "Country Grace", "Mountain Beauty",
    "Desert Magic", "Forest Wonder", "Ocean Grace", "Urban Charm", "Rural Beauty",
    "Mountain Majesty", "Desert Wonder", "Forest Charm", "Ocean Beauty", "City Magic",
    "Country Wonder", "Mountain Grace", "Desert Majesty", "Forest Beauty", "Ocean Wonder",
    "Urban Magic", "Rural Charm", "Mountain Beauty", "Desert Grace", "Forest Majesty",
    "Ocean Charm", "City Wonder", "Country Beauty", "Mountain Magic", "Desert Wonder",
    "Forest Grace", "Ocean Majesty", "Urban Beauty", "Rural Magic", "Mountain Charm",
    "Desert Beauty", "Forest Wonder", "Ocean Grace", "City Majesty", "Country Charm",
    "Mountain Wonder", "Desert Magic", "Forest Beauty", "Ocean Charm", "Urban Grace",
    "Rural Majesty", "Mountain Beauty", "Desert Wonder", "Forest Magic", "Ocean Beauty",
    "City Charm", "Country Wonder", "Mountain Grace", "Desert Majesty", "Forest Charm",
    "Ocean Wonder", "Urban Beauty", "Rural Magic", "Mountain Majesty", "Desert Grace",
    "Forest Beauty", "Ocean Magic", "City Wonder", "Country Majesty", "Mountain Charm",
    "Desert Beauty", "Forest Wonder", "Ocean Grace", "Urban Magic", "Rural Beauty"
  ]

  // 基础hashtag集合
  const baseHashtags = [
    ["#sunset", "#nature", "#beautiful", "#photography"],
    ["#mountain", "#landscape", "#adventure", "#nature"],
    ["#architecture", "#urban", "#city", "#modern"],
    ["#portrait", "#people", "#art", "#photography"],
    ["#street", "#photography", "#urban", "#life"],
    ["#abstract", "#art", "#creative", "#modern"],
    ["#houseplants", "#plants", "#green", "#home"],
    ["#succulents", "#garden", "#plants", "#nature"],
    ["#ocean", "#waves", "#sea", "#nature"],
    ["#forest", "#path", "#nature", "#trees"],
    ["#city", "#night", "#lights", "#urban"],
    ["#desert", "#landscape", "#nature", "#sand"],
    ["#vintage", "#car", "#classic", "#automotive"],
    ["#coffee", "#art", "#latte", "#creative"],
    ["#mountain", "#lake", "#nature", "#scenic"],
    ["#market", "#street", "#culture", "#life"],
    ["#interior", "#modern", "#design", "#home"],
    ["#wildlife", "#portrait", "#nature", "#animals"],
    ["#flowers", "#garden", "#nature", "#beautiful"],
    ["#beach", "#sunset", "#ocean", "#nature"],
    ["#mountain", "#peak", "#climbing", "#adventure"],
    ["#city", "#skyline", "#urban", "#modern"],
    ["#countryside", "#rural", "#nature", "#peaceful"],
    ["#lake", "#nature", "#reflection", "#serene"],
    ["#desert", "#dunes", "#sand", "#landscape"],
    ["#tropical", "#paradise", "#nature", "#exotic"],
    ["#arctic", "#snow", "#ice", "#winter"],
    ["#mountain", "#stream", "#water", "#nature"],
    ["#graffiti", "#urban", "#art", "#street"],
    ["#portrait", "#classic", "#people", "#art"],
    ["#fashion", "#street", "#style", "#urban"],
    ["#food", "#photography", "#art", "#delicious"],
    ["#travel", "#adventure", "#exploration", "#world"],
    ["#nature", "#documentary", "#wildlife", "#education"],
    ["#urban", "#life", "#city", "#modern"],
    ["#wilderness", "#exploration", "#nature", "#adventure"],
    ["#culture", "#heritage", "#tradition", "#history"],
    ["#modern", "#art", "#contemporary", "#creative"],
    ["#vintage", "#photography", "#classic", "#nostalgia"],
    ["#design", "#contemporary", "#modern", "#creative"],
    ["#wonders", "#natural", "#amazing", "#incredible"],
    ["#stories", "#human", "#life", "#narrative"],
    ["#development", "#urban", "#progress", "#future"],
    ["#traditions", "#rural", "#culture", "#heritage"],
    ["#beauty", "#coastal", "#ocean", "#nature"],
    ["#majesty", "#mountain", "#grandeur", "#nature"],
    ["#mysteries", "#desert", "#secrets", "#unknown"],
    ["#secrets", "#forest", "#mystery", "#nature"],
    ["#depths", "#ocean", "#underwater", "#marine"],
    ["#views", "#sky", "#clouds", "#heavens"],
    ["#rhythms", "#city", "#urban", "#life"],
    ["#peace", "#country", "#rural", "#serenity"],
    ["#air", "#mountain", "#fresh", "#clean"],
    ["#heat", "#desert", "#warm", "#sun"],
    ["#cool", "#forest", "#shade", "#refreshing"],
    ["#breeze", "#ocean", "#wind", "#fresh"],
    ["#energy", "#urban", "#vibrant", "#dynamic"],
    ["#serenity", "#rural", "#peaceful", "#calm"],
    ["#power", "#mountain", "#strength", "#majestic"],
    ["#solitude", "#desert", "#alone", "#peaceful"],
    ["#magic", "#forest", "#enchanting", "#mystical"],
    ["#mystery", "#ocean", "#unknown", "#deep"],
    ["#dreams", "#city", "#aspirations", "#future"],
    ["#reality", "#country", "#truth", "#authentic"],
    ["#spirit", "#mountain", "#essence", "#soul"],
    ["#soul", "#desert", "#spirit", "#essence"],
    ["#heart", "#forest", "#core", "#center"],
    ["#mind", "#ocean", "#thoughts", "#consciousness"],
    ["#soul", "#urban", "#essence", "#spirit"],
    ["#spirit", "#rural", "#soul", "#essence"],
    ["#essence", "#mountain", "#core", "#being"],
    ["#beauty", "#desert", "#aesthetic", "#pleasing"],
    ["#grace", "#forest", "#elegance", "#beauty"],
    ["#majesty", "#ocean", "#grandeur", "#splendor"],
    ["#charm", "#city", "#appeal", "#attraction"],
    ["#elegance", "#country", "#refinement", "#grace"],
    ["#grandeur", "#mountain", "#magnificence", "#splendor"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#mystery", "#forest", "#enigma", "#puzzle"],
    ["#magic", "#ocean", "#enchantment", "#spell"],
    ["#wonder", "#urban", "#amazement", "#awe"],
    ["#magic", "#rural", "#enchantment", "#spell"],
    ["#charm", "#mountain", "#appeal", "#attraction"],
    ["#grace", "#desert", "#elegance", "#beauty"],
    ["#beauty", "#forest", "#aesthetic", "#pleasing"],
    ["#charm", "#ocean", "#appeal", "#attraction"],
    ["#majesty", "#city", "#grandeur", "#splendor"],
    ["#wonder", "#country", "#amazement", "#awe"],
    ["#magic", "#mountain", "#enchantment", "#spell"],
    ["#grace", "#desert", "#elegance", "#beauty"],
    ["#beauty", "#forest", "#aesthetic", "#pleasing"],
    ["#majesty", "#ocean", "#grandeur", "#splendor"],
    ["#charm", "#urban", "#appeal", "#attraction"],
    ["#magic", "#rural", "#enchantment", "#spell"],
    ["#beauty", "#mountain", "#aesthetic", "#pleasing"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#grace", "#forest", "#elegance", "#beauty"],
    ["#charm", "#ocean", "#appeal", "#attraction"],
    ["#wonder", "#city", "#amazement", "#awe"],
    ["#majesty", "#country", "#grandeur", "#splendor"],
    ["#grace", "#mountain", "#elegance", "#beauty"],
    ["#desert", "#majesty", "#grandeur", "#splendor"],
    ["#charm", "#forest", "#appeal", "#attraction"],
    ["#wonder", "#ocean", "#amazement", "#awe"],
    ["#grace", "#urban", "#elegance", "#beauty"],
    ["#magic", "#rural", "#enchantment", "#spell"],
    ["#beauty", "#mountain", "#aesthetic", "#pleasing"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#grace", "#forest", "#elegance", "#beauty"],
    ["#charm", "#ocean", "#appeal", "#attraction"],
    ["#wonder", "#city", "#amazement", "#awe"],
    ["#majesty", "#country", "#grandeur", "#splendor"],
    ["#charm", "#mountain", "#appeal", "#attraction"],
    ["#beauty", "#desert", "#aesthetic", "#pleasing"],
    ["#wonder", "#forest", "#amazement", "#awe"],
    ["#grace", "#ocean", "#elegance", "#beauty"],
    ["#magic", "#urban", "#enchantment", "#spell"],
    ["#beauty", "#rural", "#aesthetic", "#pleasing"],
    ["#majesty", "#mountain", "#grandeur", "#splendor"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#charm", "#forest", "#appeal", "#attraction"],
    ["#beauty", "#ocean", "#aesthetic", "#pleasing"],
    ["#wonder", "#city", "#amazement", "#awe"],
    ["#grace", "#country", "#elegance", "#beauty"],
    ["#magic", "#mountain", "#enchantment", "#spell"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#grace", "#forest", "#elegance", "#beauty"],
    ["#majesty", "#ocean", "#grandeur", "#splendor"],
    ["#charm", "#urban", "#appeal", "#attraction"],
    ["#magic", "#rural", "#enchantment", "#spell"],
    ["#beauty", "#mountain", "#aesthetic", "#pleasing"],
    ["#wonder", "#desert", "#amazement", "#awe"],
    ["#grace", "#forest", "#elegance", "#beauty"],
    ["#charm", "#ocean", "#appeal", "#attraction"],
    ["#wonder", "#city", "#amazement", "#awe"],
    ["#majesty", "#country", "#grandeur", "#splendor"],
    ["#charm", "#mountain", "#appeal", "#attraction"],
    ["#beauty", "#desert", "#aesthetic", "#pleasing"],
    ["#wonder", "#forest", "#amazement", "#awe"],
    ["#grace", "#ocean", "#elegance", "#beauty"],
    ["#magic", "#urban", "#enchantment", "#spell"],
    ["#beauty", "#rural", "#aesthetic", "#pleasing"]
  ]

  // 生成180个hashtag集合
  const hashtagSets = []
  for (let i = 0; i < 180; i++) {
    const baseIndex = i % baseHashtags.length
    hashtagSets.push([...baseHashtags[baseIndex]])
  }

  const mockImages = []
  
  for (let i = 0; i < 180; i++) {
    mockImages.push({
      id: i + 1,
      title: titles[i],
      author: authors[i],
      imageUrl: `https://picsum.photos/400/300?random=${i + 1}`,
      hashtags: hashtagSets[i]
    })
  }
  
  return mockImages
}

// 生成180个测试图片数据
const mockImages = generateMockImages()

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '18')
  
  let filteredImages = mockImages
  
  // 如果有搜索查询，过滤图片
  if (query) {
    const searchTerm = query.toLowerCase()
    filteredImages = mockImages.filter(image => 
      image.title.toLowerCase().includes(searchTerm) ||
      image.author.toLowerCase().includes(searchTerm) ||
      image.hashtags.some(tag => tag.toLowerCase().includes(searchTerm))
    )
  }
  
  // 分页处理
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedImages = filteredImages.slice(startIndex, endIndex)
  
  // 模拟API延迟
  if(page>1) {
    await new Promise(resolve => setTimeout(resolve, 500))
  } else {
    await new Promise(resolve => setTimeout(resolve, 30))
  }
  
  return NextResponse.json({
    images: paginatedImages,
    total: filteredImages.length,
    page,
    limit,
    hasMore: endIndex < filteredImages.length
  })
}

// 获取特定 hashtag 的 post 个数
export async function POST(request: Request) {
  try {
    const { hashtag } = await request.json()
    
    if (!hashtag) {
      return NextResponse.json({ error: 'Hashtag is required' }, { status: 400 })
    }
    
    // 计算包含该 hashtag 的图片数量
    if(hashtag === 'photos'){
      const postCount = mockImages.length
      return NextResponse.json({
        hashtag,
        postCount,
        success: true
      })
    }
    
    const hashtagPosts = mockImages.filter(image => 
      image.hashtags.some(tag => 
        tag.toLowerCase().includes(hashtag.toLowerCase())
      )
    )
    
    const postCount = hashtagPosts.length
    
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 30))
    
    return NextResponse.json({
      hashtag,
      postCount,
      success: true
    })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
} 