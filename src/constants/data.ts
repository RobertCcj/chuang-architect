import type { Project, ServiceStep, PhilosophyItem } from '../types';

export const ARCHITECT_PROFILE = {
  name: '莊・建築設計事務所',
  enName: 'CHUANG ARCHITECTS',
  jpName: '創・建築設計事務所',
  slogan: '「余白、光影、純粹的呼吸。」',
  concept: '我們深信建築並非只是鋼筋水泥的堆疊，而是承載生活、風與光影的容器。秉持日系簡約的精神，融入低彩度的自然材質，還原空間最本質的安寧與力量。',
  foundingYear: '2016',
  address: '台北市大安區青田街十巷十二號二樓',
  phone: '+886 2 2703 8899',
  email: 'info@chuang-architects.com',
  workingHours: 'Mon - Fri | 09:30 - 18:30 (預約制)',
};

export const PHILOSOPHIES: PhilosophyItem[] = [
  {
    id: 1,
    title: '餘白之美',
    jpTitle: '余白の美',
    englishSub: 'Ma - The Beauty of Silence',
    description: '不過度填滿空間，留出風與陽光的行經路徑，讓居者在日常的節奏中，獲得思緒的餘裕。'
  },
  {
    id: 2,
    title: '與自然共呼吸',
    jpTitle: '自然との調和',
    englishSub: 'Shakkei - Borrowed Scenery',
    description: '藉由刻意引導的開窗、借景庭園，模糊室內外的邊界，使四季流轉的微風與溫差成為最奢侈的裝飾。'
  },
  {
    id: 3,
    title: '質樸的感官',
    jpTitle: '素材の息吹',
    englishSub: 'Wabi-Sabi - Raw Textures',
    description: '選用珪藻土、手作批土、實木、麻砂與銹鐵，保留素材最原始的觸感與微瑕，在歲月中逐漸溫潤。'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: '風之谷・森居',
    jpTitle: '風の谷・谷の家',
    category: 'residential',
    description: '隱於山林之間的私人木結構住宅，以高挑挑空、自然借景為核心，讓森林成為起居作息最美的背幕。',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    details: {
      location: '台灣 苗栗三義',
      year: '2024',
      area: '88 坪',
      structure: '重木結構 (GLT Heavy Timber) x 鋼筋混凝土底座',
      concept: '利用傾斜屋頂引導山谷間的西南風，大面積的無框格子落地窗，將朝陽至落日的光影痕跡悉數收入室內。'
    }
  },
  {
    id: 'p2',
    title: '間・茶室',
    jpTitle: 'はざま・茶室と中庭',
    category: 'commercial',
    description: '繁華都會街角的一抹靜謐。將日本茶道、枯山水以及極簡幾何線條完美融會的展示與休閒茶空間。',
    imageUrl: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    details: {
      location: '台灣 台北市大安區',
      year: '2023',
      area: '45 坪',
      structure: '鋼骨混凝土、頂級珪藻土、京都黑川沙',
      concept: '「無，即是有。」以木質格柵過濾外界喧囂，創造一個低照度的沉浸式品茗世界，使思緒在暗影中沉澱。'
    }
  },
  {
    id: 'p3',
    title: '青田町之町家改建',
    jpTitle: '青田町・古民家再生',
    category: 'renovation',
    description: '具有50年歷史的日式老屋改建，以不破壞原有結構為原則，揉入現代精緻的隔熱、節能與無障礙機能。',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    details: {
      location: '台灣 台北市大安區',
      year: '2025',
      area: '52 坪',
      structure: '既有木造結構補強、低碳呼吸牆工法',
      concept: '尊重歷史的痕跡，保留原有斑駁的檜木樑柱，僅透過玻璃天井拉入垂直採光，令時間與空間產生溫暖的對話。'
    }
  },
  {
    id: 'p4',
    title: '水鏡住宅',
    jpTitle: '水面と光の邸宅',
    category: 'residential',
    description: '坐落於平原邊緣的極簡透天別墅，透過基地的無邊際水池，創造出天光雲影與建築立面交疊的澄澈景觀。',
    imageUrl: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    details: {
      location: '台灣 宜蘭冬山',
      year: '2025',
      area: '120 坪',
      structure: '清水混凝土 (Exposed Concrete)、鋼骨結構',
      concept: '以清爽白灰清水模為底氣，建築宛如漂浮於水鏡之上。風一吹，漣漪與在天花板折射的水光相映成趣。'
    }
  },
  {
    id: 'p5',
    title: '浮世之丘・里山景觀',
    jpTitle: '里山・ウキヨの庭',
    category: 'landscape',
    description: '與大自然最質樸的連結。運用在地原生植物、無接縫石砌，雕琢一個可以漫步、聆聽風聲的生態自然庭園。',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    details: {
      location: '台灣 新竹寶山',
      year: '2024',
      area: '320 坪',
      structure: '手作疊石砌工法、保水生態池結構',
      concept: '不整地、不鋪設大面積硬化水泥，而是順應原有丘陵坡度，藉由疊石、落水與雜木樹林的佈局，回歸原始里山之美。'
    }
  },
  {
    id: 'p6',
    title: '靜石・烘焙概念店',
    jpTitle: '静石・ミニマルベーカリー',
    category: 'commercial',
    description: '融合永恆石材與柔和燈光設計，精準、內斂、不多修飾，使麵包烘焙的香氣與色澤成為空間中的唯一主角。',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    details: {
      location: '台灣 台中市西區',
      year: '2023',
      area: '35 坪',
      structure: '不鏽鋼細金屬、水刷石壁面、義大利石灰石',
      concept: '利用純粹幾何切割，排除一切繁複陳列。巨大的粗糙板岩櫃檯頂立於銀白空間中央，彰顯時間堆疊的神聖厚重。'
    }
  }
];

