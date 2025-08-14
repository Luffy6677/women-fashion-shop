import { Product } from '../store/useStore';

// 模拟商品数据
export const mockProducts: Product[] = [
  {
    id: '1',
    name: '简约针织连衣裙',
    price: 299,
    originalPrice: 399,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20minimalist%20knit%20dress%20black%20white%20clean%20background%20fashion%20photography&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20dress%20side%20view%20minimalist%20style%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20dress%20back%20view%20elegant%20minimalist%20clean%20background&image_size=portrait_4_3'
    ],
    category: '连衣裙',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['黑色', '白色', '米色'],
    description: '经典简约设计，采用优质针织面料，舒适透气，适合多种场合穿着。',
    material: '70%棉 30%聚酯纤维',
    careInstructions: '机洗冷水，悬挂晾干',
    rating: 4.8,
    reviewCount: 156,
    isNew: true,
    salesCount: 89
  },
  {
    id: '2',
    name: '经典白衬衫',
    price: 199,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=classic%20white%20shirt%20minimalist%20clean%20background%20fashion%20photography&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20shirt%20side%20view%20classic%20style%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=white%20shirt%20detail%20view%20buttons%20collar%20clean%20background&image_size=portrait_4_3'
    ],
    category: '上衣',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['白色'],
    description: '百搭经典白衬衫，精致剪裁，适合职场和日常穿搭。',
    material: '100%棉',
    careInstructions: '机洗温水，熨烫整理',
    rating: 4.6,
    reviewCount: 203,
    isHot: true,
    salesCount: 245
  },
  {
    id: '3',
    name: '高腰阔腿裤',
    price: 259,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=high%20waist%20wide%20leg%20pants%20minimalist%20style%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wide%20leg%20pants%20side%20view%20elegant%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=high%20waist%20pants%20detail%20view%20clean%20background&image_size=portrait_4_3'
    ],
    category: '下装',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['黑色', '深蓝色', '米色'],
    description: '高腰设计修饰身形，阔腿版型优雅舒适，展现现代女性魅力。',
    material: '65%聚酯纤维 35%粘胶',
    careInstructions: '干洗或手洗',
    rating: 4.7,
    reviewCount: 128,
    salesCount: 167
  },
  {
    id: '4',
    name: '羊毛大衣',
    price: 899,
    originalPrice: 1299,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wool%20coat%20elegant%20minimalist%20style%20clean%20background%20fashion&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wool%20coat%20side%20view%20elegant%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=wool%20coat%20detail%20view%20buttons%20texture%20clean%20background&image_size=portrait_4_3'
    ],
    category: '外套',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['驼色', '黑色', '深蓝色'],
    description: '精选优质羊毛面料，经典版型设计，保暖又时尚的秋冬必备单品。',
    material: '80%羊毛 20%聚酯纤维',
    careInstructions: '专业干洗',
    rating: 4.9,
    reviewCount: 89,
    isHot: true,
    salesCount: 134
  },
  {
    id: '5',
    name: '丝质围巾',
    price: 159,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=silk%20scarf%20elegant%20minimalist%20clean%20background%20fashion%20accessory&image_size=square',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=silk%20scarf%20folded%20view%20elegant%20clean%20background&image_size=square',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=silk%20scarf%20texture%20detail%20clean%20background&image_size=square'
    ],
    category: '配饰',
    sizes: ['均码'],
    colors: ['米色', '深蓝色', '黑色'],
    description: '100%真丝材质，触感丝滑，多种系法，为造型增添优雅气质。',
    material: '100%桑蚕丝',
    careInstructions: '手洗冷水，阴干',
    rating: 4.5,
    reviewCount: 67,
    isNew: true,
    salesCount: 78
  },
  {
    id: '6',
    name: '修身牛仔裤',
    price: 229,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=slim%20fit%20jeans%20minimalist%20style%20clean%20background%20fashion&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=jeans%20side%20view%20slim%20fit%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=jeans%20detail%20view%20stitching%20clean%20background&image_size=portrait_4_3'
    ],
    category: '下装',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['深蓝色', '黑色'],
    description: '经典修身版型，优质牛仔面料，舒适有型，百搭必备单品。',
    material: '98%棉 2%弹性纤维',
    careInstructions: '机洗冷水，翻面晾干',
    rating: 4.4,
    reviewCount: 192,
    salesCount: 298
  },
  {
    id: '7',
    name: '蕾丝上衣',
    price: 189,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=lace%20top%20elegant%20minimalist%20clean%20background%20fashion&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=lace%20top%20side%20view%20elegant%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=lace%20detail%20texture%20elegant%20clean%20background&image_size=portrait_4_3'
    ],
    category: '上衣',
    sizes: ['S', 'M', 'L'],
    colors: ['白色', '黑色', '米色'],
    description: '精致蕾丝工艺，优雅浪漫，适合约会和特殊场合穿着。',
    material: '90%聚酯纤维 10%弹性纤维',
    careInstructions: '手洗冷水，平铺晾干',
    rating: 4.6,
    reviewCount: 145,
    isNew: true,
    salesCount: 112
  },
  {
    id: '8',
    name: '针织开衫',
    price: 269,
    images: [
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20cardigan%20minimalist%20style%20clean%20background%20fashion&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cardigan%20open%20view%20minimalist%20clean%20background&image_size=portrait_4_3',
      'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20cardigan%20detail%20buttons%20clean%20background&image_size=portrait_4_3'
    ],
    category: '外套',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['米色', '深蓝色', '灰色'],
    description: '柔软针织面料，舒适保暖，简约设计适合叠穿搭配。',
    material: '60%羊毛 40%腈纶',
    careInstructions: '手洗或干洗',
    rating: 4.7,
    reviewCount: 98,
    salesCount: 156
  }
];

// 轮播图数据
export const bannerImages = [
  {
    id: '1',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20banner%20minimalist%20style%20women%20clothing%20elegant%20black%20white&image_size=landscape_16_9',
    title: '新季时尚',
    subtitle: '简约优雅，定义你的风格',
    link: '/products'
  },
  {
    id: '2',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=autumn%20winter%20collection%20minimalist%20fashion%20elegant%20coat%20style&image_size=landscape_16_9',
    title: '秋冬新品',
    subtitle: '温暖与时尚的完美结合',
    link: '/products?category=外套'
  },
  {
    id: '3',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=sale%20promotion%20minimalist%20fashion%20elegant%20style%20black%20white&image_size=landscape_16_9',
    title: '限时优惠',
    subtitle: '精选商品最高5折',
    link: '/sale'
  }
];

// 用户评价数据
export const mockReviews = [
  {
    id: '1',
    productId: '1',
    userId: 'user1',
    userName: '小美',
    rating: 5,
    content: '质量很好，穿着很舒服，版型也很好看！',
    images: [],
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    productId: '1',
    userId: 'user2',
    userName: '时尚达人',
    rating: 4,
    content: '面料很舒服，就是颜色比图片稍微深一点。',
    images: [],
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    productId: '2',
    userId: 'user3',
    userName: '职场女性',
    rating: 5,
    content: '非常适合上班穿，质感很好，推荐！',
    images: [],
    createdAt: '2024-01-12'
  }
];

// 尺码对照表
export const sizeChart = {
  'S': { bust: '84-88', waist: '64-68', hip: '88-92' },
  'M': { bust: '88-92', waist: '68-72', hip: '92-96' },
  'L': { bust: '92-96', waist: '72-76', hip: '96-100' },
  'XL': { bust: '96-100', waist: '76-80', hip: '100-104' }
};