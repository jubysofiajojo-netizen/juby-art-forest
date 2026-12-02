export const ARTIST_SECRETS_BY_ISLAND = {
  'island-01': ['01', '02', '03'],
  'island-02': ['04', '05', '06'],
  'island-03': ['07', '08', '09'],
  'island-04': ['10', '11', '12', '13'],
  'island-05': ['14', '15', '16', '17', '18']
};

export const ARTIST_SECRETS = {
  '01': {
    id: '01',
    islandId: 'island-01',
    name_zh: '彼埃・蒙德里安',
    name_en: 'Piet Mondrian',
    life: '1872–1944',
    image: 'assets/portraits/01-mondrian.jpg',
    intro: '從荷蘭風景畫家，走到只用線條與原色的抽象大師。',
    stories: [
      {
        tag: '畫風大轉彎',
        title: '他早年其實畫風景',
        text: '今天一看到蒙德里安，大家就想到紅、黃、藍色塊與黑色格線；但他早期畫過大量荷蘭鄉村、河流、樹木與農舍。從自然寫生、象徵主義、立體派到幾何抽象，他花了多年才逐漸走向自己最知名的風格。',
        level: 'A',
        sources: [{ id: 'MO1', title: 'MoMA｜Piet Mondrian 藝術家資料', url: 'https://www.moma.org/artists/4057-piet-mondrian' }]
      },
      {
        tag: '生活也是作品',
        title: '工作室像一幅會變動的畫',
        text: '蒙德里安會在白色工作室牆上貼彩色矩形紙片，反覆調整比例與位置，測試色塊之間的平衡。他的家具也經常簡潔排列，讓工作室成為一個立體的構圖實驗場。',
        level: 'A',
        sources: [{ id: 'MO2', title: 'MoMA｜Mondrian 的工作室與展覽資料', url: 'https://www.moma.org/calendar/exhibitions/470' }]
      },
      {
        tag: '節奏感冷知識',
        title: '他迷上爵士樂與波吉伍吉',
        text: '移居紐約後，蒙德里安深受爵士樂、波吉伍吉節奏吸引。《百老匯爵士樂》把城市燈光、街道節奏與音樂律動轉成跳動的小色塊；晚年未完成的《勝利波吉伍吉》也延續這種節奏感。',
        level: 'A',
        sources: [{ id: 'MO8', title: 'MoMA｜蒙德里安與爵士、Boogie-Woogie', url: 'https://www.moma.org/collection/works/78682?locale=en' }]
      }
    ],
    cross_media: {
      title: '時尚設計｜Yves Saint Laurent「蒙德里安洋裝」',
      description: '1965–66 秋冬系列中，YSL 將蒙德里安的幾何構圖轉譯成羊毛針織洋裝。FIT 指出知名「蒙德里安系列」其實只有六件直接呼應畫作的洋裝，卻成為時裝史上最常被引用的藝術跨界案例之一。',
      sources: [
        { id: 'MO3', title: '大都會藝術博物館｜YSL Mondrian 洋裝（1965–66）', url: 'https://www.metmuseum.org/art/collection/search/83442' },
        { id: 'MO4', title: 'Museum at FIT｜YSL 的 Mondrian Collection', url: 'https://exhibitions.fitnyc.edu/paris-refashioned/yves-saint-laurents-mondrian-collection/' }
      ]
    },
    fact_check_note: '洋裝是時裝設計師對蒙德里安視覺語彙的轉譯，不是蒙德里安本人設計服裝。'
  },
  '02': {
    id: '02',
    islandId: 'island-01',
    name_zh: '亨利・馬諦斯',
    name_en: 'Henri Matisse',
    life: '1869–1954',
    image: 'assets/portraits/02-matisse.jpg',
    intro: '當身體不再允許他站著畫畫，他改用剪刀繼續創作。',
    stories: [
      {
        tag: '貓奴日常',
        title: '三隻貓每天有布里歐麵包吃',
        text: '馬諦斯晚年住在法國旺斯 Villa Le Rêve 時，養了 Minouche、Coussi、La Puce 三隻貓。Sotheby’s 記載，他每天早上會分給牠們一點布里歐麵包（brioche）。這些貓也常陪在他身邊，成為病中生活的陪伴。',
        level: 'A',
        sources: [{ id: 'MA1', title: 'Sotheby’s｜21 Facts About Henri Matisse（含三隻貓）', url: 'https://www.sothebys.com/en/articles/21-facts-about-henri-matisse' }]
      },
      {
        tag: '藝術家的禮物',
        title: '送給畢卡索的白鴿，後來成為和平象徵',
        text: '方向要記清楚：是馬諦斯把自己珍愛的白色扇尾鴿送給畢卡索，不是畢卡索送給馬諦斯。畢卡索替牠畫像；詩人 Louis Aragon 認為這隻鴿子很像和平鴿，後來畢卡索的鴿子圖像成為和平宣傳的重要視覺符號。',
        level: 'A',
        sources: [{ id: 'MA2', title: 'The New Yorker｜Matisse 與送給 Picasso 的白鴿（1951）', url: 'https://www.newyorker.com/magazine/1951/12/29/henri-matisse-profile-king-of-the-wild-beasts-ii' }]
      },
      {
        tag: '晚年轉型',
        title: '他把剪刀當成畫筆',
        text: '1941 年重大手術後，馬諦斯難以長時間站立作畫。他有時坐在輪椅上，拿著綁有蠟筆的長竹竿在牆面畫大型設計；後來又發展出「用剪刀作畫」：先把紙塗上顏色，再剪出形狀、重新排列。這不是退而求其次，而是他重新發明色彩與線條關係的創作方法。',
        level: 'A',
        sources: [{ id: 'MA3', title: 'MoMA Magazine｜Matisse 的剪紙創作', url: 'https://www.moma.org/magazine/articles/1156' }]
      }
    ],
    cross_media: {
      title: '流行服飾｜UNIQLO UT 首度推出 Matisse 合作系列',
      description: 'UNIQLO 於 2025 年春夏推出 Henri Matisse UT 合作系列，將剪紙、植物與人物等圖像轉化為日常服飾。這是一個當代品牌如何把美術館作品帶進生活的實例。',
      sources: [{ id: 'MA4', title: 'UNIQLO｜2025 Matisse UT 合作系列', url: 'https://www.uniqlo.com/us/en/news/topics/2025031001/' }]
    },
    fact_check_note: '白鴿贈送方向依 1951 年《The New Yorker》人物報導：馬諦斯 → 畢卡索。貓名與早餐故事可追溯至 Sotheby’s 藝術史文章。'
  },
  '03': {
    id: '03',
    islandId: 'island-01',
    name_zh: '喬治・秀拉',
    name_en: 'Georges Seurat',
    life: '1859–1891',
    image: 'assets/portraits/03-seurat.jpg',
    intro: '他把色彩研究得像科學，也讓一幅畫走進電影與音樂劇。',
    stories: [
      {
        tag: '不只畫點點',
        title: '他更在意色彩如何被眼睛混合',
        text: '秀拉研究色彩對比與視覺混色，將不同顏色分開並置，讓觀者的眼睛在觀看時產生混色效果。這種方法常被稱為點描法，但他更接近以「分色主義」理解自己的創作：重點是色彩如何組織，而不只是畫面有很多小點。',
        level: 'A',
        sources: [{ id: 'SE3', title: 'Art Institute of Chicago｜秀拉《大碗島》研究與習作', url: 'https://archive.artic.edu/seurat/seurat_selected.html' }]
      },
      {
        tag: '像研究員一樣',
        title: '名畫之前，先做大量草稿與習作',
        text: '《大碗島的星期日下午》不是一氣呵成的作品。芝加哥藝術博物館保存並公開多幅人物、樹木、構圖與色彩習作，讓人看見秀拉如何反覆測試人物站位與畫面節奏，再完成大型畫布。',
        level: 'A',
        sources: [{ id: 'SE3', title: 'Art Institute of Chicago｜秀拉《大碗島》研究與習作', url: 'https://archive.artic.edu/seurat/seurat_selected.html' }]
      },
      {
        tag: '電影裡的小女孩',
        title: '《蹺課天才》讓觀眾盯著名畫看',
        text: '1986 年電影《Ferris Bueller’s Day Off》（《蹺課天才》）中，Cameron 在芝加哥藝術博物館凝視《大碗島的星期日下午》裡的小女孩。美術館甚至製作了電影取景導覽，指出電影中的畫作位置。',
        level: 'A',
        sources: [{ id: 'SE1', title: 'Art Institute of Chicago｜《Ferris Bueller’s Day Off》與秀拉名畫', url: 'https://archive.artic.edu/artvisit/pdfs/Bueller.pdf' }]
      }
    ],
    cross_media: {
      title: '舞台劇｜音樂劇《Sunday in the Park with George》',
      description: '作曲家 Stephen Sondheim 與編劇／導演 James Lapine 以秀拉及《大碗島的星期日下午》為靈感，創作音樂劇《Sunday in the Park with George》。第一幕聚焦一位虛構化的秀拉如何完成名畫，讓靜態畫作變成舞台上的人物與故事。',
      sources: [{ id: 'SE2', title: 'James Lapine｜音樂劇《Sunday in the Park with George》', url: 'https://www.jameslapine.com/sunday' }]
    },
    fact_check_note: '秀拉的作品常被用來說明點描與分色主義，但兩者不是完全相同的術語。'
  },
  '04': {
    id: '04',
    islandId: 'island-02',
    name_zh: '凱斯・哈林',
    name_en: 'Keith Haring',
    life: '1958–1990',
    image: 'assets/portraits/04-haring.jpg',
    intro: '他把街頭當成畫廊，也把舞蹈、音樂與社會議題畫在一起。',
    stories: [
      {
        tag: '地鐵畫家',
        title: '在黑色廣告看板上用白粉筆作畫',
        text: '哈林常在紐約地鐵站空白的黑色廣告看板上，以白色粉筆快速繪畫。作品容易被擦掉、也會被下一張廣告覆蓋；他回憶自己曾因此被警方逮捕。地鐵不是正式畫廊，卻讓他直接接觸每天通勤的人。',
        level: 'A',
        sources: [{ id: 'HA1', title: 'Keith Haring 官方網站｜Rolling Stone 訪談（1989）', url: 'https://www.haring.com/!/selected_writing/rolling-stone-1989' }]
      },
      {
        tag: '藝術走進街區',
        title: '開 Pop Shop 是想讓一般人也買得到',
        text: '1986 年哈林在紐約開設 Pop Shop，販售印有自己圖像的衣服與日用品。他希望年輕人、學生與一般民眾也能接觸作品，而不是只有畫廊收藏家才看得到藝術。',
        level: 'A',
        sources: [{ id: 'HA3', title: 'Keith Haring Foundation｜藝術家生平與 Pop Shop', url: 'https://www.haring.com/' }]
      },
      {
        tag: '舞台與身體',
        title: '他把 Grace Jones 的服裝變成大型畫布',
        text: '哈林與 Grace Jones 合作，參與她 1986 年〈I’m Not Perfect (But I’m Perfect for You)〉音樂錄影帶。影片中，他在大型服裝上作畫，Grace Jones 穿著這件作品登場；畫作、時裝、表演和 MV 在同一個畫面交會。',
        level: 'A',
        sources: [{ id: 'HA2', title: 'The Guardian｜Keith Haring 與 Grace Jones 音樂錄影帶', url: 'https://www.theguardian.com/artanddesign/2012/may/04/keith-haring-google-doodle' }]
      }
    ],
    cross_media: {
      title: '音樂錄影帶｜Grace Jones〈I’m Not Perfect〉（1986）',
      description: '這不是單純「風格相似」：哈林本人確實參與影片視覺創作，並與 Grace Jones、Andy Warhol 同框。可作為藝術家跨界合作的明確案例。',
      sources: [{ id: 'HA2', title: 'The Guardian｜Keith Haring 與 Grace Jones 音樂錄影帶', url: 'https://www.theguardian.com/artanddesign/2012/may/04/keith-haring-google-doodle' }]
    },
    fact_check_note: '哈林的「Crack is Wack」壁畫及 AIDS 防治作品，也顯示公共藝術能回應社會議題。'
  },
  '05': {
    id: '05',
    islandId: 'island-02',
    name_zh: '草間彌生',
    name_en: 'Yayoi Kusama',
    life: '1929–2026',
    image: 'assets/portraits/05-kusama.jpg',
    intro: '圓點與鏡屋背後，是她長年把內在視覺經驗轉化成藝術的歷程。',
    stories: [
      {
        tag: '圓點從哪裡來？',
        title: '童年視覺經驗成為創作素材',
        text: '草間彌生官方生平記載，她自童年便經歷視覺幻象與幻覺，早期圓點與網狀圖案作品也與這些經驗有關。她後來發展出重複、延展、鏡像與「自我消融」等創作概念。介紹時應避免把她的藝術簡化成「只是喜歡圓點」。',
        level: 'A',
        sources: [{ id: 'KU1', title: 'Yayoi Kusama 官方網站｜生平與創作經歷', url: 'https://yayoi-kusama.jp/en/biography/' }]
      },
      {
        tag: '寫信求助',
        title: '她曾向 Georgia O’Keeffe 請教如何闖蕩藝術界',
        text: '1955 年，草間彌生寫信給美國藝術家 Georgia O’Keeffe，分享自己的作品並詢問如何在海外發展。O’Keeffe 回信鼓勵她，給她實際建議。兩年後草間彌生前往美國，開始在紐約發展。',
        level: 'A',
        sources: [{ id: 'KU2', title: 'NGV｜草間彌生寫信給 Georgia O’Keeffe', url: 'https://www.ngv.vic.gov.au/labels/yayoi-kusama-artwork-labels-didactics/' }]
      },
      {
        tag: '無限延伸',
        title: '鏡屋讓觀眾成為作品的一部分',
        text: '草間彌生的 Infinity Mirror Rooms 利用鏡面、燈光與重複物件，讓有限空間看起來無限延伸。觀眾走進去時，自己的身影也成為作品的一部分。她的藝術實踐亦包括表演、時裝活動、電影、小說與詩。',
        level: 'A',
        sources: [{ id: 'KU1', title: 'Yayoi Kusama 官方網站｜生平與創作經歷', url: 'https://yayoi-kusama.jp/en/biography/' }]
      }
    ],
    cross_media: {
      title: '時尚合作與紀錄片｜Louis Vuitton × Kusama；《Kusama: Infinity》',
      description: 'Louis Vuitton 於 2012、2023 年推出與草間彌生相關的合作系列；2018 年紀錄片《Kusama: Infinity》則介紹她的創作與藝術生涯。特別提醒：草間彌生已於 2026 年 8 月 14 日在東京逝世，享年 97 歲，官方於 8 月 27 日公告。',
      sources: [
        { id: 'KU3', title: 'David Zwirner｜Louis Vuitton 與 Kusama 2023 合作', url: 'https://www.davidzwirner.com/news/2023/creating-infinity-the-worlds-of-louis-vuitton-and-yayoi-kusama' },
        { id: 'KU4', title: 'Smithsonian｜紀錄片《Kusama: Infinity》', url: 'https://www.si.edu/object/kusama-infinity-magnolia-pictures-goodmovies-entertainment-lenz-filmz-and-submarine-present%3Asiris_sil_1107945' },
        { id: 'KU5', title: '草間彌生官方網站｜2026 年 8 月 14 日逝世公告', url: 'https://yayoi-kusama.jp/en/news4518/' }
      ]
    },
    fact_check_note: '生卒年更新為 1929–2026；這份資料以 2026 年 11 月 27 日為查核基準。'
  },
  '06': {
    id: '06',
    islandId: 'island-02',
    name_zh: '安迪・沃荷',
    name_en: 'Andy Warhol',
    life: '1928–1987',
    image: 'assets/portraits/06-warhol.jpg',
    intro: '他把商品、名人、唱片封面與日常生活都變成藝術素材。',
    stories: [
      {
        tag: '貓咪迷',
        title: '他養過 25 隻貓，幾乎全叫 Sam',
        text: '沃荷與母親 Julia 曾照顧許多貓，幾乎所有貓都叫 Sam。兩人還共同製作一本小型藝術書《25 Cats Name[d] Sam and One Blue Pussy》；書名有 25 隻貓，但實際印製版本中只出現其中 18 隻。',
        level: 'A',
        sources: [{ id: 'WA1', title: 'Smithsonian｜Warhol 的 25 隻貓與畫冊', url: 'https://www.si.edu/object/siris_sil_1066770' }]
      },
      {
        tag: '時間膠囊',
        title: '569 個紙箱保存他的日常生活',
        text: '1970 年代起，沃荷把收到的信件、報紙、邀請函、照片、物品與生活片段放進紙箱封存。安迪・沃荷美術館保存 610 號以內的 Time Capsules，其中標準紙箱有 569 個。這些箱子讓日常瑣事也成為藝術史研究資料。',
        level: 'A',
        sources: [{ id: 'WA3', title: 'The Andy Warhol Museum｜Time Capsules 典藏', url: 'https://www.warhol.org/collection/time-capsules/' }]
      },
      {
        tag: '香蕉唱片',
        title: '一根香蕉成為搖滾史上最知名的封面之一',
        text: '1967 年，沃荷為 The Velvet Underground & Nico 設計唱片封面：白底上是一根黃色香蕉，早期版本甚至可剝開外層貼紙。這讓平凡商品圖像變成唱片設計經典。',
        level: 'A',
        sources: [{ id: 'WA2', title: 'The Andy Warhol Museum｜Velvet Underground 香蕉唱片封面', url: 'https://press.warhol.org/press/the-velvet-underground-nico-scepter-studio-sessions/' }]
      }
    ],
    cross_media: {
      title: '音樂設計｜The Velvet Underground & Nico（1967）香蕉封面',
      description: '沃荷不只是畫家，也深度參與紐約音樂與地下文化。他替樂團設計唱片封面，並與樂團合作演出／視覺活動。可讓學生比較封面最初的可剝貼紙版本與後來的再版。',
      sources: [{ id: 'WA2', title: 'The Andy Warhol Museum｜Velvet Underground 香蕉唱片封面', url: 'https://press.warhol.org/press/the-velvet-underground-nico-scepter-studio-sessions/' }]
    },
    fact_check_note: '「569 個 Time Capsules」指美術館典藏的標準紙箱數量；若要說成「569 箱完全涵蓋他一生所有物件」則不精確。'
  },
  '07': {
    id: '07',
    islandId: 'island-03',
    name_zh: '約翰尼斯・維梅爾',
    name_en: 'Johannes Vermeer',
    life: '1632–1675',
    image: 'assets/portraits/07-vermeer.jpg',
    intro: '一顆珍珠、一道光線，就能讓一幅畫留下幾百年的謎。',
    stories: [
      {
        tag: '她是誰？',
        title: '《戴珍珠耳環的少女》並非一般肖像',
        text: '毛里茲之家指出，這幅畫屬於「tronie」類型：著重表情、服裝與人物形象的研究，不一定是某位可辨認的真實人物肖像。因此，畫中少女的身分至今不明。',
        level: 'A',
        sources: [{ id: 'VE1', title: 'Mauritshuis｜《戴珍珠耳環的少女》作品資料', url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring' }]
      },
      {
        tag: '珍珠是真的嗎？',
        title: '珍珠可能只用了兩筆顏料',
        text: '仔細看少女耳邊的珍珠，它沒有明確的金屬耳勾細節，主要由幾筆亮暗筆觸構成。毛里茲之家作品研究指出，這顆珠子的呈現方式極為簡潔，也讓人懷疑它更像畫家創造的視覺效果，而非寫實記錄。',
        level: 'A',
        sources: [{ id: 'VE2', title: 'Mauritshuis｜珍珠與作品研究', url: 'https://www.mauritshuis.nl/en/our-collection/restoration-and-research/closer-to-vermeer-and-the-girl' }]
      },
      {
        tag: '光學偵探',
        title: '他是否用過暗箱，仍是研究假說',
        text: '有研究者推測維梅爾可能使用暗箱（camera obscura）觀察光線與構圖，但目前沒有直接證據證明他一定使用。紀錄片《Tim’s Vermeer》（2013）以實驗方式探索這個問題，適合當作「藝術史假說如何被測試」的例子。',
        level: 'B',
        sources: [{ id: 'VE4', title: 'Sony Pictures｜紀錄片《Tim’s Vermeer》（2013）', url: 'https://www.sonypictures.com/movies/timsvermeer' }]
      }
    ],
    cross_media: {
      title: '電影｜《戴珍珠耳環的少女》（2003）與《Tim’s Vermeer》（2013）',
      description: '2003 年電影《Girl with a Pearl Earring》改編自 Tracy Chevalier 的同名小說，以畫中少女為主角，想像作品誕生的故事；它是文學與電影對名畫的再創作，並非真實生平紀錄。',
      sources: [
        { id: 'VE3', title: 'Mauritshuis｜《戴珍珠耳環的少女》小說與電影故事', url: 'https://www.mauritshuis.nl/en/our-collection/stories/the-girl-our-most-famous-painting' },
        { id: 'VE4', title: 'Sony Pictures｜紀錄片《Tim’s Vermeer》（2013）', url: 'https://www.sonypictures.com/movies/timsvermeer' }
      ]
    },
    fact_check_note: '請把「畫中少女是誰」及「維梅爾是否使用暗箱」保留為未定問題，不要寫成已證實答案。'
  },
  '08': {
    id: '08',
    islandId: 'island-03',
    name_zh: '克勞德・莫內',
    name_en: 'Claude Monet',
    life: '1840–1926',
    image: 'assets/portraits/08-monet.jpg',
    intro: '他不只畫花園，還親手打造一座讓自己可以畫一輩子的花園。',
    stories: [
      {
        tag: '自己造景',
        title: '吉維尼睡蓮池是他親手規劃的',
        text: '莫內 1883 年搬到法國吉維尼，後來購買房屋與土地，逐步打造水園、池塘、日本橋和睡蓮景觀。晚年他幾乎把創作重心放在自己設計的花園裡，花園既是生活空間，也是長期的觀察對象。',
        level: 'A',
        sources: [
          { id: 'MO5', title: 'Fondation Claude Monet｜吉維尼花園', url: 'https://fondation-monet.com/en/monet/the-garden/' },
          { id: 'MO6', title: '大都會藝術博物館｜莫內晚年視力與畫風', url: 'https://www.metmuseum.org/art/collection/search/438007' }
        ]
      },
      {
        tag: '眼睛的變化',
        title: '白內障讓他晚年看見不同的色彩',
        text: '莫內晚年視力逐漸衰退，白內障使他難以分辨細微的形體與色彩差異。大都會藝術博物館指出，他晚期畫作因此使用更鮮明、非自然寫實的顏色與寬闊筆觸。這提醒我們：作品風格也會受到身體與感官經驗影響。',
        level: 'A',
        sources: [{ id: 'MO6', title: '大都會藝術博物館｜莫內晚年視力與畫風', url: 'https://www.metmuseum.org/art/collection/search/438007' }]
      },
      {
        tag: '電影中的名畫',
        title: '莫內作品曾成為電影情節的一部分',
        text: '1999 年電影《The Thomas Crown Affair》（《天羅地網》）以藝術品竊案為重要情節，莫內作品亦進入電影的名畫世界。使用時應說「電影以莫內作品作為藝術收藏／情節背景」，不要把電影劇情當作真實失竊事件。',
        level: 'A',
        sources: [{ id: 'MO7', title: 'American Film Institute｜《The Thomas Crown Affair》（1999）', url: 'https://watch.afi.com/movie/the-thomas-crown-affair' }]
      }
    ],
    cross_media: {
      title: '電影｜《The Thomas Crown Affair》（1999）',
      description: '電影把藝術收藏、名畫竊案與高端美術館空間結合，適合讓學生觀察：當名畫進入電影敘事時，它會從「被觀看的作品」變成推動故事的角色。',
      sources: [{ id: 'MO7', title: 'American Film Institute｜《The Thomas Crown Affair》（1999）', url: 'https://watch.afi.com/movie/the-thomas-crown-affair' }]
    },
    fact_check_note: '白內障與晚年色彩表現可作為作品觀察切入點，但不可簡化成「莫內看不見，所以畫得模糊」；他晚期創作仍有高度主動的形式探索。'
  },
  '09': {
    id: '09',
    islandId: 'island-03',
    name_zh: '愛德華・孟克',
    name_en: 'Edvard Munch',
    life: '1863–1944',
    image: 'assets/portraits/09-munch.jpg',
    intro: '《吶喊》不只是人物尖叫，也是一幅關於聽見世界的畫。',
    stories: [
      {
        tag: '誰在吶喊？',
        title: '孟克寫的是「大自然中傳來的吶喊」',
        text: '孟克描述自己與朋友散步時，天空變成血紅色，他感到疲憊、焦慮，並覺得有一聲無盡的吶喊穿過大自然。畫中人物是否正在尖叫，或是在承受這個世界的尖叫，正是作品最耐人尋味的地方。',
        level: 'A',
        sources: [{ id: 'MU2', title: 'MUNCH 孟克美術館｜《吶喊》五件事', url: 'https://www.munch.no/en/our-collection/5-things-you-should-know-about-the-scream/' }]
      },
      {
        tag: '名畫失竊記',
        title: '小偷竟留下「謝謝你們的保全太差」明信片',
        text: '1994 年冬季奧運開幕當天，《吶喊》其中一個版本遭竊。竊賊闖入後留下寫著「Many thanks for the poor security」的明信片；作品三個月後尋回。2004 年，孟克美術館的另一版本又遭持槍歹徒搶走，十年內兩度成為犯罪新聞焦點。',
        level: 'A',
        sources: [{ id: 'MU1', title: 'MUNCH 孟克美術館｜《吶喊》遭竊與流行文化', url: 'https://www.munch.no/en/our-collection/a-scream-through-culture' }]
      },
      {
        tag: '不只一幅',
        title: '《吶喊》有不同版本與版畫',
        text: '孟克將《吶喊》發展成不同媒材與版本，而不是只畫一張。不同版本的色彩、線條與人物細節並不完全相同。這可以讓學生比較：同一個情緒主題，換一種媒材或色彩，感受會不會改變？',
        level: 'A',
        sources: [{ id: 'MU2', title: 'MUNCH 孟克美術館｜《吶喊》五件事', url: 'https://www.munch.no/en/our-collection/5-things-you-should-know-about-the-scream/' }]
      }
    ],
    cross_media: {
      title: '流行文化｜《吶喊》成為全球辨識度極高的視覺符號',
      description: '孟克美術館以專題整理《吶喊》如何被挪用、改編、戲仿並進入大眾文化。可搭配 emoji、廣告或電影海報做圖像比較；若要指定某部電影／MV「直接引用原畫」，需再逐件核對，不宜只因表情相似就認定。',
      sources: [{ id: 'MU1', title: 'MUNCH 孟克美術館｜《吶喊》遭竊與流行文化', url: 'https://www.munch.no/en/our-collection/a-scream-through-culture' }]
    },
    fact_check_note: '不要把電影《驚聲尖叫》的面具直接說成取自孟克《吶喊》；目前沒有足夠依據可將兩者建立直接來源關係。'
  },
  '10': {
    id: '10',
    islandId: 'island-04',
    name_zh: '雷內・馬格利特',
    name_en: 'René Magritte',
    life: '1898–1967',
    image: 'assets/portraits/10-magritte.jpg',
    intro: '他讓日常物件變得不合理，逼我們重新思考「看見」是什麼。',
    stories: [
      {
        tag: '城市彩蛋',
        title: '比利時真的有一條「這不是一條街」',
        text: '2018 年，布魯塞爾 Tour & Taxis 新開發區替未來街道舉辦命名競賽；837 位參與者提出 1,397 個名稱，評審選出的街名中包含「Ceci n’est pas une rue」（這不是一條街），向馬格利特名作致意。精確說法是：新街道命名，不是把一條既有街道改名。',
        level: 'A',
        sources: [{ id: 'MG1', title: 'BX1｜Tour & Taxis 街道命名競賽（2018）', url: 'https://bx1.be/communes/bruxelles-ville/ceci-nest-rue-passage-de-frite-noms-rues-de-tour-taxis-connus/' }]
      },
      {
        tag: '畫與實物',
        title: '「這不是一支菸斗」不是故意耍嘴皮',
        text: '《形象的叛逆》畫出一支菸斗，下面寫著「這不是一支菸斗」。馬格利特提醒觀眾：畫上的圖像只是物品的再現，不是能裝菸草、拿來使用的實物。這個觀念也能連結今天的照片、AI 圖像與真實世界。',
        level: 'A',
        sources: [{ id: 'MG2', title: 'MoMA｜René Magritte 藝術家資料', url: 'https://www.moma.org/artists/3692-rene-magritte' }]
      },
      {
        tag: '電影裡的蘋果',
        title: '《人子》進入《天羅地網》的藝術情節',
        text: '馬格利特《人子》中，男子的臉被綠蘋果遮住。1999 年電影《The Thomas Crown Affair》以這件作品作為重要視覺與情節元素，讓更多觀眾在電影中遇見超現實主義。',
        level: 'A',
        sources: [{ id: 'MG3', title: 'Los Angeles Times｜《The Thomas Crown Affair》與《人子》', url: 'https://www.latimes.com/archives/la-xpm-1999-aug-01-ca-61734-story.html' }]
      }
    ],
    cross_media: {
      title: '電影｜《The Thomas Crown Affair》（1999）',
      description: '影片把《人子》的帽子、蘋果與遮蔽臉孔的構圖帶進電影的藝術收藏敘事。這是可追溯的名畫入鏡案例，不只是「有馬格利特風格」。',
      sources: [{ id: 'MG3', title: 'Los Angeles Times｜《The Thomas Crown Affair》與《人子》', url: 'https://www.latimes.com/archives/la-xpm-1999-aug-01-ca-61734-story.html' }]
    },
    fact_check_note: '街名確實在 2018 年命名名單中，但它是 Tour & Taxis 新街道，不是既有道路改名。'
  },
  '11': {
    id: '11',
    islandId: 'island-04',
    name_zh: '薩爾瓦多・達利',
    name_en: 'Salvador Dalí',
    life: '1904–1989',
    image: 'assets/portraits/11-dali.jpg',
    intro: '他讓生活也變成超現實表演：寵物、支票、糖果標誌都能成為作品。',
    stories: [
      {
        tag: '寵物很不普通',
        title: '豹貓 Babou 陪他出入，食蟻獸也曾上街',
        text: '達利曾飼養豹貓 Babou，並帶牠到餐廳等公共場所。1969 年，他還被拍到在巴黎街頭牽著食蟻獸散步，甚至走進地鐵。這些照片讓他的生活本身看起來就像超現實表演。',
        level: 'A',
        sources: [
          { id: 'DA1', title: 'Google Arts & Culture｜達利冷知識（Babou、支票故事）', url: 'https://artsandculture.google.com/story/TgXhiykhwdpggQ' },
          { id: 'DA2', title: 'Getty Images｜達利帶食蟻獸漫步巴黎（1969）', url: 'https://www.gettyimages.co.uk/detail/news-photo/from-barcelona-to-paris-paris-juillet-1969-f%C3%A9ru-de-news-photo/162733016' }
        ]
      },
      {
        tag: '吃霸王餐傳聞',
        title: '他據說會在支票背面畫畫',
        text: '流傳的故事說，達利在餐廳招待朋友後，會在支票背面畫上小圖，店家因為畫作可能比餐費更有價值，便捨不得兌現支票。Google Arts & Culture 收錄這則趣聞；但目前難以逐筆核對餐廳帳單，應標記為「廣為流傳的軼聞」，而非已證實每次都如此。',
        level: 'C',
        sources: [{ id: 'DA1', title: 'Google Arts & Culture｜達利冷知識（Babou、支票故事）', url: 'https://artsandculture.google.com/story/TgXhiykhwdpggQ' }]
      },
      {
        tag: '怕什麼昆蟲？',
        title: '他特別害怕蚱蜢',
        text: 'Google Arts & Culture 的達利冷知識指出，他對蚱蜢有強烈恐懼；蚱蜢在他的作品中有時也被用來連結死亡、腐敗或不安意象。這個細節很適合讓學生發現：藝術家的個人恐懼，也可能進入作品。',
        level: 'B',
        sources: [{ id: 'DA1', title: 'Google Arts & Culture｜達利冷知識（Babou、支票故事）', url: 'https://artsandculture.google.com/story/TgXhiykhwdpggQ' }]
      }
    ],
    cross_media: {
      title: '品牌、動畫與時裝｜Chupa Chups、Disney《Destino》、Schiaparelli',
      description: '1969 年達利為 Chupa Chups 提出花形商標構想；他與 Walt Disney 於 1946 年開始合作動畫《Destino》，作品延宕至 2003 年才完成；他也與 Elsa Schiaparelli 合作設計龍蝦圖案洋裝。三者分別顯示他進入商標設計、動畫與高級時裝。',
      sources: [
        { id: 'DA4', title: 'Chupa Chups 官方｜達利協助設計標誌（1969）', url: 'https://us.chupachups.com/history' },
        { id: 'DA3', title: 'D23｜Disney 與達利合作動畫《Destino》', url: 'https://d23.com/a-to-z/destino-film/' },
        { id: 'DA5', title: 'V&A｜Elsa Schiaparelli 與達利的龍蝦洋裝', url: 'https://www.vam.ac.uk/info/schiaparelli-fashion-becomes-art-exhibition-large-print-guide' }
      ]
    },
    fact_check_note: '「支票換餐費」標記為軼聞；Babou 是豹貓（ocelot），不是一般家貓；巴黎食蟻獸散步有 1969 年照片記錄。'
  },
  '12': {
    id: '12',
    islandId: 'island-04',
    name_zh: '芙烈達・卡蘿',
    name_en: 'Frida Kahlo',
    life: '1907–1954',
    image: 'assets/portraits/12-kahlo.jpg',
    intro: '她把身體、身分、文化與情感畫成自畫像，也走進今日時尚。',
    stories: [
      {
        tag: '紙鈔上的藝術家',
        title: '她的自畫像出現在墨西哥 500 披索紙鈔',
        text: '墨西哥 2010 年發行的 F 型 500 披索紙鈔，正面是 Diego Rivera，背面則有 Frida Kahlo 的自畫像與相關作品。這是紙鈔，不是硬幣；可讓孩子觀察一位藝術家如何走進日常交易使用的物件。',
        level: 'A',
        sources: [{ id: 'FR1', title: '墨西哥中央銀行｜500 披索 F 型紙鈔', url: 'https://www.banxico.org.mx/banknotes-and-coins/500-peso-banknote-type-f.html' }]
      },
      {
        tag: '服裝不只是服裝',
        title: '她的衣櫥成為一場時尚展',
        text: '芙烈達去世後，丈夫 Diego Rivera 將她的衣物與個人物品封存。2004 年，部分衣物在墨西哥城的 Casa Azul 重新被整理出來；2022 年巴黎 Palais Galliera 展出她的服裝、配件與身體支具，並展示她如何影響後來的時尚設計師。',
        level: 'A',
        sources: [{ id: 'FR3', title: 'Palais Galliera｜Frida Kahlo 衣櫥與時尚影響展', url: 'https://www.palaisgalliera.paris.fr/en/expositions/frida-kahlo-beyond-appearances' }]
      },
      {
        tag: '品牌持續引用',
        title: '她的圖像出現在當代服飾與生活商品',
        text: 'Dior 2024 度假系列明確向芙烈達致敬，設計總監 Maria Grazia Chiuri 以她的服裝、性別風格與墨西哥文化為靈感；Vans 也曾推出相關鞋款。2026 年 Medicine 推出 Frida Kahlo 限量系列，超過 20 款品項涵蓋男女服裝、配件與居家用品。這些是品牌引用／授權合作，並非藝術家本人參與設計。',
        level: 'A',
        sources: [
          { id: 'FR2', title: 'Frida Kahlo 官方品牌｜Medicine 2026 時尚系列', url: 'https://www.fridakahlo.it/en/scheda-news.php?id=477' },
          { id: 'FR5', title: 'Los Angeles Times｜Vans x Frida Kahlo 系列（2019）', url: 'https://www.latimes.com/fashion/la-ig-vans-frida-kahlo-footwear-20190626-story.html' },
          { id: 'FR6', title: 'Dior 官方｜Cruise 2024 向 Frida Kahlo 致敬', url: 'https://www.dior.com/zh_hk/fashion/womens-fashion/ready-to-wear-shows/cruise-2024-show' }
        ]
      }
    ],
    cross_media: {
      title: '電影與時尚｜《Frida》（2002）及品牌合作持續進行',
      description: '2002 年電影《Frida》由 Salma Hayek 主演；2026 年 Medicine 的系列則顯示她的視覺符號仍被當代品牌運用。可與學生討論：品牌引用藝術家形象時，如何避免只取用外表而忽略藝術家的生命故事？',
      sources: [
        { id: 'FR4', title: 'Miramax｜電影《Frida》（2002）', url: 'https://www.miramax.com/movie/frida/' },
        { id: 'FR2', title: 'Frida Kahlo 官方品牌｜Medicine 2026 時尚系列', url: 'https://www.fridakahlo.it/en/scheda-news.php?id=477' },
        { id: 'FR6', title: 'Dior 官方｜Cruise 2024 向 Frida Kahlo 致敬', url: 'https://www.dior.com/zh_hk/fashion/womens-fashion/ready-to-wear-shows/cruise-2024-show' }
      ]
    },
    fact_check_note: 'Frida 出現在墨西哥 500 披索「紙鈔」；2026 Medicine 合作是 Frida Kahlo 品牌授權合作，不是藝術家本人設計。'
  },
  '13': {
    id: '13',
    islandId: 'island-04',
    name_zh: '巴勃羅・畢卡索',
    name_en: 'Pablo Picasso',
    life: '1881–1973',
    image: 'assets/portraits/13-picasso.jpg',
    intro: '他能把畫布拆解重組，也把身邊的動物變成生活夥伴。',
    stories: [
      {
        tag: '藝術家送藝術家',
        title: '和平鴿圖像的起點，與馬諦斯的一份禮物有關',
        text: '馬諦斯把一隻白色扇尾鴿送給畢卡索；畢卡索為牠畫像，詩人 Louis Aragon 進一步將牠聯想到和平象徵。畢卡索後來為 1949 年巴黎世界和平擁護者大會設計白鴿圖像，這個符號逐漸成為國際和平象徵。',
        level: 'A',
        sources: [{ id: 'PI1', title: 'The New Yorker｜Matisse 將白鴿送給 Picasso', url: 'https://www.newyorker.com/magazine/1951/12/29/henri-matisse-profile-king-of-the-wild-beasts-ii' }]
      },
      {
        tag: '寵物奇遇',
        title: '他收養過一隻受傷的貓頭鷹',
        text: '1946 年，畢卡索在安提布博物館工作時，有人帶來一隻腳受傷的貓頭鷹。他與伴侶 Françoise Gilot 幫牠包紮、照顧，後來把牠帶回家，並取名 Ubu。Gilot 回憶牠氣味很重，而且只吃老鼠。',
        level: 'A',
        sources: [{ id: 'PI2', title: 'Sotheby’s｜Picasso 與受傷的寵物貓頭鷹 Ubu', url: 'https://www.sothebys.com/en/articles/picasso-francoise-gilot-mano-a-mano' }]
      },
      {
        tag: '畫家走進電影',
        title: '攝影機拍下他在玻璃後面作畫',
        text: '法國紀錄片《Le Mystère Picasso》（《畢卡索的秘密》／《The Mystery of Picasso》，1956）讓攝影機拍下畢卡索在透明畫面上作畫的過程，觀眾得以看見線條如何一層層生成。這不是演員扮演，而是直接記錄藝術家的創作。',
        level: 'A',
        sources: [{ id: 'PI3', title: 'Gaumont｜紀錄片《The Mystery of Picasso》（1956）', url: 'https://www.gaumont.com/en/movie/the-mystery-of-picasso' }]
      }
    ],
    cross_media: {
      title: '電影｜《The Mystery of Picasso》（1956）',
      description: '這部紀錄片的價值，是把繪畫的「完成品」改成可以觀看的「創作過程」。對視覺藝術課來說，可拿來討論草稿、修改、覆蓋與即興。',
      sources: [{ id: 'PI3', title: 'Gaumont｜紀錄片《The Mystery of Picasso》（1956）', url: 'https://www.gaumont.com/en/movie/the-mystery-of-picasso' }]
    },
    fact_check_note: '《格爾尼卡》德軍軍官問答常見版本是：軍官問「這是你畫的嗎？」畢卡索答「不，是你們做的。」此故事流傳甚廣，但場景與對話仍無法獨立核實，適合做「歷史軼聞辨識」示例，不可當確定史實。'
  },
  '14': {
    id: '14',
    islandId: 'island-05',
    name_zh: '葛飾北齋',
    name_en: 'Katsushika Hokusai',
    life: '1760–1849',
    image: 'assets/portraits/14-hokusai.jpg',
    intro: '他一生換過許多藝名，直到高齡仍不停畫畫。',
    stories: [
      {
        tag: '藝名很多',
        title: '他一生使用過三十多個名字',
        text: '江戶時代畫家常隨師承、創作階段更換名號，北齋尤其多變，研究資料指出他使用過三十多個不同名字。晚年曾用「畫狂老人卍」自稱，表達自己對繪畫近乎著迷的態度。',
        level: 'A',
        sources: [{ id: 'HK2', title: 'Ota Memorial Museum｜北齋多個藝名與創作生涯', url: 'https://otakinen-museum.note.jp/n/n1e04d33b89d8?hl=en' }]
      },
      {
        tag: '畫畫教材',
        title: '《北齋漫畫》不是今天的連環漫畫',
        text: '1814 年開始出版的《北齋漫畫》是一套大量收錄人物姿勢、動物、生活百態與自然形象的繪畫集，常被當成觀察與臨摹素材。它不是現代連續格漫畫，卻是日本「漫畫」文化史上重要的早期圖像出版物。',
        level: 'A',
        sources: [{ id: 'HK2', title: 'Ota Memorial Museum｜北齋多個藝名與創作生涯', url: 'https://otakinen-museum.note.jp/n/n1e04d33b89d8?hl=en' }]
      },
      {
        tag: '名畫變成音樂',
        title: '《神奈川沖浪裏》出現在德布西《海》的樂譜封面',
        text: '1905 年德布西管弦樂作品《海》（La Mer）初版樂譜封面，使用北齋《神奈川沖浪裏》的局部圖像。大都會藝術博物館指出，德布西會親自挑選樂譜封面，這是日本版畫與法國音樂跨文化交流的明確例子。',
        level: 'A',
        sources: [{ id: 'HK1', title: '大都會藝術博物館｜北齋《神奈川沖浪裏》與德布西《海》', url: 'https://www.metmuseum.org/ko/perspectives/debussy-la-mer' }]
      }
    ],
    cross_media: {
      title: '電影與設計｜傳記電影《Hokusai》（2021）及浪潮圖像的全球流通',
      description: '日本電影《Hokusai》（2021）以北齋人生與創作為題；《神奈川沖浪裏》也大量出現在現代商品、平面設計與數位圖像中。使用「浪潮 emoji」時應說它與這種浪潮圖像有視覺聯想，不要未經證實就說 emoji 官方直接以北齋畫作為原型。',
      sources: [
        { id: 'HK3', title: 'Japan Film Festival｜電影《Hokusai》（2021）', url: 'https://jffau.jpf.go.jp/film/hokusai/' },
        { id: 'HK1', title: '大都會藝術博物館｜北齋《神奈川沖浪裏》與德布西《海》', url: 'https://www.metmuseum.org/ko/perspectives/debussy-la-mer' }
      ]
    },
    fact_check_note: '《北齋漫畫》是圖像集，不是現代意義的連續格漫畫。'
  },
  '15': {
    id: '15',
    islandId: 'island-05',
    name_zh: '歌川廣重',
    name_en: 'Utagawa Hiroshige',
    life: '1797–1858',
    image: 'assets/portraits/15-hiroshige.jpg',
    intro: '他把旅途中的天氣、街景和季節變化，變成一部圖像旅行日記。',
    stories: [
      {
        tag: '童年接班',
        title: '十三歲時繼承父親的江戶消防職務',
        text: '亞洲藝術博物館資料指出，廣重的父親是江戶消防隊的職務主管；廣重十三歲時父母相繼去世，於是繼承父親的職位。這份工作與他後來的繪畫生涯並存，呈現江戶時代藝術家不一定只靠作畫維生。',
        level: 'A',
        sources: [{ id: 'HI2', title: 'Asian Art Museum｜廣重生平與消防職務', url: 'https://education.asianart.org/resources/artist-profile-utagawa-ando-hiroshige/' }]
      },
      {
        tag: '梵谷的收藏',
        title: '梵谷收藏約五十幅廣重風景版畫',
        text: '梵谷博物館指出，梵谷收藏約五十幅廣重風景版畫，並把《大橋安宅驟雨》《龜戶梅屋敷》兩幅作品改畫成油畫。梵谷工作室留下的顏料痕跡與圖釘孔，也顯示版畫曾被拿來參考。',
        level: 'A',
        sources: [{ id: 'HI1', title: 'Van Gogh Museum｜廣重與梵谷的直接影響', url: 'https://www.vangoghmuseum.nl/en/japanese-prints/person/33202/Utagawa%20Hiroshige' }]
      },
      {
        tag: '旅行圖像',
        title: '《東海道五十三次》像一套古代公路旅行紀錄',
        text: '廣重以連接江戶與京都的東海道為題，描繪沿途五十三個驛站與旅人生活。除了地景，他也呈現下雨、下雪、日落、旅店與行人，讓觀眾看到當時交通與日常文化。',
        level: 'A',
        sources: [
          { id: 'HI1', title: 'Van Gogh Museum｜廣重與梵谷的直接影響', url: 'https://www.vangoghmuseum.nl/en/japanese-prints/person/33202/Utagawa%20Hiroshige' },
          { id: 'HI2', title: 'Asian Art Museum｜廣重生平與消防職務', url: 'https://education.asianart.org/resources/artist-profile-utagawa-ando-hiroshige/' }
        ]
      }
    ],
    cross_media: {
      title: '跨界連結｜廣重的版畫直接啟發梵谷',
      description: '目前未找到可靠資料證明廣重本人作品被某部主流電影或流行 MV 直接引用；最扎實的跨文化案例，是梵谷收藏並臨摹廣重版畫，從日本浮世繪影響歐洲後印象派。',
      sources: [{ id: 'HI1', title: 'Van Gogh Museum｜廣重與梵谷的直接影響', url: 'https://www.vangoghmuseum.nl/en/japanese-prints/person/33202/Utagawa%20Hiroshige' }]
    },
    fact_check_note: '梵谷臨摹的兩件作品應寫成「依廣重版畫改畫」，不是廣重與梵谷共同創作。'
  },
  '16': {
    id: '16',
    islandId: 'island-05',
    name_zh: '劉其偉',
    name_en: 'Liu Chi-wei',
    life: '1912–2002',
    image: 'assets/portraits/16-liu.jpg',
    intro: '他先是工程師，後來成為畫家、探險者與藝術人類學研究者。',
    stories: [
      {
        tag: '跨行人生',
        title: '他不是美術科班出身，而是電機工程背景',
        text: '高雄市立美術館資料指出，劉其偉畢業於日本東京鐵道局教習所專門部電機科，曾從事工程工作。1949 年經朋友鼓勵去看香洪畫展後，才開始積極自學繪畫；隔年作品就入選省展。',
        level: 'A',
        sources: [{ id: 'LI1', title: '高雄市立美術館典藏網｜劉其偉作者資料', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=MWMFM7ME' }]
      },
      {
        tag: '戰地與藝術',
        title: '赴越南工作，也踏查占婆與吳哥藝術',
        text: '1965 年越戰期間，劉其偉赴越南擔任美軍機場軍事工程設計。工作之餘，他踏查占婆藝術與吳哥窟等古文明，相關經驗成為《中南半島一頁史詩》系列及他後續研究原始藝術、人類學的重要起點。',
        level: 'A',
        sources: [{ id: 'LI1', title: '高雄市立美術館典藏網｜劉其偉作者資料', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=MWMFM7ME' }]
      },
      {
        tag: '不只是畫家',
        title: '他到部落、原始林區與古文明遺址考察',
        text: '1970 至 1990 年代，劉其偉經常走訪臺灣山區部落，也到世界各地原始林區與古文明遺址考察。他的藝術世界因此不只來自畫室，也來自田野觀察、生態關懷與文化研究。',
        level: 'A',
        sources: [
          { id: 'LI1', title: '高雄市立美術館典藏網｜劉其偉作者資料', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=MWMFM7ME' },
          { id: 'LI2', title: '臺北市立美術館｜劉其偉作品與資料', url: 'https://www.tfam.museum/Collection/CollectionDetail.aspx?CID=699&ddlLang=zh-tw' }
        ]
      }
    ],
    cross_media: {
      title: '跨界連結｜工程、探險與藝術人類學',
      description: '本次查核未找到劉其偉作品被大型國際電影、流行 MV 或奢侈品牌直接改編的可靠案例。與其硬湊流行連結，更值得把他的工程專業、越南田野、原始藝術研究作為「藝術與科學／人類學跨域」的特色。',
      sources: [
        { id: 'LI1', title: '高雄市立美術館典藏網｜劉其偉作者資料', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=MWMFM7ME' },
        { id: 'LI2', title: '臺北市立美術館｜劉其偉作品與資料', url: 'https://www.tfam.museum/Collection/CollectionDetail.aspx?CID=699&ddlLang=zh-tw' }
      ]
    },
    fact_check_note: '1949 年開始積極自學繪畫，應避免簡化成「四十歲才第一次畫畫」；他此前已具備美術興趣與學習經驗。'
  },
  '17': {
    id: '17',
    islandId: 'island-05',
    name_zh: '黃土水',
    name_en: 'Huang Tu-shui',
    life: '1895–1930',
    image: 'assets/portraits/17-huang.jpg',
    intro: '《甘露水》從被保存、重現到成為國寶，像一段臺灣藝術史尋寶記。',
    stories: [
      {
        tag: '赴日求學',
        title: '他曾因錯過磨刀課而首學期只拿到 60 分',
        text: '黃土水家境清寒，後來獲推薦赴東京美術學校學習雕塑。研究報導記載，他入學時晚到十天，錯過助教講授磨刀技巧的課程；因缺乏基礎訓練，第一學期成績只有 60 分。後來他提早到校、延後離開，刻苦補足技術。',
        level: 'A',
        sources: [{ id: 'HU1', title: '中央社｜黃土水留日求學與磨刀故事', url: 'https://www.cna.com.tw/culture/article/20200620w003' }]
      },
      {
        tag: '國寶尋回',
        title: '《甘露水》曾長期離開公眾視線',
        text: '《甘露水》完成於 1921 年前後，後來由黃土水遺孀捐贈給臺灣教育會館。1958 年省議會遷移期間，作品由張鴻標醫師家族接手保存，長年未公開展示；2021 年重現並回到公共收藏體系，2023 年正式指定為國寶。',
        level: 'A',
        sources: [{ id: 'HU2', title: '文化部｜黃土水《甘露水》資料與國寶脈絡', url: 'https://tcmb.culture.tw/zh-tw/detail?id=20230218000001&indexCode=BOCH_CountryCulture_61' }]
      },
      {
        tag: '作品走進影展',
        title: '紀錄片《甘露水》登上 MoMA Doc Fortnight',
        text: '2025 年紀錄片《甘露水》（Daughter of Nectar）由林君昵、黃邦銓執導，回望雕塑與臺灣近代歷史；影片入圍 2025 金馬獎最佳紀錄片、原創電影音樂，並於 2026 年進入紐約現代藝術博物館 MoMA Doc Fortnight。',
        level: 'A',
        sources: [
          { id: 'HU3', title: '國家電影及視聽文化中心｜紀錄片《甘露水》（2025）', url: 'https://www.tfai.org.tw/zh/program/movieDetail/2c9680829be501b8019e39bd0d57055d' },
          { id: 'HU4', title: 'MoMA｜《甘露水》（Daughter of Nectar）Doc Fortnight 2026', url: 'https://www.moma.org/calendar/events/11235' }
        ]
      }
    ],
    cross_media: {
      title: '電影｜紀錄片《甘露水》（2025），入選 MoMA Doc Fortnight 2026',
      description: '這是 18 位藝術家中特別值得呈現的臺灣當代跨界案例：一件 1921 年雕塑，成為 2025 年紀錄片主角，並進入國際影展脈絡。MoMA 的節目介紹亦提及作品在 2021 年離開長期庫存後重新公開。',
      sources: [
        { id: 'HU3', title: '國家電影及視聽文化中心｜紀錄片《甘露水》（2025）', url: 'https://www.tfai.org.tw/zh/program/movieDetail/2c9680829be501b8019e39bd0d57055d' },
        { id: 'HU4', title: 'MoMA｜《甘露水》（Daughter of Nectar）Doc Fortnight 2026', url: 'https://www.moma.org/calendar/events/11235' }
      ]
    },
    fact_check_note: '《甘露水》創作年代常見 1919／1921 不同說法：可寫「約 1919 年構思、1921 年入選帝展／以 1921 年作品著稱」，避免把創作與參展年份混成同一天。'
  },
  '18': {
    id: '18',
    islandId: 'island-05',
    name_zh: '陳進',
    name_en: 'Chen Chin',
    life: '1907–1998',
    image: 'assets/portraits/18-chen.jpg',
    intro: '她以女性畫家的身分赴日深造，後來也走進展覽評審制度。',
    stories: [
      {
        tag: '留日學畫',
        title: '她在 1925 年赴東京女子美術學校深造',
        text: '陳進出生於新竹香山，1925 年赴日本東京女子美術學校東洋畫部就讀，接受日本畫／膠彩畫訓練。她是臺灣早期赴日接受正規美術教育的女性畫家代表，打開當時女性專業藝術教育的空間。',
        level: 'A',
        sources: [
          { id: 'CH1', title: '高雄市立美術館典藏網｜陳進生平、台展三少年、審查委員', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=M6MAMHME' },
          { id: 'CH2', title: '國立臺灣歷史博物館｜臺灣女人資料庫：陳進', url: 'https://women.nmth.gov.tw/?p=2071' }
        ]
      },
      {
        tag: '台展三少年',
        title: '她是三位臺籍入選者中唯一女性',
        text: '1927 年第一屆臺灣美術展覽會，陳進以《姿》《罌粟》《朝》入選；同年入選東洋畫部的臺籍青年藝術家包括陳進、林玉山、郭雪湖，三人被稱為「台展三少年」。陳進是其中唯一女性。',
        level: 'A',
        sources: [{ id: 'CH1', title: '高雄市立美術館典藏網｜陳進生平、台展三少年、審查委員', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=M6MAMHME' }]
      },
      {
        tag: '成為評審',
        title: '她不只參賽，也受聘為台展審查委員',
        text: '1932 年陳進與廖繼春受聘為台展審查員，成為早期臺籍審查委員之一。她從被評選的青年創作者，逐漸進入展覽制度與專業評審的位置，這是臺灣藝術制度史中值得注意的變化。',
        level: 'A',
        sources: [{ id: 'CH1', title: '高雄市立美術館典藏網｜陳進生平、台展三少年、審查委員', url: 'https://collections.culture.tw/kmfa_collectionsweb/Author?AID=M6MAMHME' }]
      }
    ],
    cross_media: {
      title: '影像與教育｜臺灣美術館典藏影像、人物紀錄與性別史教材',
      description: '本次未找到陳進作品被國際商業電影、流行 MV 或大型時尚品牌直接改編的可靠案例。較適合的跨界延伸，是以她的女性藝術家生涯連結臺灣女性史、教育史與美術典藏影像。',
      sources: [
        { id: 'CH2', title: '國立臺灣歷史博物館｜臺灣女人資料庫：陳進', url: 'https://women.nmth.gov.tw/?p=2071' },
        { id: 'CH3', title: '國立臺灣美術館典藏詮釋｜陳進《蘭花》', url: 'https://collections.culture.tw/Object?RNO=MDkwMDAxMzI&SYSUID=12' }
      ]
    },
    fact_check_note: '「台展三少年」是當時稱號，雖含「少年」二字，陳進仍是其中唯一女性。'
  }
};
