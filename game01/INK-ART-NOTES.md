# 国画长卷素材与验证

本轮以宋画叙事长卷、工笔淡彩人物为方向。保留横向漫游、点击人物放大对话、筋斗云与打斗；不再采用写实 3D 人物。

## 素材

- `assets/bg/ink-handscroll-v1.png`：生成原图。
- `assets/bg/ink-handscroll-v1.webp`：网页运行底图，WebP quality 88。
- `assets/sprites/ink-figures-v1.png`：透明 4×4 人物图谱原图。
- `assets/sprites/ink-figures-v1.webp`：网页运行人物图谱，WebP quality 93，保留透明。

共使用两次内置图片生成；未调用付费第三方生成接口，工具未提供实际点数费用。

## 最终生成提示词

### 人物图谱

Use case: game sprite asset sheet. Create one TRANSPARENT PNG sprite sheet, a precise 4 columns by 4 rows regular grid, sixteen equal square cells, each figure entirely within its cell with generous transparent margin, feet aligned near bottom. No grid lines, no lettering, no background, no ground shadow. All sixteen are elegant traditional Chinese gongbi ink-and-light-mineral-pigment figures painted on silk, as if tiny narrative figures from Qingming Shanghe Tu / Ming dynasty Journey to the West illustrated handscroll. Fine expressive brush outlines, flat muted cinnabar robes, pale ochre and sage green, ink black hair, NO anime, NO 3D, NO photorealistic rendering, NO plastic glow. Full body readable side/three-quarter view. Row 1: four animation poses of SAME Sun Wukong, monkey face, ochre fur, short cinnabar tunic, narrow pale blue sash, holding a slender dark staff: standing facing right; walking right left leg forward; passing step right; walking right right leg forward. Same scale and exact outfit. Row 2 left to right: elderly white-bearded monkey; wise Bodhi Taoist sage in pale robe with whisk; elegant crowned Dragon King with whiskers; horned Bull Demon King in dark patterned robe. Row 3 left to right: Ming celestial official holding scroll; fierce armored heavenly guardian with sword; serene seated Buddha on lotus; Tang Sanzang in saffron kasaya holding pilgrim staff. Row 4 left to right: Zhu Bajie with rake; Sha Wujing with pilgrim staff; beautiful pale White Bone lady holding basket; small playful young monkey holding peach. No duplicate figures except deliberate four Wukong animation poses. Genuine refined Chinese figure painting, expressive faces and beautiful flowing fabric, not modern game illustration.

### 山水长卷

Use case: game landscape background art. Primary request: an exceptionally beautiful authentic Chinese Song dynasty narrative handscroll landscape, extremely wide panoramic horizontal composition, about 3:1 ratio. Medium: delicate gongbi ink outline and restrained mineral pigment washes on warm ivory aged silk, akin Qingming Shanghe Tu architectural and figure detail combined with classical literati shanshui mountains, NOT photorealism, NOT 3D, NOT anime, no western oil paint, no dramatic cinematic lighting. Scene: a continuous mythic Journey to the West landscape stretching from quiet pine-clad mountain ridges and a slender waterfall on left through a winding misty river with bamboo rafts, arched stone bridge, riverside village of tiled roofs and tiny merchants and travelers, to refined Chinese temple pavilions on right. Distant mountains softly recede in pale sage-grey ink. Tiny traditionally painted monkeys play among peach trees. Figures very tiny relative to landscape, no large character portrait. Warm paper negative space across upper quarter and gentle empty path across bottom quarter to overlay live game figures. Refined muted moss green, blue-grey, burnt ochre, very sparse vermilion accents. Many fine brush details in roofs, pines, mountains and rippling water, graceful pale mist connects scenery. No text, no modern objects, no UI, no decorative border. A museum quality painted handscroll, a flat scan of real ink and mineral pigments, not a digital fantasy poster.

## 当前边界

- 十四境共享一张全景国画，通过连续取景、镜像续接与分境点景展开；不是十四幅独立绘制的大画。
- 悟空使用四阶段服饰、每阶段四帧步态；尚非完整逐帧攻击或面部表情动画。
- 国画图谱暂缺红孩儿与蟠桃仙女，已移除两名旧版装饰配角，不以其他人物冒充。
- 本轮只修改本地文件，未提交、推送或发布。

