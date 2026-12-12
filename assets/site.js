
// ─── i18n dictionary (en / zh-CN / zh-TW / fr) ─────────────────
const T = {
  "hh.focus": {"en":"Early stage · AI & tech","zh-CN":"早期 · AI 与科技","zh-TW":"早期 · AI 與科技","fr":"Amorçage · IA et technologies"},
  "hs.focus": {"en":"Multi-stage · AI & deep tech","zh-CN":"多阶段 · AI 与硬科技","zh-TW":"多階段 · AI 與硬科技","fr":"Tous stades · IA et deep tech"},
  "name.cn": {"en": "陈思蕲", "zh-CN": "陈思蕲", "zh-TW": "陳思蘄", "fr": "陈思蕲"},
  "day": {"en": "Day", "zh-CN": "白天", "zh-TW": "白天", "fr": "Jour"},
  "night": {"en": "Night", "zh-CN": "夜晚", "zh-TW": "夜晚", "fr": "Nuit"},
  "hero.portfolio": {"en": "Selected investments", "zh-CN": "看投资项目", "zh-TW": "看投資項目", "fr": "Investissements"},
  "hero.desk": {"en": "Things I’ve built", "zh-CN": "看我的作品", "zh-TW": "看我的作品", "fr": "Mes outils"},
  "hero.intro": {"en": "At Hillhouse, I invest early in consumer AI, from apps and devices to the infrastructure behind them.", "zh-CN": "我在高瓴做早期投资，主要看<span>消费级 AI 软硬件</span>和 <span>AI 基础设施</span>。", "zh-TW": "我在高瓴做早期投資，主要看<span>消費級 AI 軟硬體</span>和 <span>AI 基礎設施</span>。", "fr": "Chez Hillhouse, j’investis très tôt dans l’IA grand public, des applications aux appareils et aux infrastructures qui les font tourner."},
  "hero.after": {"en": "I build tools for my own desk. One remembers the names I keep having to correct in interview transcripts.", "zh-CN": "我写了几个自己用的小工具。比如，<span>整理访谈时</span>，同一个人名只要改一遍，下次它就记住了。", "zh-TW": "我寫了幾個自己用的小工具。比如，<span>整理訪談時</span>，同一個人名只要改一遍，下次它就記住了。", "fr": "Je crée des outils pour mon travail. L’un d’eux retient les noms que je corrige sans cesse dans mes transcriptions."},
  "note.label": {"en": "About me", "zh-CN": "关于我", "zh-TW": "關於我", "fr": "À propos"},
  "nav.about": {"en": "About", "zh-CN": "关于我", "zh-TW": "關於我", "fr": "À propos"},
  "contact.personal": {"en": "Personal email", "zh-CN": "个人邮箱", "zh-TW": "個人信箱", "fr": "E-mail personnel"},
  "contact.work": {"en": "Work email", "zh-CN": "工作邮箱", "zh-TW": "工作信箱", "fr": "E-mail professionnel"},
  "bio.background": {"en": "I’m <strong>Aldrich Chen</strong> (陈思蕲). I split my time between Beijing and Shenzhen. Before joining <a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">Hillhouse</a>, I was at <a href=\"https://www.hsgcap.com/\" target=\"_blank\" rel=\"noopener\">HongShan</a>. I studied quantitative finance, electrical engineering and physics at <a href=\"https://www.cuhk.edu.cn/en\" target=\"_blank\" rel=\"noopener\">The Chinese University of Hong Kong, Shenzhen</a>, where a few friends and I started <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>.", "zh-CN": "我是<strong>陈思蕲</strong>（Aldrich），平时在北京和深圳两地跑。来<a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">高瓴</a>之前，我在<a href=\"https://www.hongshan.com/\" target=\"_blank\" rel=\"noopener\">红杉</a>做投资。大学在<a href=\"https://www.cuhk.edu.cn/\" target=\"_blank\" rel=\"noopener\">香港中文大学（深圳）</a>，学过量化金融、电子工程和物理，也和朋友一起创办了 <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>。", "zh-TW": "我是<strong>陳思蘄</strong>（Aldrich），平常往返北京和深圳。來<a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">高瓴</a>之前，我在<a href=\"https://www.hongshan.com/\" target=\"_blank\" rel=\"noopener\">紅杉</a>做投資。大學在<a href=\"https://www.cuhk.edu.cn/\" target=\"_blank\" rel=\"noopener\">香港中文大學（深圳）</a>，學過量化金融、電子工程和物理，也和朋友一起創辦了 <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>。", "fr": "Je m’appelle <strong>Aldrich Chen</strong> (陈思蕲). Je partage mon temps entre Pékin et Shenzhen. Avant de rejoindre <a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">Hillhouse</a>, j’étais chez <a href=\"https://www.hsgcap.com/\" target=\"_blank\" rel=\"noopener\">HongShan</a>. J’ai étudié la finance quantitative, le génie électrique et la physique à <a href=\"https://www.cuhk.edu.cn/en\" target=\"_blank\" rel=\"noopener\">l’Université chinoise de Hong Kong (Shenzhen)</a>, où j’ai cofondé <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a> avec des amis."},
  "bio.interests": {"en": "One question I like to ask founders is “Before you built this, how did you manage without it?” My own projects grew out of small frustrations at work. I wanted to <a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">spot new hardware</a>, <a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">clean up transcripts</a> and <a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">give my AI a memory</a> I could take with me.", "zh-CN": "我喜欢问创始人，“做这个产品之前，你自己是怎么解决这个问题的？”我写的几个工具，都始于很具体的需要。我想<a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">早点发现有意思的硬件</a>，想<a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">少改几遍逐字稿</a>，还想换个模型也能<a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">带走自己的 AI 记忆</a>。", "zh-TW": "我喜歡問創辦人一句話，「做這個產品之前，你自己是怎麼解決這個問題的？」我寫的幾個工具，都始於很具體的需要。我想<a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">早點發現有意思的硬體</a>，想<a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">少改幾遍逐字稿</a>，還想換個模型也能<a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">帶走自己的 AI 記憶</a>。", "fr": "J’aime savoir comment tout a commencé. Avant de créer ce produit, comment faisiez-vous ? Mes propres outils sont nés de besoins très concrets. Je voulais <a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">repérer de nouveaux appareils</a>, <a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">corriger mes transcriptions</a> et <a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">garder la mémoire de mon IA</a> en changeant de modèle."},
  "skip": {"en": "Skip to content", "zh-CN": "跳至正文", "zh-TW": "跳至正文", "fr": "Aller au contenu"},
  "read.on": {"en": "Read on", "zh-CN": "继续阅读", "zh-TW": "繼續閱讀", "fr": "Lire la suite"},
  "hero.tagline": {"en": "Investor by day. <em>Builder by night.</em>", "zh-CN": "白天做投资，晚上写代码。", "zh-TW": "白天做投資，晚上寫程式。", "fr": "J’investis le jour. <em>Je code la nuit.</em>"},
  "nav.portfolio": {"en": "Portfolio", "zh-CN": "部分投资", "zh-TW": "部分投資", "fr": "Portefeuille"},
  "nav.desk": {"en": "Projects", "zh-CN": "个人作品", "zh-TW": "個人作品", "fr": "Mes outils"},
  "nav.contact": {"en": "Say hello", "zh-CN": "打个招呼", "zh-TW": "打個招呼", "fr": "Me contacter"},
  "note.body": {"en": "the best decisions feel like noticing, not choosing.<br><span class=\"attr\">— from a notebook</span>", "zh-CN": "最好的决定，更像是注意到，而非选择。<br><span class=\"attr\">—— 笔记本上的一行</span>", "zh-TW": "最好的決定，更像是注意到，而非選擇。<br><span class=\"attr\">—— 筆記本上的一行</span>", "fr": "les meilleures décisions ressemblent à un constat, pas à un choix.<br><span class=\"attr\">— d'un carnet</span>"},
  "tag.cities": {"en": "Beijing · Shenzhen", "zh-CN": "北京 · 深圳", "zh-TW": "北京 · 深圳", "fr": "Pékin · Shenzhen"},
  "secC.title": {"en": "Selected investments", "zh-CN": "部分投资", "zh-TW": "部分投資", "fr": "Investissements"},
  "tier.led": {"en": "Led or invested", "zh-CN": "主导或参投", "zh-TW": "主導或參投", "fr": "Investissements dirigés ou réalisés"},
  "tier.exec": {"en": "Deal execution", "zh-CN": "参与执行", "zh-TW": "參與執行", "fr": "Participation à l’exécution"},
  "hh.meta": {"en": "Apr 2025 – Present", "zh-CN": "2025 年 4 月至今", "zh-TW": "2025 年 4 月至今", "fr": "Avril 2025 – présent"},
  "hs.meta": {"en": "2024 – 2025", "zh-CN": "2024 – 2025", "zh-TW": "2024 – 2025", "fr": "2024 – 2025"},
  "hs.fka": {"en": "Formerly Sequoia Capital China.", "zh-CN": "原红杉资本中国。", "zh-TW": "原紅杉資本中國。", "fr": "Anciennement Sequoia Capital China."},
  "portfolio.aside": {"en": "More on <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "zh-CN": "更多项目见 <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "zh-TW": "更多項目見 <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "fr": "La suite sur <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>"},
  "secD.title": {"en": "Things I’ve built", "zh-CN": "自己做的工具", "zh-TW": "自己做的工具", "fr": "Mes outils"},
  "desk.intro": {"en": "I made these for my own desk. Maybe one belongs on yours.", "zh-CN": "这几个工具原本都是写给自己用的。你也可以试试。", "zh-TW": "這幾個工具原本都是寫給自己用的。你也可以試試。", "fr": "J’ai créé ces trois outils pour mon travail. À vous de les essayer."},
  "ks.desc": {"en": "A morning paper for Chinese hardware on Kickstarter. It tracks upcoming launches, live campaigns and newly funded projects. Out at 8 a.m. Beijing time.", "zh-CN": "每天早上八点，把中国团队在 Kickstarter 上即将发布、正在众筹和刚筹完款的消费硬件，排成一份晨报。", "zh-TW": "每天早上八點，把中國團隊在 Kickstarter 上即將發布、正在募資和剛募完款的消費硬體，排成一份晨報。", "fr": "Tous les matins à 8 h, heure de Pékin, une revue des appareils conçus en Chine et présentés sur Kickstarter, avant, pendant et après la campagne."},
  "cs.desc": {"en": "Correct a name or a technical term once and keep it for the next transcript. The editor runs locally and works with your choice of model.", "zh-CN": "人名和术语改过一遍，就存进词库，下次整理访谈接着用。编辑器在本地运行，模型自己选。", "zh-TW": "人名和術語改過一遍，就存進詞庫，下次整理訪談接著用。編輯器在本機執行，模型自己選。", "fr": "Une fois corrigés, les noms et le vocabulaire technique restent dans votre lexique pour les prochains entretiens. L’éditeur fonctionne en local avec le modèle de votre choix."},
  "op.desc": {"en": "A memory you can take from one AI assistant to another. It connects people, conversations and commitments from iMessage, WeChat and your calendar on your Mac. Private alpha.", "zh-CN": "从 iMessage、微信和日历里，理出你跟谁聊过、说好要做什么。记录留在自己的 Mac 上，换个 AI 助手也能接着用。小范围内测中。", "zh-TW": "從 iMessage、微信和行事曆裡，整理出你跟誰聊過、約好要做什麼。紀錄留在自己的 Mac 上，換個 AI 助手也能接著用。小規模測試中。", "fr": "Une mémoire qui vous suit d’un assistant IA à l’autre. Sur votre Mac, elle relie contacts, échanges et engagements tirés d’iMessage, de WeChat et de votre calendrier. Alpha privée."},
  "wechat": {"en": "WeChat", "zh-CN": "微信", "zh-TW": "微信", "fr": "WeChat"},
  "colophon": {"en": "Aldrich FYI", "zh-CN": "Aldrich FYI", "zh-TW": "Aldrich FYI", "fr": "Aldrich FYI"},
  "portfolio.exit": {"en": "Exited", "zh-CN": "已退出", "zh-TW": "已退出", "fr": "Sortie"},
  "cd.zaohaowu.name": {"en": "Zaohaowu", "zh-CN": "造好物", "zh-TW": "造好物", "fr": "Zaohaowu"},
  "cd.zaowu.name": {"en": "ZaoWu Camera", "zh-CN": "造物相机", "zh-TW": "造物相機", "fr": "ZaoWu Camera"},
  "cd.same": {"en": "AI coding and testing tools from Million", "zh-CN": "Million 团队的 <wbr>AI 编程与测试工具", "zh-TW": "Million 團隊的 <wbr>AI 程式開發與測試工具", "fr": "Outils de programmation et de test par IA de Million"},
  "cd.intent": {"en": "Multilingual chat and real-time bilingual captions", "zh-CN": "跨语言聊天<wbr>与实时双语字幕", "zh-TW": "跨語言聊天<wbr>與即時雙語字幕", "fr": "Messagerie multilingue et sous-titres bilingues en direct"},
  "cd.pikaia": {"en": "AI interviews for user research and online retail", "zh-CN": "AI 用户访谈<wbr>与购物反馈分析", "zh-TW": "AI 使用者訪談<wbr>與購物回饋分析", "fr": "Entretiens par IA pour la recherche utilisateur et le commerce en ligne"},
  "cd.paperboy": {"en": "A desktop assistant that anticipates requests", "zh-CN": "主动提供帮助的桌面助手", "zh-TW": "主動提供協助的桌面助手", "fr": "Un assistant de bureau qui anticipe les demandes"},
  "cd.raizz": {"en": "A sleep wristband and companion app", "zh-CN": "助眠腕带与配套应用", "zh-TW": "助眠腕帶與配套應用程式", "fr": "Bracelet de sommeil et application dédiée"},
  "cd.ateve.name": {"en": "Ateve", "zh-CN": "Ateve", "zh-TW": "Ateve", "fr": "Ateve"},
  "cd.ateve.desc": {"en": "Search and decision APIs for AI agents", "zh-CN": "AI 智能体的<wbr>搜索与决策接口", "zh-TW": "AI 代理的<wbr>搜尋與決策介面", "fr": "API de recherche et de décision pour agents IA"},
  "cd.nori": {"en": "A shared calendar and AI assistant for families", "zh-CN": "家庭共享日历<wbr>与 AI 助手", "zh-TW": "家庭共享行事曆<wbr>與 AI 助理", "fr": "Calendrier partagé et assistant IA pour la famille"},
  "cd.youware": {"en": "AI tools for research, spreadsheets and presentations", "zh-CN": "AI 调研、表格分析<wbr>与演示文稿制作", "zh-TW": "AI 研究、試算表分析<wbr>與簡報製作", "fr": "Outils IA pour la recherche, les tableurs et les présentations"},
  "cd.picaa": {"en": "A desktop pet with interchangeable outfits", "zh-CN": "可更换外壳的桌面宠物", "zh-TW": "可更換外殼的桌上寵物", "fr": "Compagnon de bureau à coque interchangeable"},
  "cd.vastnaut": {"en": "Wearable exoskeletons for mobility", "zh-CN": "辅助行动的穿戴式外骨骼", "zh-TW": "輔助行動的穿戴式外骨骼", "fr": "Exosquelettes d’aide à la mobilité"},
  "cd.ailoha": {"en": "Conversations, emails and meetings organized by person", "zh-CN": "按联系人整理的<wbr>聊天、邮件与会面记录", "zh-TW": "依聯絡人整理的<wbr>對話、郵件與會面紀錄", "fr": "Conversations, e-mails et réunions regroupés par personne"},
  "cd.bubbleflow": {"en": "Spatial audio speakers", "zh-CN": "空间音频音箱", "zh-TW": "空間音訊喇叭", "fr": "Enceintes à son spatial"},
  "cd.dify": {"en": "A platform for building AI agents and workflows", "zh-CN": "AI 智能体<wbr>与工作流开发平台", "zh-TW": "AI 代理<wbr>與工作流程開發平台", "fr": "Plateforme de développement d’agents IA et de flux de travail"},
  "cd.garment": {"en": "An all-in-one washer and dryer", "zh-CN": "洗烘一体机", "zh-TW": "洗脫烘一體機", "fr": "Lave-linge séchant"},
  "cd.zaka": {"en": "An AI companion you create and grow with", "zh-CN": "由你创造、<wbr>与你一起成长的<wbr> AI 角色", "zh-TW": "由你創造、<wbr>與你一起成長的<wbr> AI 角色", "fr": "Un compagnon IA que vous créez et qui grandit avec vous"},
  "cd.caye.name": {"en": "CAYE", "zh-CN": "CAYE 咖爷科技", "zh-TW": "CAYE 咖爺科技", "fr": "CAYE"},
  "cd.caye": {"en": "Commercial coffee machines", "zh-CN": "商用咖啡机", "zh-TW": "商用咖啡機", "fr": "Machines à café professionnelles"},
  "cd.mazeai": {"en": "A travel planner that turns saved tips and bookings into itineraries", "zh-CN": "根据攻略和订单<wbr>安排行程的旅行助手", "zh-TW": "根據攻略和訂單<wbr>安排行程的旅行助理", "fr": "Assistant de voyage qui crée un itinéraire à partir de conseils et de réservations"},
  "cd.aibrary": {"en": "An AI reading assistant and a school for AI agents", "zh-CN": "AI 阅读助手与面向智能体的课程", "zh-TW": "AI 閱讀助理與為 AI 代理設計的課程", "fr": "Assistant de lecture par IA et école pour agents IA"},
  "cd.mathmagic.name": {"en": "Math Magic", "zh-CN": "Math Magic 数美万物", "zh-TW": "Math Magic 數美萬物", "fr": "Math Magic"},
  "cd.mathmagic": {"en": "Image-to-3D modeling and 3D printing with Hi3D", "zh-CN": "Hi3D 图像建模<wbr>与 3D 打印服务", "zh-TW": "Hi3D 影像建模<wbr>與 3D 列印服務", "fr": "Modélisation 3D à partir d’images et impression 3D avec Hi3D"},
  "cd.deeplink": {"en": "AI people search and influencer marketing", "zh-CN": "AI 人物搜索<wbr>与海外达人营销", "zh-TW": "AI 人物搜尋<wbr>與海外創作者行銷", "fr": "Recherche de personnes par IA et marketing d’influence"},
  "cd.ringconn": {"en": "A smart ring for tracking health", "zh-CN": "监测健康的智能戒指", "zh-TW": "追蹤健康的智慧戒指", "fr": "Bague connectée de suivi de santé"},
  "cd.luxshare.name": {"en": "Luxshare", "zh-CN": "Luxshare 立讯精密", "zh-TW": "Luxshare 立訊精密", "fr": "Luxshare"},
  "cd.luxshare": {"en": "Precision electronics manufacturing", "zh-CN": "精密电子制造", "zh-TW": "精密電子製造", "fr": "Fabrication électronique de précision"},
  "cd.analemma": {"en": "Lemma for literature reviews and FARS for automated experiments", "zh-CN": "Lemma 文献调研助手<wbr>与 FARS 自动科研系统", "zh-TW": "Lemma 文獻調研助理<wbr>與 FARS 自動研究系統", "fr": "Lemma pour la recherche bibliographique et FARS pour les expériences automatisées"},
  "cd.agilex": {"en": "Mobile robots, robotic arms and data collection tools", "zh-CN": "移动机器人、机械臂<wbr>与数据采集工具", "zh-TW": "移動機器人、機械手臂<wbr>與資料收集工具", "fr": "Robots mobiles, bras robotisés et outils de collecte de données"},
  "hero.reverse": {"en": "Builder by night. <em>Investor by day.</em>", "zh-CN": "晚上写代码，白天做投资。", "zh-TW": "晚上寫程式，白天做投資。", "fr": "Je code la nuit. <em>J’investis le jour.</em>"},
  "drawn": {"en": "When something catches my eye, I want to meet the person who made it.", "zh-CN": "遇到有意思的东西，我就想认识做它的人。", "zh-TW": "遇到有意思的東西，我就想認識做它的人。", "fr": "Quand une idée me plaît, j’ai envie de rencontrer la personne qui l’a eue."},
  "beijing": {"en": "Beijing", "zh-CN": "北京", "zh-TW": "北京", "fr": "Pékin"},
  "shenzhen": {"en": "Shenzhen", "zh-CN": "深圳", "zh-TW": "深圳", "fr": "Shenzhen"},
  "visit": {"en": "Read the latest edition", "zh-CN": "看最新一期", "zh-TW": "看最新一期", "fr": "Lire la dernière édition"},
  "repo": {"en": "View on GitHub", "zh-CN": "在 GitHub 查看", "zh-TW": "在 GitHub 查看", "fr": "Voir sur GitHub"},
  "hello": {"en": "What are you building?", "zh-CN": "最近在做什么？", "zh-TW": "最近在做什麼？", "fr": "Sur quoi travaillez-vous ?"},
  "invitation": {"en": "I’d love to see an early demo and hear what made you start. If you just want to swap stories, that works too.", "zh-CN": "第一版还很粗糙也没关系。我想看看它现在的样子，听听你为什么决定做它。工作以外的事，也欢迎聊聊。", "zh-TW": "第一版還很粗略也沒關係。我想看看它現在的樣子，聽聽你為什麼決定做它。工作以外的事，也歡迎聊聊。", "fr": "Même si vous n’avez qu’un premier prototype, j’aimerais le voir et savoir ce qui vous a donné envie de vous lancer. On peut aussi parler d’autre chose que de travail."},
  "top": {"en": "Back to top", "zh-CN": "回到顶部", "zh-TW": "回到頂部", "fr": "Haut de page"},
  "copy": {"en": "Copy", "zh-CN": "复制", "zh-TW": "複製", "fr": "Copier"},
  "copied": {"en": "Copied", "zh-CN": "已复制", "zh-TW": "已複製", "fr": "Copié"},
  "manual": {"en": "Select and copy", "zh-CN": "请手动复制", "zh-TW": "請手動複製", "fr": "Sélectionner et copier"},
  "grid": {"en": "Grid view", "zh-CN": "网格视图", "zh-TW": "格狀檢視", "fr": "Grille"},
  "list": {"en": "List view", "zh-CN": "列表视图", "zh-TW": "列表檢視", "fr": "Liste"},
  "toDay": {"en": "Switch to day", "zh-CN": "切换到白天", "zh-TW": "切換到白天", "fr": "Passer au jour"},
  "toNight": {"en": "Switch to night", "zh-CN": "切换到夜晚", "zh-TW": "切換到夜晚", "fr": "Passer à la nuit"},
  "mode": {"en": "Day and night", "zh-CN": "昼夜切换", "zh-TW": "日夜切換", "fr": "Jour et nuit"},
  "menu": {"en": "Menu", "zh-CN": "菜单", "zh-TW": "選單", "fr": "Menu"},
  "language": {"en": "Language", "zh-CN": "语言", "zh-TW": "語言", "fr": "Langue"},
  "explore": {"en": "Explore", "zh-CN": "快速访问", "zh-TW": "快速瀏覽", "fr": "Découvrir"},
};

const LANG_KEY = "aldrich-lang";
const SUPPORTED = ["en","zh-CN","zh-TW","fr"];

function detectInitialLang() {
  // Keep English on first visit and respect the reader’s choice thereafter.
  let stored;
  try { stored = localStorage.getItem(LANG_KEY); } catch {}
  if (stored && SUPPORTED.includes(stored)) return stored;
  return "en";
}

function setLang(lang) {
  if (!SUPPORTED.includes(lang)) lang = "en";
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const t = T[key] && T[key][lang];
    if (t === undefined) return;
    if (el.hasAttribute("data-i18n-html")) el.innerHTML = t;
    else el.textContent = t;
  });

  document.querySelectorAll("#langToggle button").forEach(b => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });

  document.getElementById('langLabel').textContent = {en:'EN','zh-CN':'简','zh-TW':'繁',fr:'FR'}[lang];
  document.querySelector('.down').setAttribute('aria-label',T['read.on'][lang]);
  const labels = {
    '.index-nav':'menu', '.menu-toggle':'menu', '.hero-nav':'explore',
    '.editions':'mode', '.languages':'language', '.view-switch':'nav.portfolio',
    '[data-view="grid"]':'grid', '[data-view="list"]':'list'
  };
  Object.entries(labels).forEach(([selector,key]) => {
    document.querySelector(selector).setAttribute('aria-label',T[key][lang]);
  });
  document.querySelectorAll('.copy').forEach(button => {
    button.setAttribute('aria-label',T.copy[lang]+' '+button.parentElement.querySelector('.contact-address').textContent);
  });
  labelSky();
  updateLiveStrip();
}

