const views = [
  ['front', '正面'],
  ['three-quarter', '斜侧'],
  ['profile', '侧面'],
];

export const animeFaceExpressions = [
  {
    id: 'anime-face-neutral',
    title: '平静注视',
    category: 'calm',
    tags: ['自然眉', '合唇', '正视'],
    note: '先定位自然展开的上下眼睑。眉峰与嘴角都保持放松，可以作为其他表情的起点。',
    en: 'Neutral face with relaxed eyebrows, closed lips, and the eyes looking straight ahead.',
  },
  {
    id: 'anime-face-gentle-smile',
    title: '抿唇微笑',
    category: 'positive',
    tags: ['闭唇', '嘴角上扬', '轻松'],
    note: '嘴角向两侧上扬，唇线仍贴合。观察微笑时脸颊边缘和下巴线条的轻微变化。',
    en: 'Gentle closed-mouth smile with subtly raised corners and relaxed bright eyes.',
  },
  {
    id: 'anime-face-open-grin',
    title: '露齿笑',
    category: 'positive',
    tags: ['张嘴', '上扬眉', '露齿'],
    note: '先画嘴角的高度，再沿口腔开口分出上排牙齿与下唇。略抬的眉毛让表情更明快。',
    en: 'Open cheerful grin showing the teeth, with bright eyes and raised eyebrows.',
  },
  {
    id: 'anime-face-laughing',
    title: '闭眼大笑',
    category: 'positive',
    tags: ['闭眼', '张嘴', '笑弧'],
    note: '上眼睑落成闭合的弧线，嘴角向外上方拉开。用两处曲线的幅度表现笑意。',
    en: 'Laughing with eyes shut, elevated mouth corners, and an open toothy smile.',
  },
  {
    id: 'anime-face-surprised',
    title: '睁眼圆口惊讶',
    category: 'surprise',
    tags: ['挑眉', '圆口', '睁眼'],
    note: '把眉毛整体抬高，增大眉眼之间的距离。缩拢嘴角，画出张开的小圆口。',
    en: 'Surprised expression with lifted eyebrows, wide eyes, and a small open O-shaped mouth.',
  },
  {
    id: 'anime-face-worried',
    title: '眉心上抬·担忧',
    category: 'negative',
    tags: ['眉头', '担忧', '嘴角下压'],
    note: '抬起靠近鼻梁的两端眉头，让外侧眉尾顺势下斜。唇线轻微向下弯。',
    en: 'Worried expression with raised inner brows, sloping brow tails, and a slight frown.',
  },
  {
    id: 'anime-face-angry',
    title: '压眉皱眉',
    category: 'negative',
    tags: ['压眉', '眉心收紧', '皱眉'],
    note: '让眉头向鼻梁聚拢并下压。上眼睑收紧，嘴角略向下带出不满。',
    en: 'Angry expression with brows pressed low and pinched inward over narrowed eyes and a downturned mouth.',
  },
  {
    id: 'anime-face-skeptical',
    title: '单侧挑眉',
    category: 'negative',
    tags: ['眉毛不对称', '疑惑', '合唇'],
    note: '先画两侧眉头的高度差，再让合拢的嘴保持轻微偏紧。眼部可用同一水平线定位。',
    en: 'Skeptical expression with asymmetrical brows, one eyebrow raised, and lightly pressed lips.',
  },
  {
    id: 'anime-face-puffed-cheeks',
    title: '鼓起双颊',
    category: 'negative',
    tags: ['鼓腮', '噘嘴', '脸颊'],
    note: '脸颊向外扩张，嘴角收向中线。用侧视观察脸颊前凸怎样改变唇和下巴的相对位置。',
    en: 'Puffed-cheek pout with swollen cheeks, pursed lips, and raised brows.',
  },
  {
    id: 'anime-face-tongue-out',
    title: '吐舌俏皮',
    category: 'positive',
    tags: ['吐舌', '张嘴', '俏皮'],
    note: '先给张开的口腔留出轮廓，再画舌尖越过下唇。侧视适合观察舌尖向外的距离。',
    en: 'Playful tongue-out expression with the mouth open and the tongue extended beyond the lower lip.',
  },
  {
    id: 'anime-face-eyes-closed',
    title: '合眼放松',
    category: 'calm',
    tags: ['闭眼', '放松', '抿唇'],
    note: '沿眼睑闭合线画出睫毛的方向。眉峰和嘴唇维持自然弧度，得到安静的神态。',
    en: 'Calm closed-eye expression with gently curved lashes and relaxed lips.',
  },
].map((expression) => {
  const folder = `./assets/anime-face/${expression.id}`;
  return {
    ...expression,
    thumbnail: `${folder}/thumbnail.webp`,
    images: views.map(([file, label]) => ({ label, path: `${folder}/${file}.webp` })),
  };
});