## 验证

30 项 Node 测试通过；覆盖笔势几何、人物图谱、山水边界、移动与法术输入、存档、焦点隔离、点击区域及天气过渡。浏览器检查入口、继续游戏、剧情展开/收卷、攻击按钮与手机宽度，未发现控制台错误。未完成所有剧情结局的手动通关测试。

## 成长与命运演出补充

### 首页入口修复

封面主体原先没有点击事件，只能点中开始按钮。现已支持点击画面或标题直接进入：有已开始存档则续玩，无存档则新开局；显式开始按钮仍重开。按钮冒泡和快速连点不会重复进入，尚未通关的探索存档也显示继续按钮。新增3项回归测试，全套42项通过；浏览器实测标题点击、继续按钮、入画及收卷返回。仅本地修改，未发布。

- 新增 `assets/sprites/wukong-growth-v1.png` 与保留透明的 quality 93 WebP：四行分别为天然猴毛、粗布学徒衣、青灰行装、赭金披挂，每行四帧，所有人物空手。金箍棒独立绘制。
- 永久成长只依据已完成剧情：渡海后布衣，拜师完成后青衫，龙宫完成后持棒，龙宫与蟠桃两境完成后披挂。随意走到后期位置、结局赠送法术都不会提前发棒。重看早期剧情恢复当时外观。
- 初期以轻微退缩、颤动表现恐惧；龙宫等章节出现朱砂牵线与疑问；蟠桃、丹炉、故友背叛中可挥击陶器和木箱，蓄势后碎裂、碎片落地渐隐；灵山保留自主选择的收束。
- 本次另使用两次内置图片生成（初稿与去除早期头箍的编辑），未调用第三方付费生成，实际点数费用未提供。
- 浏览器实测破石无衣无棒、拜师布衣到青衫、龙宫成功后首次持棒，以及丹炉挥击使器物消失并产生棍风；未发现控制台错误。39项自动测试通过；未手动通关全部结局。未提交、推送或发布。

### 成长图谱生成提示词

Use case: illustration-story. Asset type: transparent 4 columns by 4 rows game sprite sheet showing Sun Wukong growing through four clothing stages. Reference image only for authentic Chinese gongbi fine ink outline and muted mineral pigment style; replace its content entirely with sixteen Wukong figures. Each equal square cell contains one complete full-body figure facing right, aligned feet and generous transparent margin. Every row has the SAME four poses in order: relaxed standing, walking left foot forward, passing step, walking right foot forward. SAME monkey face, ochre fur, tail and proportions throughout. ROW 1: newly born stone monkey, completely covered with natural dense monkey fur, NO clothes, NO shoes, NO hat, anatomically non-explicit like a natural macaque; NO weapons. ROW 2: humble apprentice monkey wearing ONLY plain undyed grey-beige coarse cloth tunic and simple cloth belt, bare feet, NO crown, NO armor, NO weapon. ROW 3: trained monkey wearing modest blue-grey cross-collar robe, muted cinnabar sash, cloth shoes, slightly finer flowing fabric, NO crown, NO armor, NO weapon. ROW 4: later Great Sage in refined restrained ochre-gold Chinese lamellar armor with muted cinnabar robe and small gold circlet, cloth boots, NO weapon. Crucial: ALL sixteen figures have EMPTY HANDS, no rod, no staff, no stick on back, no pole, no sword, no accessories crossing behind body. No duplicate NPCs. All figures match reference's traditional hand-painted Ming Journey-to-the-West illustration aesthetic, NOT anime, NOT 3D, NOT photoreal. Fine expressive faces, painted silk character art. Actual transparent background, no backdrop, no shadow, no lines dividing cells, no labels, no text.

### 去除早期头箍编辑提示词

Precise object edit. Keep the entire transparent 4x4 Wukong sprite sheet exactly the same: all sixteen poses, four clothing rows, traditional Chinese ink painting style, cell positions, figure scale and empty hands unchanged. ONLY REMOVE the thin gold forehead circlet/headband from EVERY figure in the top THREE rows (twelve figures). Their heads must show ONLY natural monkey fur with NO jewelry, NO band, NO line across forehead. Leave the bottom fourth row golden armored figures and their circlets unchanged. Preserve actual background transparency. Do not add rods or weapons.
