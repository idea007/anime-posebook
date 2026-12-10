import { animeFaceExpressions } from './anime-face-expressions.js';
import { faceLineArtExpressions } from './face-line-art-expressions.js';
import { shiseiPoses } from './shisei-poses.js';

export const librariesBySection = {
  pose: {
    all: '全部来源',
    character: '二次元角色',
    shisei: 'Shisei 线稿',
  },
  expression: {
    all: '全部来源',
    illustration: '角色立绘',
    lineart: '表情线稿',
    model: '三维表情',
  },
};

export const cc0License = {
  label: 'CC0 1.0',
  url: 'https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hans',
};

export const sources = {
  weiwei: {
    name: '微微',
    author: 'AI 生成 · 角色参考由用户提供',
    imageLabel: 'AI 生成',
    license: { label: '授权未标注' },
  },
  hana: {
    name: 'Hana School Girl',
    author: 'IAMST · itch.io',
    url: 'https://iamst.itch.io/hana-school-girl',
  },
  hachi: {
    name: 'Character Imageset',
    author: 'HachiStudio · OpenGameArt',
    url: 'https://opengameart.org/content/character-imageset',
  },
  shisei: {
    name: 'Shisei 姿勢 · 全身标准',
    author: 'wquguru · AI 生成，经人工筛选',
    url: 'https://github.com/wquguru/shisei/blob/v0.4.1/docs/LICENSING.md',
  },
  juliusExpressions: {
    name: 'Vector art anime facial expressions',
    author: 'Julius',
    authorUrl: 'https://opengameart.org/users/julius',
    url: 'https://opengameart.org/content/vector-art-anime-facial-expressions',
    license: {
      label: 'CC BY-SA 3.0',
      url: 'https://creativecommons.org/licenses/by-sa/3.0/deed.zh-hans',
      requiresCredit: true,
    },
  },
  openPeeps: {
    name: 'Open Peeps',
    author: 'Pablo Stanley',
    url: 'https://www.openpeeps.com/',
  },
  animeFace: {
    name: 'Generic Anime Face',
    author: 'Barely_Banquo',
    url: 'https://opengameart.org/content/generic-anime-face',
    modelPath: './assets/anime-face/anime-face.blend',
  },
};

export const categories = {
  standing: '站姿',
  sitting: '坐姿',
  kneeling: '蹲跪',
  lying: '卧姿',
  action: '动态',
  gesture: '手势',
  positive: '愉快',
  negative: '负面情绪',
  surprise: '惊讶',
  calm: '平静',
};