// ─── Live edition strip (auto-incrementing No. + Beijing date / time) ───
const FYI_EPOCH = new Date("2026-04-27T00:00:00+08:00"); // launch midnight 北京
const LOCALE_MAP = {"en":"en-US","zh-CN":"zh-CN","zh-TW":"zh-TW","fr":"fr-FR"};
const VOL_LABEL = {
  "en":    n => `VOL. I · NO. ${n}`,
  "zh-CN": n => `卷一 · 第 ${n} 期`,
  "zh-TW": n => `卷一 · 第 ${n} 期`,
  "fr":    n => `VOL. I · N° ${n}`,
};
const timeZone = "Asia/Shanghai";
const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

// Each half of the dial lasts twelve hours. The cover's theme is independent.
function updateLiveStrip(now = new Date()) {
  const time = clockFormat.format(now);
  const [hour, minute] = time.split(":").map(Number);
  const clock = document.getElementById("local-time");
  clock.dateTime = time;
  clock.textContent = time;

  const progress = ((hour + 6) % 12 + minute / 60) / 12;
  const angle = Math.PI * progress;
  const x = 38 - 29 * Math.cos(angle);
  const y = 36 - 29 * Math.sin(angle);
  const mark = document.getElementById("orbit-mark");
  mark.classList.toggle("after-dark", hour < 6 || hour >= 18);
  mark.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  document.getElementById("elapsed").setAttribute("stroke-dashoffset", 1 - progress);

  const lang = document.documentElement.lang;
  const issue = Math.max(1, Math.floor((now - FYI_EPOCH) / 86400000) + 1);
  const volume = (VOL_LABEL[lang] || VOL_LABEL.en)(issue);
  const date = now.toLocaleDateString(LOCALE_MAP[lang] || "en-US", {
    timeZone, weekday: "short", month: "short", day: "numeric"
  });
  document.getElementById("stripRight").textContent = `${volume} · ${date.toUpperCase()}`;
}
function tick() {
  updateLiveStrip();
  setTimeout(tick,60000 - Date.now() % 60000);
}
tick();
document.addEventListener('visibilitychange',() => { if(!document.hidden) updateLiveStrip(); });

