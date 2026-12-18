/* Dữ liệu từ vựng – "Bé học tiếng Trung"
 *
 * Thêm chủ đề / từ mới chỉ cần sửa file này.
 *
 * Mỗi từ:
 *   id   mã duy nhất (không dấu)          zh  chữ Hán (giản thể)     py  pinyin có dấu thanh
 *   vi   nghĩa tiếng Việt hiện trên thẻ   vb  dạng ngắn dùng trong câu (mặc định = vi)
 *   en   tiếng Anh                         ep  số nhiều / dạng dùng trong câu (mặc định = en + "s")
 *   m    1 = danh từ không đếm được (rice, milk…)
 *   ea   mạo từ tiếng Anh thay cho a/an (vd "an ear of")
 *   img  mã hình Twemoji (xem images.js)
 *   t    loại từ: n danh từ · a tính từ · v động từ · d trạng từ · o từ khác (mặc định n)
 *   cl   lượng từ (xem CLS)               a   tính từ ghép cấp 1 (vd 白 → 白猫)
 *   h    tính từ cho câu "… 很 …"          v   động từ cho câu "… 在 …" (con vật, gia đình) hoặc "我 … …" (món ăn)
 *   p    cụm từ tự viết  [["token token", "nghĩa Việt", "English"], …]   (W = chính từ đang học)
 *   s    câu tự viết, cùng dạng với p
 */
