# 验收 rubric（24 条）

| 编号 | 类型 | 阈值 | 判定方法 | 是或否 |
|---|---|---|---|---|
| Q-01 | 视觉 | 正文对比度 ≥ 4.5:1 | 取页面 3 处正文文本，按 WCAG 相对亮度公式算对比度，最低值 ≥ 4.5 | 是 |
| Q-02 | 视觉 | 375px 视口无横向滚动 | 375px 视口下读 document.documentElement.scrollWidth ≤ 375 | 是 |
| Q-03 | 视觉 | 套餐卡 3 张 | 读 #planGrid .plan-card 数量 = 3 | 是 |
| Q-04 | 视觉 | h1 字号 ≥ 24px | 读 #h1 的计算字号 ≥ 24 | 是 |
| Q-05 | 视觉 | 按钮高度 ≥ 32px | 读 #ctaHero 与 #tSubmit 的 boundingBox 高度，各 ≥ 32 | 是 |
| Q-06 | 视觉 | 焦点可见：Tab 到链接 outline ≥ 2px | Tab 到 #navPricing 时 getComputedStyle outlineWidth 解析后 ≥ 2 | 是 |
| Q-07 | 功能 | F01 点 CTA 后 #pricing 进入视口 | 点 #ctaHero，读 #pricing 的 getBoundingClientRect().top 在 0 到视口高之间 | 是 |
| Q-08 | 功能 | F02 三张套餐卡 = data.json 的 3 档 | 读 .plan-card 的 data-plan 与 data.json plans[].code 逐项相同 | 是 |
| Q-09 | 功能 | F03 年付价 = 整数分换算的结果 | 点 input[value=annual]，3 张卡的 data-price-fen = (monthly×12×bp+5000)//10000 | 是 |
| Q-10 | 功能 | F04 FAQ 一次只开一条 | 点第 1 条 .faq-q 后仅 1 条展开；点第 2 条后第 1 条收起、第 2 条展开 | 是 |
| Q-11 | 功能 | F05 非法邮箱被阻断 | 填姓名与公司 + 邮箱 bad，点提交： #formErr 非空且 #receipt 仍 hidden | 是 |
| Q-12 | 功能 | F06 合法提交出现回执号 TR-20260302-0001 | 填齐三项合法值后提交，读 #receipt 文本含 TR-20260302-0001 | 是 |
| Q-13 | 功能 | F06 第二次提交序号 +1 到 -0002 | 再提交一次，读 #receipt 文本含 TR-20260302-0002 | 是 |
| Q-14 | 功能 | F07 客户评价 8 条 | 读 #reviewList .review 数量 = 8，姓名与 data.json 一致 | 是 |
| Q-15 | 功能 | F09 点语言按钮后 h1 变英文 | 点 #langBtn，读 #h1 文本 = i18n 英文词条且 html lang = en | 是 |
| Q-16 | 功能 | F10 年付与语言写入 URL，刷新后不丢 | 选年付 + 英文后读 location.search 含 billing=annual 与 lang=en，reload 后仍年付 | 是 |
| Q-17 | 功能 | F11 焦点顺序 Tab 前 5 站 | 连按 5 次 Tab，读 activeElement.id = skip,navPricing,navFaq,navTrial,langBtn | 是 |
| Q-18 | 功能 | F05 反向：姓名空也被阻断 | 姓名留空点提交： #formErr 非空且 #receipt 仍 hidden | 是 |
| Q-19 | 定量 | 年付价 = (月付×12×折扣bp+5000)//10000，3 档都算得出 | 对 3 档比较 annualFen 与手算值逐分相等，且 monthly×12 − annual ≥ 0 | 是 |
| Q-20 | 定量 | 回执号序号从 0001 起每次 +1 | 两次提交后读到的序号差 = 1 | 是 |
| Q-21 | 定量 | 首屏可交互 ≤ 2000 ms | 从 goto 到 #planGrid .plan-card 出现，计时 ≤ 2000ms | 是 |
| Q-22 | 定量 | console 报错数 = 0 | 监听 console error 与 pageerror，计数 = 0 | 是 |
| Q-23 | 定量 | 套餐 3 档、FAQ 6 条、评价 8 条与 data.json 计数一致 | 读 DOM 计数与 data.json 的长度逐一比对 | 是 |
| Q-24 | 定量 | 375px 视口 scrollWidth ≤ 375 | 375px 视口下读 scrollWidth，必须 ≤ 375 | 是 |
