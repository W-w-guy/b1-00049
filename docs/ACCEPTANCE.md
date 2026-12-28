# 验收说明（ACCEPTANCE）

订单编号：8328 · 题号 #00049 · SaaS 落地页 · Visual Coding 网站开发 · 困难

【验收证据（四元组）】

AC1 原文：一道完整的「SaaS 落地页·Visual Coding 网站开发·困难」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。
判定方式：一道完整的「SaaS 落地页·Visual Coding 网站开发·困难」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。 —— 路径一：对交付目录逐项断言 brief.md ≥800 字（R1→R3 三轮、功能点 F01~F11 逐个在文中）、data.json 结构完整、rubric.md 24 条 Q-01..Q-24、reference/ 文件非空、wireframes/ 三张 PNG ≥5KB；路径二：把包复制到全新临时目录再起服务，四部分在干净目录里逐项复读（磁盘清单与起服务后的复读是两条各自独立的依据）。压边界：brief.md 字数下限 800（本包实测见输出行）、rubric 行数恰为 24、data.json 计数恰为 3 档套餐+6 条 FAQ+8 条评价（餐饮类为 24 道菜）、单张 PNG 下限 5120 字节。反向对照：把 rubric.md 删掉必须报 V03 红、data.json 删一个字段必须报 V02 红——若删了还是全绿，说明断言没有咬住。反证：注入 I01（删 rubric.md）与 I02（删字段）必须变红。逐对象：brief/data/rubric/reference/wireframes 五类逐个打印字数、条数、字节数。
复核命令：python tools/verify.py    # 35 条断言，逐条 [ACn] 锚点
实际输出原文：
[PASS] [AC1] V01 brief.md 存在且 ≥800 字 且含 R1-R3 与全部功能点 | brief.md=1550 字 feats=11/11
[PASS] [AC1] V02 data.json 结构完整（saas） | plans=3 quotas=[4, 4, 4] faqs=6 reviews=8
[PASS] [AC1] V03 rubric.md 24 条（Q-01..Q-24） | rows=24 first=Q-01 last=Q-24
[PASS] [AC1] V04 参考成品文件存在且非空 | index.html=2314B styles.css=2081B app.js=8883B i18n.js=2176B
[PASS] [AC1] V05 3 张线框 PNG 存在且 ≥5KB | wf_hero.png=22552B wf_pricing.png=21521B wf_trial.png=15027B
[PASS] [AC1] V35 被校验的文本文件全部纯 LF（无 CRLF） | 含 CRLF 文件数=0 []

AC2 原文：参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。
判定方式：参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。 —— 路径一：把包复制到全新临时目录起 http 服务（python3 标准库），Playwright 真开浏览器读 DOM：http=200、外网请求 0（只有 127.0.0.1）、console 报错 0、375px 视口 scrollWidth ≤ 375、可交互 ≤2000ms，再把 brief.md 的功能点逐条真点一遍；路径二：期望值由 data.json 独立算出（如年付价 =(monthly_fen×12×discount_bp+5000)//10000），与页面 DOM 上的 data-price-fen 比对（data.json 与浏览器 DOM 是两条各自独立的依据）。压边界：scrollWidth 上限 375、可交互上限 2000ms、年付换算取整 49980 与月价 4900 两个端点、下架/售罄按钮 disabled 必须为 true。反向对照：非法邮箱必须被阻断（#receipt 仍 hidden）且合法提交必须出现回执号 TR-20260302-0001，否则「一律拒绝」也能让阻断断言全绿。反证：变异 M01（年付换算翻倍）必须报 V13 红、M03（删邮箱校验）必须报 V16 红。逐对象：3 档套餐各自的 data-price-fen 与 8 条评价姓名 逐个打印。
复核命令：python tools/verify.py    # 35 条断言，逐条 [ACn] 锚点
实际输出原文：
[PASS] [AC2] V06 全新目录 http=200 并渲染出 3 张套餐卡 | http=200 cards=3 fresh_dir=yes
[PASS] [AC2] V07 外网请求数 = 0 | requests=5 hosts=['127.0.0.1:64797'] external=0
[PASS] [AC2] V08 console 报错数 = 0 | console_errors=0
[PASS] [AC2] V09 375px 无横向滚动 | scrollWidth=375 <= 375
[PASS] [AC2] V10 首屏可交互 ≤ 2000 ms | interactive_ms=371
[PASS] [AC2] V11 F01 点 CTA 后 #pricing 进入视口 | pricing.top=-0 pricing.bottom=334 viewport_h=900
[PASS] [AC2] V12 F02 三张套餐卡 = data.json 的 3 档 | cards=[('starter', 0), ('team', 4900), ('business', 11900)]
[PASS] [AC2] V13 F03 年付价 = 整数分换算的结果 | annual=[0, 49980, 121380] expect=[0, 49980, 121380]
[PASS] [AC2] V14 F04 FAQ 一次只开一条 | open1=[True, False, False, False, False, False] open2=[False, True, False, False, False, False]
[PASS] [AC2] V15 F05 非法邮箱被阻断 | formErr='请填写正确的邮箱地址' receipt_hidden=True
[PASS] [AC2] V16 F06 合法提交出现回执号 TR-20260302-0001 | receipt='回执号：TR-20260302-0001（已收到您的试用申请，我们会在 1 个工作日内联系您）' hidden=False cleared=True
[PASS] [AC2] V17 F06 第二次提交序号 +1 到 -0002 | receipt='回执号：TR-20260302-0002（已收到您的试用申请，我们会在 1 个工作日内联系您）'
[PASS] [AC2] V18 F07 客户评价 8 条 | reviews=8
[PASS] [AC2] V19 F09 点语言按钮后 h1 变英文 | h1_zh='采购鹊：采购订单与供应商对账' -> h1_en='ProcureMagpie: purchase orders and suppl' lang=en
[PASS] [AC2] V20 F10 年付与语言写入 URL 刷新后不丢 | url_ok=True reload_annual_checked=True prices=[0, 49980, 121380]
[PASS] [AC2] V21 F11 焦点顺序 Tab 前 5 站 | tab=['skip', 'navPricing', 'navFaq', 'navTrial', 'langBtn']