window.GAME_DATA = {
  /* Từ phụ dùng để ghép: chữ: [pinyin, loại, nghĩa Việt, English, English -ing] */
  TOK: {
    "小": ["xiǎo", "a", "nhỏ", "small"],
    "大": ["dà", "a", "to", "big"],
    "白": ["bái", "a", "trắng", "white"],
    "黑": ["hēi", "a", "đen", "black"],
    "红": ["hóng", "a", "đỏ", "red"],
    "黄": ["huáng", "a", "vàng", "yellow"],
    "绿": ["lǜ", "a", "xanh lá", "green"],
    "可爱": ["kě'ài", "a", "đáng yêu", "cute"],
    "漂亮": ["piàoliang", "a", "đẹp", "pretty"],
    "聪明": ["cōngming", "a", "thông minh", "smart"],
    "高": ["gāo", "a", "cao", "tall"],
    "胖": ["pàng", "a", "mũm mĩm", "chubby"],
    "快": ["kuài", "a", "nhanh", "fast"],
    "慢": ["màn", "a", "chậm", "slow"],
    "长": ["cháng", "a", "dài", "long"],
    "忙": ["máng", "a", "chăm chỉ", "busy"],
    "好": ["hǎo", "a", "tốt", "kind"],
    "好吃": ["hǎochī", "a", "ngon", "yummy"],
    "好喝": ["hǎohē", "a", "ngon", "tasty"],
    "甜": ["tián", "a", "ngọt", "sweet"],
    "热": ["rè", "a", "nóng", "hot"],
    "凉": ["liáng", "a", "mát", "cool"],
    "很": ["hěn", "d", "rất", "very"],
    "在": ["zài", "d", "đang", ""],
    "我": ["wǒ", "o", "con", "I"],
    "我的": ["wǒ de", "o", "của con", "my"],
    "的": ["de", "o", "của", "'s"],
    "这": ["zhè", "o", "đây", "this"],
    "是": ["shì", "v", "là", "is"],
    "喜欢": ["xǐhuan", "v", "thích", "like"],
    "爱": ["ài", "v", "yêu", "love"],
    "用": ["yòng", "v", "dùng", "use", "using"],
    "吃": ["chī", "v", "ăn", "eat", "eating"],
    "喝": ["hē", "v", "uống", "drink", "drinking"],
    "睡觉": ["shuìjiào", "v", "ngủ", "sleep", "sleeping"],
    "跑": ["pǎo", "v", "chạy", "run", "running"],
    "飞": ["fēi", "v", "bay", "fly", "flying"],
    "跳": ["tiào", "v", "nhảy", "jump", "jumping"],
    "游泳": ["yóuyǒng", "v", "bơi", "swim", "swimming"],
    "爬": ["pá", "v", "bò", "crawl", "crawling"],
    "吃草": ["chī cǎo", "v", "ăn cỏ", "eat grass", "eating grass"],
    "玩": ["wán", "v", "chơi", "play", "playing"],
    "唱歌": ["chànggē", "v", "hát", "sing", "singing"],
    "画画": ["huàhuà", "v", "vẽ tranh", "draw", "drawing"],
    "看书": ["kàn shū", "v", "đọc sách", "read", "reading"],
    "工作": ["gōngzuò", "v", "làm việc", "work", "working"],
    "做饭": ["zuòfàn", "v", "nấu cơm", "cook", "cooking"],
    "喝茶": ["hē chá", "v", "uống trà", "drink tea", "drinking tea"],
    "哭": ["kū", "v", "khóc", "cry", "crying"]
  },

  /* Lượng từ: chữ: [một + lượng từ, pinyin, nghĩa Việt (null = "một " + vi), English (null = a/an), dùng dạng số nhiều ep?] */
  CLS: {
    "只": ["一只", "yì zhī", null, null],
    "条": ["一条", "yì tiáo", null, null],
    "头": ["一头", "yì tóu", null, null],
    "匹": ["一匹", "yì pǐ", null, null],
    "个": ["一个", "yí gè", null, null],
    "根": ["一根", "yì gēn", null, null],
    "颗": ["一颗", "yì kē", null, null],
    "把": ["一把", "yì bǎ", null, null],
    "碗": ["一碗", "yì wǎn", "một bát", "a bowl of", true],
    "杯": ["一杯", "yì bēi", "một cốc", "a cup of", false],
    "块": ["一块", "yí kuài", "một miếng", "a piece of", false],
    "串": ["一串", "yí chuàn", "một chùm", "a bunch of", true],
    "双": ["一双", "yì shuāng", "một đôi", "a pair of", true]
  },

  TOPICS: [
    {
      id: "animals", zh: "动物", py: "dòngwù", vi: "Con vật", en: "Animals",
      kind: "animal", bg: "#FFF1DE", line: "#F5D9B5", ink: "#B04E0B", icon: "paw",
      stages: [
        [
          { id: "mao", zh: "猫", py: "māo", vi: "con mèo", vb: "mèo", en: "cat", img: "1f431", cl: "只", a: "白", h: "可爱", v: "睡觉" },
          { id: "gou", zh: "狗", py: "gǒu", vi: "con chó", vb: "chó", en: "dog", img: "1f436", cl: "只", a: "黑", h: "聪明", v: "跑" },
          { id: "yu", zh: "鱼", py: "yú", vi: "con cá", vb: "cá", en: "fish", ep: "fish", img: "1f41f", cl: "条", a: "红", h: "漂亮", v: "游泳" },
          { id: "niao", zh: "鸟", py: "niǎo", vi: "con chim", vb: "chim", en: "bird", img: "1f426", cl: "只", a: "小", h: "可爱", v: "飞" },
          { id: "tuzi", zh: "兔子", py: "tùzi", vi: "con thỏ", vb: "thỏ", en: "rabbit", img: "1f430", cl: "只", a: "白", h: "可爱", v: "跳" },
          { id: "zhu", zh: "猪", py: "zhū", vi: "con lợn", vb: "lợn", en: "pig", img: "1f437", cl: "头", a: "小", h: "胖", v: "睡觉" },
          { id: "yazi", zh: "鸭子", py: "yāzi", vi: "con vịt", vb: "vịt", en: "duck", img: "1f986", cl: "只", a: "黄", h: "可爱", v: "游泳" },
          { id: "xiongmao", zh: "熊猫", py: "xióngmāo", vi: "con gấu trúc", vb: "gấu trúc", en: "panda", img: "1f43c", cl: "只", a: "大", h: "可爱", v: "吃" },
          { id: "niu", zh: "牛", py: "niú", vi: "con bò", vb: "bò", en: "cow", img: "1f42e", cl: "头", a: "黑", h: "大", v: "吃草" },
          { id: "ma", zh: "马", py: "mǎ", vi: "con ngựa", vb: "ngựa", en: "horse", img: "1f434", cl: "匹", a: "白", h: "快", v: "跑" }
        ],
        [
          { id: "ji", zh: "鸡", py: "jī", vi: "con gà", vb: "gà", en: "chicken", img: "1f414", cl: "只", a: "小", h: "可爱", v: "吃" },
          { id: "yang", zh: "羊", py: "yáng", vi: "con cừu", vb: "cừu", en: "sheep", ep: "sheep", img: "1f411", cl: "只", a: "白", h: "可爱", v: "吃草" },
          { id: "laohu", zh: "老虎", py: "lǎohǔ", vi: "con hổ", vb: "hổ", en: "tiger", img: "1f42f", cl: "只", a: "大", h: "快", v: "跑" },
          { id: "shizi", zh: "狮子", py: "shīzi", vi: "con sư tử", vb: "sư tử", en: "lion", img: "1f981", cl: "只", a: "小", h: "大", v: "睡觉" },
          { id: "daxiang", zh: "大象", py: "dàxiàng", vi: "con voi", vb: "voi", en: "elephant", img: "1f418", cl: "头", h: "大", v: "喝" },
          { id: "houzi", zh: "猴子", py: "hóuzi", vi: "con khỉ", vb: "khỉ", en: "monkey", img: "1f435", cl: "只", a: "小", h: "聪明", v: "玩" },
          { id: "xiong", zh: "熊", py: "xióng", vi: "con gấu", vb: "gấu", en: "bear", img: "1f43b", cl: "只", a: "黑", h: "大", v: "睡觉" },
          { id: "laoshu", zh: "老鼠", py: "lǎoshǔ", vi: "con chuột", vb: "chuột", en: "mouse", ep: "mice", img: "1f42d", cl: "只", a: "小", h: "快", v: "吃" },
          { id: "qingwa", zh: "青蛙", py: "qīngwā", vi: "con ếch", vb: "ếch", en: "frog", img: "1f438", cl: "只", a: "绿", h: "可爱", v: "跳" },
          { id: "wugui", zh: "乌龟", py: "wūguī", vi: "con rùa", vb: "rùa", en: "turtle", img: "1f422", cl: "只", a: "小", h: "慢", v: "爬" }
        ],
        [
          { id: "she", zh: "蛇", py: "shé", vi: "con rắn", vb: "rắn", en: "snake", img: "1f40d", cl: "条", a: "绿", h: "长", v: "爬" },
          { id: "changjinglu", zh: "长颈鹿", py: "chángjǐnglù", vi: "con hươu cao cổ", vb: "hươu cao cổ", en: "giraffe", img: "1f992", cl: "只", a: "小", h: "高", v: "吃" },
          { id: "banma", zh: "斑马", py: "bānmǎ", vi: "con ngựa vằn", vb: "ngựa vằn", en: "zebra", img: "1f993", cl: "匹", a: "小", h: "漂亮", v: "跑" },
          { id: "qie", zh: "企鹅", py: "qǐ'é", vi: "chim cánh cụt", vb: "chim cánh cụt", en: "penguin", img: "1f427", cl: "只", a: "小", h: "可爱", v: "游泳" },
          { id: "hudie", zh: "蝴蝶", py: "húdié", vi: "con bướm", vb: "bướm", en: "butterfly", ep: "butterflies", img: "1f98b", cl: "只", a: "黄", h: "漂亮", v: "飞" },
          { id: "mifeng", zh: "蜜蜂", py: "mìfēng", vi: "con ong", vb: "ong", en: "bee", img: "1f41d", cl: "只", a: "小", h: "忙", v: "飞" },
          { id: "huli", zh: "狐狸", py: "húli", vi: "con cáo", vb: "cáo", en: "fox", ep: "foxes", img: "1f98a", cl: "只", a: "红", h: "聪明", v: "跑" },
          { id: "haitun", zh: "海豚", py: "hǎitún", vi: "con cá heo", vb: "cá heo", en: "dolphin", img: "1f42c", cl: "只", a: "小", h: "聪明", v: "游泳" },
          { id: "jingyu", zh: "鲸鱼", py: "jīngyú", vi: "con cá voi", vb: "cá voi", en: "whale", img: "1f433", cl: "头", a: "小", h: "大", v: "游泳" },
          { id: "konglong", zh: "恐龙", py: "kǒnglóng", vi: "con khủng long", vb: "khủng long", en: "dinosaur", img: "1f995", cl: "只", a: "绿", h: "大", v: "跑" }
        ]
      ]
    },
    {
      id: "family", zh: "家人", py: "jiārén", vi: "Gia đình", en: "Family",
      kind: "family", bg: "#FFE8EC", line: "#F7C9D2", ink: "#B3264A", icon: "house",
      stages: [
        [
          { id: "baba", zh: "爸爸", py: "bàba", vi: "bố", en: "dad", img: "1f468", h: "高", v: "工作" },
          { id: "mama", zh: "妈妈", py: "māma", vi: "mẹ", en: "mom", img: "1f469", h: "漂亮", v: "做饭" },
          { id: "yeye", zh: "爷爷", py: "yéye", vi: "ông nội", en: "grandpa", img: "1f474", h: "好", v: "看书" },
          { id: "nainai", zh: "奶奶", py: "nǎinai", vi: "bà nội", en: "grandma", img: "1f475", h: "好", v: "喝茶" },
          { id: "gege", zh: "哥哥", py: "gēge", vi: "anh trai", en: "big brother", img: "1f9d1", h: "高", v: "玩" },
          { id: "jiejie", zh: "姐姐", py: "jiějie", vi: "chị gái", en: "big sister", img: "1f471-200d-2640-fe0f", h: "漂亮", v: "唱歌" },
          { id: "didi", zh: "弟弟", py: "dìdi", vi: "em trai", en: "little brother", img: "1f466", h: "可爱", v: "玩" },
          { id: "meimei", zh: "妹妹", py: "mèimei", vi: "em gái", en: "little sister", img: "1f467", h: "可爱", v: "画画" }
        ],
        [
          { id: "baobao", zh: "宝宝", py: "bǎobao", vi: "em bé", en: "baby", img: "1f476",
            p: [["小 W", "em bé nhỏ", "little baby"]],
            s: [["这 是 W", "Đây là em bé.", "This is a baby."], ["W 在 睡觉", "Em bé đang ngủ.", "The baby is sleeping."], ["W 很 可爱", "Em bé rất đáng yêu.", "The baby is very cute."]] },
          { id: "wo", zh: "我", py: "wǒ", vi: "con / tớ / mình", en: "I / me", img: "1f64b", t: "o",
            p: [["W 的", "của con", "my / mine"]],
            s: [["W 爱 妈妈", "Con yêu mẹ.", "I love Mom."], ["W 喜欢 猫", "Con thích mèo.", "I like cats."], ["W 吃 苹果", "Con ăn táo.", "I eat apples."]] },
          { id: "jia", zh: "家", py: "jiā", vi: "nhà", en: "home", img: "1f3e0",
            p: [["我的 W", "nhà của con", "my home"]],
            s: [["这 是 我的 W", "Đây là nhà của con.", "This is my home."], ["我 爱 我的 W", "Con yêu nhà của con.", "I love my home."]] },
          { id: "jiaren", zh: "家人", py: "jiārén", vi: "gia đình", en: "family", img: "1f46a",
            p: [["我的 W", "gia đình của con", "my family"]],
            s: [["我 爱 我的 W", "Con yêu gia đình của con.", "I love my family."], ["这 是 我的 W", "Đây là gia đình của con.", "This is my family."]] },
          { id: "waigong", zh: "外公", py: "wàigōng", vi: "ông ngoại", en: "grandpa", img: "1f468-200d-1f9b3", h: "好", v: "看书" },
          { id: "waipo", zh: "外婆", py: "wàipó", vi: "bà ngoại", en: "grandma", img: "1f469-200d-1f9b3", h: "好", v: "做饭" },
          { id: "shushu", zh: "叔叔", py: "shūshu", vi: "chú", en: "uncle", img: "1f9d4", h: "高", v: "工作" },
          { id: "ayi", zh: "阿姨", py: "āyí", vi: "cô / dì", en: "aunt", img: "1f469-200d-1f9b1", h: "漂亮", v: "唱歌" }
        ]
      ]
    },
    {
      id: "food", zh: "食物", py: "shíwù", vi: "Món ăn", en: "Food",
      kind: "food", bg: "#FFF6D6", line: "#F2E2A0", ink: "#7A5600", icon: "bowl",
      stages: [
        [
          { id: "mifan", zh: "米饭", py: "mǐfàn", vi: "cơm", en: "rice", m: 1, img: "1f35a", cl: "碗", a: "白", h: "好吃", v: "吃" },
          { id: "miantiao", zh: "面条", py: "miàntiáo", vi: "mì", en: "noodles", ep: "noodles", img: "1f35c", cl: "碗", h: "好吃", v: "吃" },
          { id: "pingguo", zh: "苹果", py: "píngguǒ", vi: "quả táo", vb: "táo", en: "apple", img: "1f34e", cl: "个", a: "红", h: "甜", v: "吃" },
          { id: "xiangjiao", zh: "香蕉", py: "xiāngjiāo", vi: "quả chuối", vb: "chuối", en: "banana", img: "1f34c", cl: "根", a: "黄", h: "甜", v: "吃" },
          { id: "niunai", zh: "牛奶", py: "niúnǎi", vi: "sữa", en: "milk", m: 1, img: "1f95b", cl: "杯", a: "热", h: "好喝", v: "喝" },
          { id: "shui", zh: "水", py: "shuǐ", vi: "nước", en: "water", m: 1, img: "1f4a7", cl: "杯", a: "凉", h: "凉", v: "喝" },
          { id: "jidan", zh: "鸡蛋", py: "jīdàn", vi: "quả trứng", vb: "trứng", en: "egg", img: "1f95a", cl: "个", a: "大", h: "好吃", v: "吃" },
          { id: "mianbao", zh: "面包", py: "miànbāo", vi: "bánh mì", en: "bread", m: 1, img: "1f35e", cl: "块", h: "好吃", v: "吃" },
          { id: "xigua", zh: "西瓜", py: "xīguā", vi: "quả dưa hấu", vb: "dưa hấu", en: "watermelon", img: "1f349", cl: "个", a: "大", h: "甜", v: "吃" },
          { id: "dangao", zh: "蛋糕", py: "dàngāo", vi: "bánh ngọt", en: "cake", img: "1f370", cl: "块", a: "小", h: "甜", v: "吃" }
        ],
        [
          { id: "putao", zh: "葡萄", py: "pútao", vi: "quả nho", vb: "nho", en: "grape", img: "1f347", cl: "串", a: "绿", h: "甜", v: "吃" },
          { id: "chengzi", zh: "橙子", py: "chéngzi", vi: "quả cam", vb: "cam", en: "orange", img: "1f34a", cl: "个", a: "大", h: "甜", v: "吃" },
          { id: "caomei", zh: "草莓", py: "cǎoméi", vi: "quả dâu tây", vb: "dâu tây", en: "strawberry", ep: "strawberries", img: "1f353", cl: "个", a: "红", h: "甜", v: "吃" },
          { id: "jiaozi", zh: "饺子", py: "jiǎozi", vi: "sủi cảo", en: "dumpling", img: "1f95f", cl: "碗", h: "好吃", v: "吃" },
          { id: "bingqilin", zh: "冰淇淋", py: "bīngqílín", vi: "cây kem", vb: "kem", en: "ice cream", m: 1, img: "1f366", cl: "个", a: "小", h: "甜", v: "吃" },
          { id: "tangguo", zh: "糖果", py: "tángguǒ", vi: "viên kẹo", vb: "kẹo", en: "candy", ep: "candies", img: "1f36c", cl: "颗", a: "红", h: "甜", v: "吃" },
          { id: "binggan", zh: "饼干", py: "bǐnggān", vi: "bánh quy", en: "cookie", img: "1f36a", cl: "块", a: "小", h: "好吃", v: "吃" },
          { id: "guozhi", zh: "果汁", py: "guǒzhī", vi: "nước ép", en: "juice", m: 1, img: "1f9c3", cl: "杯", a: "凉", h: "甜", v: "喝" },
          { id: "tang", zh: "汤", py: "tāng", vi: "canh", en: "soup", m: 1, img: "1f372", cl: "碗", a: "热", h: "好喝", v: "喝" },
          { id: "rou", zh: "肉", py: "ròu", vi: "thịt", en: "meat", m: 1, img: "1f356", cl: "块", h: "好吃", v: "吃" }
        ],
        [
          { id: "huluobo", zh: "胡萝卜", py: "húluóbo", vi: "củ cà rốt", vb: "cà rốt", en: "carrot", img: "1f955", cl: "根", a: "小", h: "好吃", v: "吃" },
          { id: "xihongshi", zh: "西红柿", py: "xīhóngshì", vi: "quả cà chua", vb: "cà chua", en: "tomato", ep: "tomatoes", img: "1f345", cl: "个", a: "红", h: "好吃", v: "吃" },
          { id: "yumi", zh: "玉米", py: "yùmǐ", vi: "bắp ngô", vb: "ngô", en: "corn", m: 1, ea: "an ear of", img: "1f33d", cl: "根", a: "黄", h: "甜", v: "吃" },
          { id: "tudou", zh: "土豆", py: "tǔdòu", vi: "củ khoai tây", vb: "khoai tây", en: "potato", ep: "potatoes", img: "1f954", cl: "个", a: "大", h: "好吃", v: "吃" },
          { id: "taozi", zh: "桃子", py: "táozi", vi: "quả đào", vb: "đào", en: "peach", ep: "peaches", img: "1f351", cl: "个", a: "大", h: "甜", v: "吃" },
          { id: "li", zh: "梨", py: "lí", vi: "quả lê", vb: "lê", en: "pear", img: "1f350", cl: "个", a: "大", h: "甜", v: "吃" },
          { id: "boluo", zh: "菠萝", py: "bōluó", vi: "quả dứa", vb: "dứa", en: "pineapple", img: "1f34d", cl: "个", a: "大", h: "甜", v: "吃" },
          { id: "cha", zh: "茶", py: "chá", vi: "trà", en: "tea", m: 1, img: "1f375", cl: "杯", a: "热", h: "好喝", v: "喝" },
          { id: "kuaizi", zh: "筷子", py: "kuàizi", vi: "đôi đũa", vb: "đũa", en: "chopsticks", ep: "chopsticks", img: "1f962", cl: "双", a: "长", h: "漂亮", v: "用" },
          { id: "shaozi", zh: "勺子", py: "sháozi", vi: "cái thìa", vb: "thìa", en: "spoon", img: "1f944", cl: "把", a: "小", h: "漂亮", v: "用" }
        ]
      ]
    }
  ],

  /* Chủ đề sẽ có ở bản sau (hiện mờ trên trang chủ) */
  SOON: [
    { zh: "学校", py: "xuéxiào", vi: "Bạn bè & thầy cô", icon: "people" },
    { zh: "东西", py: "dōngxi", vi: "Đồ vật", icon: "box" },
    { zh: "颜色", py: "yánsè", vi: "Màu sắc", icon: "drop" },
    { zh: "数字", py: "shùzì", vi: "Số đếm", icon: "hash" },
    { zh: "身体", py: "shēntǐ", vi: "Cơ thể", icon: "body" }
  ]
};
