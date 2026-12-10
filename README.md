# 漫姿图鉴 · Anime Posebook

面向绘画创作者的二次元参考图库，收录 142 个姿势和 46 个表情。可按素材库和类别筛选、中英文搜索、随机浏览，并在详情里切换视角、复制提示词或下载参考素材。收藏保存在当前浏览器。

## 本地运行

在项目目录启动静态服务器。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

浏览器打开 [漫姿图鉴](http://127.0.0.1:4173/)。使用「姿势素材库」切换来源，也可以从地址栏直达 [二次元角色](http://127.0.0.1:4173/#pose/character) 或 [Shisei 线稿](http://127.0.0.1:4173/#pose/shisei)。详情页链接可以分享给能访问同一站点的人。

表情页可按 [角色立绘](http://127.0.0.1:4173/#expression/illustration)、[表情线稿](http://127.0.0.1:4173/#expression/lineart) 和 [三维表情](http://127.0.0.1:4173/#expression/model) 浏览。线稿详情可下载 SVG。三维表情包含正面、斜侧和侧面预览，可下载 `assets/anime-face/anime-face.blend` 并在 Blender 5.0 中调整形态键。

## 添加条目

微微姿势对应 `src/shisei-poses.js` 中的同名条目，图片放在 `assets/poses/`。角色立绘表情维护在 `src/catalog.js`，图片放在 `assets/expressions/`。其他来源的条目维护在 `src/` 下对应的 `*-poses.js` 或 `*-expressions.js` 文件，图片放在 `assets/` 下对应的素材目录。

## 开源许可

本项目的原创源代码与配套文档采用 MIT 许可证。再分发副本或实质性部分时，请保留版权声明和许可证文本。 [MIT 许可证全文](LICENSE)

## 素材来源与授权

图片、线稿和模型适用下表所列的授权。

| 素材 | 作者 | 授权 | 本项目中的处理 |
| --- | --- | --- | --- |
| 微微 | 用户提供角色参考 | 授权未标注 | 参考 Shisei 线稿生成 71 张全身姿势图 |
| [Hana School Girl](https://iamst.itch.io/hana-school-girl) | IAMST | [CC0 1.0] | 使用免费图层组合表情，裁切面部和首页立绘 |
| [Character Imageset](https://opengameart.org/content/character-imageset) | HachiStudio | [CC0 1.0] | 裁切三个表情 |
| [Shisei 姿勢 v0.4.1](https://github.com/wquguru/shisei/blob/v0.4.1/docs/LICENSING.md) | wquguru | [CC0 1.0]（线稿图片） | 全身标准系列的 71 个姿势、300 张白底线稿，每个姿势最多五个视角 |
| [Vector art anime facial expressions](https://opengameart.org/content/vector-art-anime-facial-expressions) | [Julius](https://opengameart.org/users/julius) | [CC BY-SA 3.0] | 选取 10 张表情，去除原画部分着色并导出为黑白 SVG |
| [Open Peeps](https://www.openpeeps.com/) | Pablo Stanley | [CC0 1.0] | 裁切 10 张人物插画的面部区域，保留 SVG 路径 |
| [Generic Anime Face](https://opengameart.org/content/generic-anime-face) | Barely_Banquo | [CC0 1.0] | 重建缺失的虹膜材质，用原模型的形态键渲染 11 种表情的三个视角 |

Julius 的表情线稿改编沿用 CC BY-SA 3.0，在条目与 SVG 中保留作者、原作、许可和修改说明。

图鉴根据 Shisei 线稿重新编写条目名、分类和绘画观察。

Generic Anime Face 的原始下载链接、素材修改和各表情的形态键权重见 `assets/anime-face/credits.json`。

[CC0 1.0]: https://creativecommons.org/publicdomain/zero/1.0/deed.zh-hans
[CC BY-SA 3.0]: https://creativecommons.org/licenses/by-sa/3.0/deed.zh-hans