const expressions = [
  {
    id: 'soft-smile',
    title: '自然微笑',
    category: 'positive',
    source: 'hana',
    tone: 'lavender',
    tags: ['嘴角上扬', '柔和', '开心'],
    note: '让嘴角略微抬起，同时保留放松的眼睑和眉线。细小的变化就能让笑意显得自然。',
    en: 'Anime facial close-up, gentle closed-mouth smile, softly upturned lips, relaxed eyelids and eyebrows',
  },
  {
    id: 'hachi-smirk',
    title: '得意轻笑',
    category: 'positive',
    source: 'hachi',
    tone: 'peach',
    tags: ['半睁眼', '斜侧', '俏皮'],
    note: '半垂的眼睑配合偏向一侧的嘴角。三分之二侧脸上，远处的眼睛更窄。',
    en: 'Anime facial close-up in three-quarter view, sly half-lidded gaze, small asymmetric smirk, relaxed cheeks',
  },
  {
    id: 'surprise',
    title: '瞪眼惊讶',
    category: 'surprise',
    source: 'hana',
    tone: 'mint',
    tags: ['睁大眼睛', '张嘴', '震惊'],
    note: '拉开眼睑，上抬眉毛。圆眼和小张口的形状形成对比，可以用来加强漫画里的突然反应。',
    en: 'Anime facial close-up, startled expression, wide circular eyes, raised eyebrows, mouth open in shock',
  },
  {
    id: 'laughter',
    title: '开怀大笑',
    category: 'positive',
    source: 'hana',
    tone: 'pink',
    tags: ['弯眼', '张嘴', '开心'],
    note: '上推脸颊，让眼睛弯成月牙。张开的嘴比日常微笑占更多面积，嘴角向两侧展开。',
    en: 'Anime facial close-up, joyful open-mouth laughter, crescent-shaped closed eyes, lifted cheeks and raised brows',
  },
  {
    id: 'anger',
    title: '咬牙生气',
    category: 'negative',
    source: 'hana',
    tone: 'peach',
    tags: ['皱眉', '怒视', '咬紧'],
    note: '让眉头向内压低，用较直的上眼睑和紧绷的嘴形表现压着火气的状态。',
    en: 'Anime facial close-up, angry furrowed V-shaped brows, narrowed eyes, clenched zigzag mouth',
  },
  {
    id: 'side-glance',
    title: '侧目轻哼',
    category: 'calm',
    source: 'hachi',
    tone: 'sky',
    tags: ['侧视', '抿嘴', '斜侧'],
    note: '眼珠转向一侧，嘴唇收成小圆形。面部其他部分保持平稳，情绪主要来自视线。',
    en: 'Anime facial close-up in three-quarter view, half-lidded sideways glance, small pursed lips, restrained reaction',
  },
  {
    id: 'teary',
    title: '委屈落泪',
    category: 'negative',
    source: 'hana',
    tone: 'sky',
    tags: ['眼泪', '伤心', '闭眼'],
    note: '眉毛内侧抬起，闭紧眼睛。颤动的嘴形和顺着脸颊落下的泪线都能表达委屈。',
    en: 'Anime facial close-up, tears streaming down cheeks, closed eyes, inner eyebrows raised, trembling mouth',
  },
  {
    id: 'worry',
    title: '担心',
    category: 'negative',
    source: 'hana',
    tone: 'pink',
    tags: ['忧虑', '紧张', '眉头'],
    note: '眉眼之间留出轻微的高低差。嘴角向下收，让担心的情绪保持克制。',
    en: 'Anime facial close-up, worried expression with tense inner brows, open attentive eyes, small downturned lips',
  },
  {
    id: 'disgust',
    title: '皱眉嫌弃',
    category: 'negative',
    source: 'hana',
    tone: 'mint',
    tags: ['闭眼', '皱眉', '厌烦'],
    note: '压低眉毛并让眼睛闭拢。把嘴拉成略不对称的形状，显出下半张脸的紧绷。',
    en: 'Anime facial close-up, disgusted grimace, eyes squeezed shut, tense brows, uneven open mouth',
  },
  {
    id: 'sleepy',
    title: '困倦打哈欠',
    category: 'calm',
    source: 'hana',
    tone: 'lavender',
    tags: ['困意', '闭眼', '圆嘴'],
    note: '眼睛松松合起，眉毛少用力。用收得很小的圆口表现一个轻微的哈欠。',
    en: 'Anime facial close-up, sleepy expression, gently closed eyes and a small circular yawning mouth',
  },
  {
    id: 'eyes-closed-pout',
    title: '闭眼嘟嘴',
    category: 'calm',
    source: 'hachi',
    tone: 'peach',
    tags: ['闭眼', '噘嘴', '侧脸'],
    note: '眼睛合起时，眼睑线随脸的转向弯曲。噘起的嘴唇和轻微鼓起的脸颊形成重点。',
    en: 'Anime facial close-up in three-quarter view, gently closed eyes, pursed lips and softly rounded cheeks',
  },
  {
    id: 'puzzled',
    title: '闭目疑惑',
    category: 'calm',
    source: 'hana',
    tone: 'mint',
    tags: ['疑问', '闭眼', '思索'],
    note: '轻轻合眼，让眉毛上抬，再画出收拢的短嘴线。表情的幅度可以很小。',
    en: 'Anime facial close-up, quietly puzzled expression, eyes closed in thought, raised brows and a tiny puckered mouth',
  },
  {
    id: 'content',
    title: '满足浅笑',
    category: 'positive',
    source: 'hana',
    tone: 'peach',
    tags: ['放松', '闭眼', '满意'],
    note: '闭合眼睑、略抬嘴角。眉眼之间保持舒展，就能画出安静满足的神情。',
    en: 'Anime facial close-up, content closed-eye smile, relaxed eyebrows and lightly upturned lips',
  },
  {
    id: 'neutral',
    title: '平静注视',
    category: 'calm',
    source: 'hana',
    tone: 'sky',
    tags: ['正脸', '中性', '放松'],
    note: '视线直视前方，上下眼睑保持自然开合。嘴唇闭合，唇线接近水平。',
    en: 'Front-facing anime facial close-up, neutral steady gaze, naturally open eyes, relaxed brows and closed lips',
  },
  {
    id: 'flustered',
    title: '手足无措',
    category: 'surprise',
    source: 'hana',
    tone: 'pink',
    tags: ['慌张', '汗滴', '螺旋眼'],
    note: '螺旋眼和一侧的大汗滴是漫画中常见的慌张符号。用微张的嘴延续这种不知所措。',
    en: 'Anime facial close-up, flustered panic, spiral eyes, exaggerated sweat drop by the temple, slightly open mouth',
  },
];

const poseImageQueries = {
  'weiwei-low-side-brace-seat': '?v=3',
  'weiwei-ground-seat-one-knee': '?v=2',
  'weiwei-hands-in-lap-side-seat': '?v=2',
  'weiwei-balanced-seat-legs-up': '?v=2',
  'weiwei-twisted-seat-long-legs': '?v=2',
};

export const catalog = [
  ...shiseiPoses.map(({ id: referenceId, title, category, tags, note, en }) => {
    const id = referenceId.replace(/^shisei-/, 'weiwei-');
    const imagePath = `./assets/poses/${id}`;
    const query = poseImageQueries[id] ?? '';
    return {
      id,
      title: `微微 · ${title}`,
      type: 'pose',
      library: 'character',
      category,
      source: 'weiwei',
      tone: 'lavender',
      tags: ['全身', ...tags],
      note,
      en: `Full-body anime illustration of Weiwei, with a silver-white bob, blue eyes, a loose white T-shirt, periwinkle-blue shorts, and bare feet. ${en}`,
      modification: '姿势参考来自 Shisei 同名线稿。',
      thumbnail: `${imagePath}-thumb.webp${query}`,
      images: [{ label: '主视角', path: `${imagePath}-main.webp${query}` }],
    };
  }),
  ...shiseiPoses.map((entry) => ({
    ...entry,
    type: 'pose',
    library: 'shisei',
    source: 'shisei',
    tone: 'line',
  })),
  ...expressions.map((entry) => ({
    ...entry,
    type: 'expression',
    library: 'illustration',
    thumbnail: `./assets/expressions/${entry.id}.webp`,
    images: [{ label: '表情特写', path: `./assets/expressions/${entry.id}.webp` }],
  })),
  ...faceLineArtExpressions.map((entry) => ({
    ...entry,
    type: 'expression',
    library: 'lineart',
    tone: 'line',
  })),
  ...animeFaceExpressions.map((entry) => ({
    ...entry,
    type: 'expression',
    library: 'model',
    source: 'animeFace',
    tone: 'clay',
    modification: '已重建缺失的虹膜材质，可在 Blender 中调节形态键。',
  })),
];