// ─── Easter egg: click colophon → reveal editor's note ───
const colophon = document.getElementById("colophon");
const note = document.getElementById("editorsNote");
if (colophon && note) {
  colophon.addEventListener("click", () => {
    const open = !note.hidden;
    colophon.setAttribute("aria-expanded", String(!open));
    if (open) {
      note.setAttribute("hidden", "");
      colophon.classList.remove("is-open");
    } else {
      note.removeAttribute("hidden");
      colophon.classList.add("is-open");
    }
    requestFrame();
  });
}

document.querySelectorAll("#langToggle button").forEach(b =>
  b.addEventListener("click", () => { setLang(b.dataset.lang);
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus({preventScroll:true});
    requestFit(); }));

setLang(detectInitialLang());

// Fit the real title to the page, including when the preferred font finishes loading.
const mast = document.querySelector('.mast');
const title = document.querySelector('.nameplate');
const titleText = document.querySelector('.nameplate-text');
const bar = document.querySelector('.reading-bar');
const readingContent = document.getElementById('content');
const navLinks = [...document.querySelectorAll('.index-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
const paper = document.querySelector('.paper-motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let scheduled = 0;
let fitScheduled = 0;
let pointerX = 0;
let pointerY = 0;
let mastVisible = true;
let nameMotion;

function fitTitle() {
  fitScheduled = 0;
  title.style.fontSize = '';
  const available = title.clientWidth;
  const actual = titleText.getBoundingClientRect().width;
  if (available && actual) {
    const base = parseFloat(getComputedStyle(title).fontSize);
    title.style.fontSize = `${Math.min(320,base * available / actual * .988)}px`;
  }
  nameMotion?.measure();
  requestFrame();
}
function requestFit() { if(!fitScheduled) fitScheduled = requestAnimationFrame(fitTitle); }

function updateFrame() {
  scheduled = 0;
  const cutoff = bar.offsetHeight + 48;
  // Reading starts below the sticky rail, then runs to the bottom of the page.
  const readingStart = Math.max(0,readingContent.getBoundingClientRect().top + window.scrollY - bar.offsetHeight);
  const readingEnd = Math.max(0,document.documentElement.scrollHeight - window.innerHeight);
  const readingRange = readingEnd - readingStart;
  const readingProgress = readingRange > 0
    ? Math.max(0,Math.min(1,(window.scrollY - readingStart) / readingRange))
    : Number(window.scrollY >= readingEnd);
  let current = -1;
  let currentTop = -Infinity;
  sections.forEach((section,index) => {
    const top = section.getBoundingClientRect().top;
    if(top <= cutoff && top > currentTop) {
      current = index;
      currentTop = top;
    }
  });
  if(window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  navLinks.forEach((link,index) => {
    if(index === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  bar.style.setProperty('--reading-progress',String(readingProgress));
  if(!reducedMotion.matches && mastVisible) {
    const travel = Math.min(12,Math.max(0,window.scrollY / mast.offsetHeight * 12));
    paper.style.setProperty('--paper-x',`${pointerX}px`);
    paper.style.setProperty('--paper-y',`${pointerY + travel}px`);
    paper.style.setProperty('--roll',`${pointerX * .36}deg`);
  }
}
function requestFrame() { if(!scheduled) scheduled = requestAnimationFrame(updateFrame); }
mast.addEventListener('pointermove', event => {
  if(reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
  const rect = mast.getBoundingClientRect();
  pointerX = Math.max(-6,Math.min(6,(event.clientX - rect.left) / rect.width * 12 - 6));
  pointerY = Math.max(-4,Math.min(4,(event.clientY - rect.top) / rect.height * 8 - 4));
  requestFrame();
},{passive:true});
mast.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; requestFrame(); });
function resetMotion() {
  pointerX = pointerY = 0;
  paper.style.setProperty('--paper-x','0px');
  paper.style.setProperty('--paper-y','0px');
  paper.style.setProperty('--roll','0deg');
  requestFrame();
}
reducedMotion.addEventListener('change',resetMotion);
finePointer.addEventListener('change',resetMotion);
if('IntersectionObserver' in window) new IntersectionObserver(entries => {
  mastVisible = entries[0].isIntersecting;
  if(mastVisible) requestFrame();
}).observe(mast);
window.addEventListener('scroll',requestFrame,{passive:true});
window.addEventListener('hashchange',requestFrame);
window.addEventListener('resize',requestFit,{passive:true});
window.addEventListener('load',requestFit);
document.fonts?.ready.then(requestFit);

requestFit();

// Variable-font proximity: the original text owns layout and accessibility.
// Range measurements retain Bodoni's kerning; only the decorative glyphs vary.
function createNameMotion() {
  const layer = document.createElement('span');
  layer.className = 'nameplate-letters';
  layer.setAttribute('aria-hidden','true');
  const letters = [...titleText.textContent].map(character => {
    const element = document.createElement('span');
    element.className = 'nameplate-letter';
    element.textContent = character;
    layer.append(element);
    return {element, x:0, weight:400};
  });
  title.append(layer);
  let frame = 0;
  let previousTime = 0;
  let pointer = null;
  let opening = null;
  let measured = false;
  let width = 0;

  function schedule() {
    if(!frame && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(render);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    pointer = opening = null;
    letters.forEach(letter => {
      letter.weight = 400;
      letter.element.style.fontWeight = '400';
    });
  }
  function measure() {
    const textRect = titleText.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    const range = document.createRange();
    let offset = 0;
    letters.forEach(letter => {
      range.setStart(titleText.firstChild,offset);
      offset += letter.element.textContent.length;
      range.setEnd(titleText.firstChild,offset);
      const rect = range.getBoundingClientRect();
      letter.x = rect.left - titleRect.left + rect.width / 2;
      letter.element.style.left = `${letter.x}px`;
    });
    width = textRect.width;
    title.classList.add('is-variable');
    if(!measured && !reducedMotion.matches && !document.hidden && titleRect.bottom > 0 && titleRect.top < innerHeight) {
      opening = performance.now();
      schedule();
    }
    measured = true;
  }
  function render(time) {
    frame = 0;
    if(document.hidden || reducedMotion.matches || !mastVisible) { reset(); return; }
    const rect = title.getBoundingClientRect();
    const radius = Math.max(100,Math.min(220,rect.height * 1.05));
    const progress = opening === null ? null : (time - opening) / 1250;
    if(progress !== null && progress >= 1) opening = null;
    const sweep = progress !== null && progress < 1;
    const x = sweep ? -radius + progress * (width + radius * 2) : pointer?.x - rect.left;
    const y = sweep ? 0 : (pointer?.y - rect.top - rect.height / 2);
    const easing = 1 - Math.exp(-Math.min(64,previousTime ? time - previousTime : 16) / 70);
    previousTime = time;
    let unsettled = false;
    letters.forEach(letter => {
      const distance = sweep || pointer ? Math.hypot(letter.x - x,y) / radius : 1;
      const influence = distance < 1 ? (Math.exp(-2 * distance * distance) - Math.exp(-2)) / (1 - Math.exp(-2)) : 0;
      const target = 400 + influence * (sweep ? 175 : 245);
      letter.weight += (target - letter.weight) * easing;
      if(Math.abs(target - letter.weight) < .15) letter.weight = target;
      else unsettled = true;
      letter.element.style.fontWeight = letter.weight.toFixed(2);
    });
    if(sweep || unsettled) schedule();
    else previousTime = 0;
  }
  mast.addEventListener('pointermove',event => {
    if(reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    opening = null;
    pointer = {x:event.clientX,y:event.clientY};
    schedule();
  },{passive:true});
  mast.addEventListener('pointerleave',() => { pointer = null; schedule(); });
  // Scroll, blur and preference changes must not leave a heavy letter behind.
  window.addEventListener('scroll',() => { if(frame || pointer || opening !== null) reset(); },{passive:true});
  window.addEventListener('blur',reset);
  window.addEventListener('resize',reset,{passive:true});
  document.addEventListener('visibilitychange',reset);
  reducedMotion.addEventListener('change',reset);
  finePointer.addEventListener('change',reset);
  return {measure};
}
// Measure after the local font has loaded, avoiding fallback-font coordinates.
Promise.resolve(document.fonts?.ready).then(() => {
  nameMotion = createNameMotion();
  requestFit();
});

// Enter once, as each part of the article comes into view. Content is readable
// before JavaScript runs and when observers or animations are unavailable.
const enterTargets = [...document.querySelectorAll(
  '.lede > p, .section-h, .city-route, #drawn, .plate, .tool, .contact-main > div'
)];
const entered = new WeakSet();
const entryTimers = new Map();
let entryObserver;

function clearEntry(element) {
  clearTimeout(entryTimers.get(element));
  entryTimers.delete(element);
  element.removeAttribute('data-enter');
  element.style.removeProperty('--enter-delay');
}
function enterContent(element) {
  if(entered.has(element)) return;
  entered.add(element);
  if(reducedMotion.matches) return;
  const siblings = [...element.parentElement.children];
  // Use layout offsets, not animated client rects. Single-column lists enter
  // immediately; only items sharing an actual grid row receive a short stagger.
  const peers = element.matches('.plate, .tool')
    ? siblings.filter(sibling => sibling.matches('.plate, .tool') && Math.abs(sibling.offsetTop - element.offsetTop) < 2)
    : element.matches('.lede > p') ? siblings.filter(sibling => sibling.matches('.lede > p')) : [element];
  const delay = Math.max(0,Math.min(2,peers.indexOf(element))) * 55;
  element.style.setProperty('--enter-delay',`${delay}ms`);
  element.setAttribute('data-enter','true');
  // Keep the route gesture alive for its full duration, then release transforms
  // so hover, keyboard focus and changed motion settings respond immediately.
  entryTimers.set(element,setTimeout(() => clearEntry(element),1700 + delay));
}
function syncContentMotion() {
  entryObserver?.disconnect();
  if(reducedMotion.matches) {
    [...entryTimers.keys()].forEach(clearEntry);
    return;
  }
  if(!('IntersectionObserver' in window)) return;
  entryObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      enterContent(entry.target);
      entryObserver.unobserve(entry.target);
    });
  },{threshold:0.12,rootMargin:'0px 0px -24px 0px'});
  enterTargets.forEach(element => {
    if(!entered.has(element)) entryObserver.observe(element);
  });
}
reducedMotion.addEventListener('change',syncContentMotion);
syncContentMotion();

const pageRoot = document.documentElement;
const languageMenu = document.getElementById('langToggle');
const mobileMenu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('index');
const narrow = window.matchMedia('(max-width: 840px)');
const modes = [...document.querySelectorAll('button[data-edition]')];

function showMenu(open) {
  mobileMenu.setAttribute('aria-expanded',String(open));
  navigation.classList.toggle('open',open);
  if(open) {
    languageMenu.open = false;
    navigation.querySelector('a').focus({preventScroll:true});
  }
}
mobileMenu.addEventListener('click',() => showMenu(!navigation.classList.contains('open')));
languageMenu.addEventListener('toggle',() => { if(languageMenu.open) showMenu(false); });
narrow.addEventListener('change',() => showMenu(false));
function dismiss(event) {
  if(!languageMenu.contains(event.target)) languageMenu.open = false;
  if(!mobileMenu.contains(event.target) && !navigation.contains(event.target)) showMenu(false);
}
document.addEventListener('focusin',dismiss);
document.addEventListener('click',dismiss);
navigation.addEventListener('click',event => {
  if(event.target.closest('a')) showMenu(false);
});
document.addEventListener('keydown',event => {
  if(event.key !== 'Escape') return;
  if(languageMenu.open) {
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus();
  } else if(navigation.classList.contains('open')) {
    showMenu(false);
    mobileMenu.focus();
  }
});

const sky = document.querySelector('.sky');
const heroNav = document.querySelector('.hero-nav');
const tagline = document.querySelector('.tagline');
const intro = document.querySelector('.standfirst');
const orb = document.querySelector('.orb');
const wings = document.querySelectorAll('.wing');
let turn = null;

function labelSky() {
  const target = document.documentElement.dataset.edition === 'night' ? 'toDay' : 'toNight';
  document.querySelector('.sky').setAttribute('aria-label',T[target][document.documentElement.lang]);
}

function setEdition(edition) {
  pageRoot.dataset.edition = edition;
  const night = edition === 'night';
  modes.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.edition === edition)));
  intro.dataset.i18n = night ? 'hero.after' : 'hero.intro';
  tagline.dataset.i18n = night ? 'hero.reverse' : 'hero.tagline';
  heroNav.prepend(heroNav.querySelector(night ? '.night-link' : '.day-link'));
  intro.innerHTML = T[intro.dataset.i18n][pageRoot.lang];
  tagline.innerHTML = T[tagline.dataset.i18n][pageRoot.lang];
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(pageRoot).getPropertyValue('--paper').trim();
  labelSky();
}
function switchEdition(edition) {
  if(turn) {
    turn.skipTransition();
    turn.finished.then(() => switchEdition(edition));
    return;
  }
  if(pageRoot.dataset.edition === edition) return;
  try { localStorage.setItem('aldrich-edition',edition); } catch {}
  if(reducedMotion.matches || !document.startViewTransition) {
    setEdition(edition);
    if(!reducedMotion.matches) takeFlight();
    return;
  }
  const box = orb.getBoundingClientRect();
  pageRoot.style.setProperty('--orb-x',(box.left + box.width / 2)+'px');
  pageRoot.style.setProperty('--orb-y',(box.top + box.height / 2)+'px');
  pageRoot.classList.add('turning');
  turn = document.startViewTransition(() => setEdition(edition));
  turn.finished.finally(() => {
    turn = null;
    pageRoot.classList.remove('turning');
    takeFlight();
  });
}

// Fold about the diagonal where each wing meets the body, then glide to rest.
function takeFlight() {
  if(reducedMotion.matches || !mastVisible || !sky.animate) return;
  const timing = {duration:1150, easing:'cubic-bezier(.34,.05,.17,1)'};
  wings.forEach((wing,index) => {
    const angles = index ? [0,53,0,21,0] : [0,41,0,15,0];
    wing.animate(angles.map(angle => ({transform:'rotate3d(236,-32,0,'+angle+'deg)'})),timing);
  });
  sky.querySelector('.bird').animate([
    {transform:'none'},
    {transform:'translate(6px,-13px) rotate(1.5deg)',offset:.42},
    {transform:'none'}
  ],timing);
}
sky.disabled = false;
sky.addEventListener('click',() => switchEdition(pageRoot.dataset.edition === 'day' ? 'night' : 'day'));
sky.addEventListener('pointerenter',event => {
  if(event.pointerType === 'mouse' && finePointer.matches && !turn) takeFlight();
});
modes.forEach(button => button.addEventListener('click',() => switchEdition(button.dataset.edition)));
let savedEdition;
try { savedEdition = localStorage.getItem('aldrich-edition'); } catch {}
setEdition(savedEdition === 'night' ? 'night' : 'day');
pageRoot.classList.add('js');
reducedMotion.addEventListener('change',() => {
  if(!reducedMotion.matches) return;
  turn?.skipTransition();
  [sky, portfolio].forEach(element => element.getAnimations?.({subtree:true}).forEach(animation => animation.cancel()));
});

// Switch layouts in place, keeping the institution and role of every entry.
const portfolio = document.getElementById('portfolio');
const viewButtons = [...portfolio.querySelectorAll('[data-view]')];
const plates = [...portfolio.querySelectorAll('.plate')];
function selectView(view,animate) {
  const moving = animate && !reducedMotion.matches && !!portfolio.animate;
  const previous = moving ? plates.map(plate => plate.getBoundingClientRect()) : [];
  portfolio.classList.toggle('list',view === 'list');
  viewButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.view === view)));
  if(moving) {
    const next = plates.map(plate => plate.getBoundingClientRect());
    next.forEach((box,i) => {
      if(box.top > innerHeight || box.bottom < 0) return;
      const dx = (previous[i].left - box.left) * .12;
      const dy = Math.max(-42,Math.min(42,previous[i].top - box.top));
      plates[i].animate([{translate:dx+'px '+dy+'px',opacity:.18},{translate:'0 0',opacity:1}],
        {duration:430,easing:'cubic-bezier(.2,.75,.2,1)'});
    });
  }
  requestFrame();
}
viewButtons.forEach(button => button.addEventListener('click',() => {
  if(button.getAttribute('aria-pressed') === 'true') return;
  selectView(button.dataset.view,true);
  try { localStorage.setItem('aldrich-portfolio',button.dataset.view); } catch {}
}));
try { if(localStorage.getItem('aldrich-portfolio') === 'list') selectView('list',false); } catch {}

const statusLine = document.querySelector('.copy-status');
let resetCopy;
document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click',async() => {
    const address = button.parentElement.querySelector('.contact-address');
    const lang = pageRoot.lang;
    clearTimeout(resetCopy);
    document.querySelector('.copy.copied')?.classList.remove('copied');
    try {
      await navigator.clipboard.writeText(address.textContent);
      button.classList.add('copied');
      statusLine.textContent = T.copied[lang];
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusLine.textContent = T.manual[lang];
    }
    resetCopy = setTimeout(() => {
      button.classList.remove('copied');
      statusLine.textContent = '';
    },2400);
  });
});

// A single small dither tile gives all paper faces the same print grain.
function makeGrain() {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 180;
  const context = tile.getContext('2d');
  if(!context) return;
  const pixels = context.createImageData(180,180);
  let state = 47;
  for(let i=0; i<pixels.data.length; i+=4) {
    state = Math.imul(state,1664525) + 1013904223 | 0;
    pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = state >>> 24;
    pixels.data[i+3] = 255;
  }
  context.putImageData(pixels,0,0);
  document.getElementById('paper-texture').setAttribute('href',tile.toDataURL());
}
makeGrain();