AC3 原文：rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。
判定方式：rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。 —— 路径一：解析 rubric.md 表格 24 行 × 5 列（编号/类型/阈值/判定方法/是或否）；路径二：由包内独立的手写期望表（docs/EXPECTED_RUBRIC.json，不读 rubric.md 生成、内容为 24 行与视觉6/功能12/定量6 的字面量）与解析结果逐条比对——一条是 rubric.md 解析出来的，一条是手写常量，两条依据各自独立。压边界：行数恰为 24、类型分布恰为 视觉 6 / 功能 12 / 定量 6、是否列只允许「是」或「否」两种取值、阈值列每条必须含数字。反向对照：把某条的是否列写成「或许」必须报 V25 红；把阈值列的数字删掉必须报 V26 红——否则「恒判是」也能过。反证：注入 I01（删 rubric.md）必须报 V03/V22 红。逐对象：24 条 Q-01..Q-24 逐行打印类型与阈值。
复核命令：python tools/verify.py    # 35 条断言，逐条 [ACn] 锚点
实际输出原文：
[PASS] [AC3] V22 rubric 24 行 × 5 列可解析 | rows=24 cols=[5]
[PASS] [AC3] V23 类型分布 视觉6/功能12/定量6 | 分布={'视觉': 6, '功能': 12, '定量': 6}
[PASS] [AC3] V24 阈值列全部非空 | 阈值空=0 条 []
[PASS] [AC3] V25 是否列只有 是 或 否 | 异常=0 条 []
[PASS] [AC3] V26 阈值列每条含数字 | 无数字=0 条 []
[PASS] [AC3] V27 另一段正则独立重数与解析一致 | 正则 视觉=6 功能=12 定量=6 合计=24
[PASS] [AC3] V28 判定方法列全部非空 | 判定方法空=0 条 []

AC4 原文：附素材来源与授权说明（覆盖训练并允许改写）。
判定方式：附素材来源与授权说明（覆盖训练并允许改写）。 —— 路径一：SOURCES.md 逐条列 4 个素材（data.json + 3 张线框 PNG），每条含 训练 与 改写 两词，并对 4 个文件重算 sha256 与文档里记的逐位比对；路径二：正则扫 SOURCES.md/brief.md/README.md/BUILD.md 的外链，除 127.0.0.1 本机地址外必须为 0（SOURCES.md 的声明与磁盘文件的哈希是两条各自独立的依据）。压边界：素材恰为 4 个、授权两词必须都出现、sha256 恰为 64 位十六进制且逐位相等、外部链接上限 0。反向对照：改掉一位 sha 必须报 V31 红；加一条外链必须报 V32 红。反证：注入 I03（SOURCES.md 改一位 sha）必须报 V31 红。逐对象：4 个素材逐个打印文件名与哈希比对结果。
复核命令：python tools/verify.py    # 35 条断言，逐条 [ACn] 锚点
实际输出原文：
[PASS] [AC4] V29 SOURCES.md 列全 4 个素材 | 缺失=[]
[PASS] [AC4] V30 每条素材含 训练 与 改写 | 素材行数=4 均含训练+改写
[PASS] [AC4] V31 sha256 与盘上文件逐位一致 | 不一致=[]
[PASS] [AC4] V32 无外链/第三方素材 | 链接=2（其中本机 2 不计）外部=0 []

AC5 原文：属指定场景与题型，不与其他单重复。
判定方式：属指定场景与题型，不与其他单重复。 —— 路径一：metadata.json 断言 code=00049（五位前导零原样）、scene=SaaS 落地页、type=Visual Coding 网站开发、rubric_count=24；路径二：本单关键词集合与 neighbors.json 里其余同场景单的关键词集合求交集，必须为空（metadata.json 与 neighbors.json 是两条各自独立的依据）。压边界：code 必须是五位且前导零不能丢、keywords 至少 3 个、交集上限 0。反向对照：把 scene 改成别的词必须报 V33 红；把关键词写成与邻单相同必须报 V34 红。反证：变异 M06 改错一处必须变红。逐对象：场景 / 题型 / 题号 / 关键词交集 四项逐个打印。
复核命令：python tools/verify.py    # 35 条断言，逐条 [ACn] 锚点
实际输出原文：
[PASS] [AC5] V33 metadata 场景/题型/题号/24条 | code=00049 scene=SaaS 落地页 type=Visual Coding 网站开发 rubric_count=24
[PASS] [AC5] V34 与相邻单选题选题词交集=0 | keywords=3 个 交集={}