export const SERVICE_STEPS: ServiceStep[] = [
  {
    id: 1,
    stepNumber: '01',
    title: '意向諮詢與對話',
    jpTitle: 'ヒアリング',
    description: '深入理解業主的生活喜好、作息慣例與對美學的隱性嚮往。我們在此階段進行基地現勘與法規初步檢索，勾勒出最初步的感知輪廓。',
    points: ['現況量測與光影探勘', '預算配置與時間進程估算', '美學共識與理念確認']
  },
  {
    id: 2,
    stepNumber: '02',
    title: '基本規劃與概念定調',
    jpTitle: '基本設計',
    description: '提出平面關係配置、動線概念及外觀模擬。透過手繪草圖、物理實體模型或3D建模，共同討論風與光的可行路徑。',
    points: ['平面機能佈局與風向光線分析', '1/50 或 1/100 手作實體模型探討', '主要材質搭配提案 (Mood Board)']
  },
  {
    id: 3,
    stepNumber: '03',
    title: '實施設計與工料籌備',
    jpTitle: '実施設計と見積もり',
    description: '繪製極精密施工細部大樣圖，包含陰影凹槽、收邊細節、各類工法銜接計畫。與工班技師研商，挑選精準產地石木材，確保圖面完美付諸現實。',
    points: ['全套結構、機電、細部施工圖', '特選材料打樣與手感實測（石材、手作壁面）', '詳實工程造價估算與發包說明']
  },
  {
    id: 4,
    stepNumber: '04',
    title: '工法監理與匠藝控制',
    jpTitle: '現場監理',
    description: '由主持設計師與工程團隊全程把關現場工藝品質。特別著重清水混凝土模板灌漿、木結構拼接、珪藻土批土紋理等高難度手作細節與收邊。',
    points: ['主持設計師定期工地現勘查核', '關鍵節點放樣與泥作/木作細部微調', '機電與隱蔽工程影像詳實建檔']
  },
  {
    id: 5,
    stepNumber: '05',
    title: '細微調整與竣工交付',
    jpTitle: '引き渡し與アフター',
    description: '建築竣工後的超精細微調與清潔，搭配全屋光影照明調校。交付完整使用維護指南、全套竣工圖說與細緻的後續售後保固承諾。',
    points: ['全時段多角度人工光源與自然光交校', '建築各項設備與結構材料養護講接', '一年保固及安心維建檢查']
  }
];
