
// ─── i18n dictionary (en / zh-CN / zh-TW / fr) ─────────────────
const T = {
  "hh.focus": {"en":"Early stage · AI & tech","zh-CN":"早期 · AI 与科技","zh-TW":"早期 · AI 與科技","fr":"Amorçage · IA et technologies"},
  "hs.focus": {"en":"Multi-stage · AI & deep tech","zh-CN":"多阶段 · AI 与硬科技","zh-TW":"多階段 · AI 與硬科技","fr":"Tous stades · IA et deep tech"},
  "name.cn": {"en": "陈思蕲", "zh-CN": "陈思蕲", "zh-TW": "陳思蘄", "fr": "陈思蕲"},
  "day": {"en": "Day", "zh-CN": "白天", "zh-TW": "白天", "fr": "Jour"},
  "night": {"en": "Night", "zh-CN": "夜晚", "zh-TW": "夜晚", "fr": "Nuit"},
  "hero.portfolio": {"en": "Selected investments", "zh-CN": "看投资项目", "zh-TW": "看投資項目", "fr": "Investissements"},
  "hero.desk": {"en": "Things I’ve built", "zh-CN": "看我的作品", "zh-TW": "看我的作品", "fr": "Mes outils"},
  "hero.intro": {"en": "At Hillhouse, I invest in early-stage teams building consumer AI apps, devices and AI infrastructure.", "zh-CN": "我在高瓴做早期投资，主要看<span>消费级 AI 应用、硬件</span>和 <span>AI 基础设施</span>。", "zh-TW": "我在高瓴做早期投資，主要看<span>消費級 AI 應用、硬體</span>和 <span>AI 基礎設施</span>。", "fr": "Chez Hillhouse, j’investis dans de jeunes entreprises qui développent des applications et des appareils d’IA grand public, ainsi que des infrastructures d’IA."},
  "hero.after": {"en": "I got tired of correcting the same names in interview transcripts. So I built a tool that remembers them after the first edit.", "zh-CN": "整理访谈稿时，我不想一遍遍改同一个人名。于是写了个小工具，<span>改一次，它就记住了。</span>", "zh-TW": "整理訪談稿時，我不想一遍遍改同一個人名。於是寫了個小工具，<span>改一次，它就記住了。</span>", "fr": "J’en avais assez de corriger les mêmes noms dans mes entretiens. J’ai donc créé un outil qui les retient dès la première correction."},
  "note.label": {"en": "About me", "zh-CN": "关于我", "zh-TW": "關於我", "fr": "À propos"},
  "nav.about": {"en": "About", "zh-CN": "关于我", "zh-TW": "關於我", "fr": "À propos"},
  "contact.personal": {"en": "Personal email", "zh-CN": "个人邮箱", "zh-TW": "個人信箱", "fr": "E-mail personnel"},
  "contact.work": {"en": "Work email", "zh-CN": "工作邮箱", "zh-TW": "工作信箱", "fr": "E-mail professionnel"},
  "bio.background": {"en": "I’m <strong>Aldrich Chen</strong> (陈思蕲). I travel across China and sometimes abroad to meet founders. Before joining <a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">Hillhouse</a>, I worked at <a href=\"https://www.hsgcap.com/\" target=\"_blank\" rel=\"noopener\">HongShan</a>. I studied quantitative finance, electrical engineering and physics at <a href=\"https://www.cuhk.edu.cn/en\" target=\"_blank\" rel=\"noopener\">The Chinese University of Hong Kong, Shenzhen</a>, where a few friends and I started <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>.", "zh-CN": "我是<strong>陈思蕲</strong>（Aldrich）。我在全国各地见创业者，偶尔也出国。来<a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">高瓴</a>之前，我在<a href=\"https://www.hongshan.com/\" target=\"_blank\" rel=\"noopener\">红杉</a>工作。读大学时，我在<a href=\"https://www.cuhk.edu.cn/\" target=\"_blank\" rel=\"noopener\">香港中文大学（深圳）</a>学过量化金融、电子工程和物理，也和朋友一起创办了 <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>。", "zh-TW": "我是<strong>陳思蘄</strong>（Aldrich）。我在全國各地見創業者，偶爾也出國。來<a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">高瓴</a>之前，我在<a href=\"https://www.hongshan.com/\" target=\"_blank\" rel=\"noopener\">紅杉</a>工作。讀大學時，我在<a href=\"https://www.cuhk.edu.cn/\" target=\"_blank\" rel=\"noopener\">香港中文大學（深圳）</a>學過量化金融、電子工程和物理，也和朋友一起創辦了 <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a>。", "fr": "Je m’appelle <strong>Aldrich Chen</strong> (陈思蕲). Je parcours la Chine pour rencontrer des entrepreneurs et je vais parfois à l’étranger. Avant de rejoindre <a href=\"https://www.hillhouseinvestment.com/\" target=\"_blank\" rel=\"noopener\">Hillhouse</a>, j’étais chez <a href=\"https://www.hsgcap.com/\" target=\"_blank\" rel=\"noopener\">HongShan</a>. J’ai étudié la finance quantitative, le génie électrique et la physique à <a href=\"https://www.cuhk.edu.cn/en\" target=\"_blank\" rel=\"noopener\">l’Université chinoise de Hong Kong (Shenzhen)</a>, où j’ai cofondé <a href=\"https://www.linkedin.com/company/accseedcuhksz\" target=\"_blank\" rel=\"noopener\">AccSeed+</a> avec des amis."},
  "bio.interests": {"en": "I often ask founders, “How did you solve this problem before you built the product?” My own tools started with things I kept doing by hand. I wanted to <a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">spot interesting hardware earlier</a>, <a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">spend less time editing transcripts</a> and <a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">skip the introductions</a> every time I switched AI assistants.", "zh-CN": "我常问创业者，“没有这个产品的时候，你是怎么解决问题的？”我自己写代码，往往也是因为嫌麻烦。我想<a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">早点发现有意思的硬件</a>，<a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">少改几遍访谈稿</a>，换个 AI 助手时，也<a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">不用从头介绍自己</a>。", "zh-TW": "我常問創業者，「沒有這個產品的時候，你是怎麼解決問題的？」我自己寫程式，往往也是因為嫌麻煩。我想<a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">早點發現有意思的硬體</a>，<a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">少改幾遍訪談稿</a>，換個 AI 助理時，也<a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">不用從頭介紹自己</a>。", "fr": "Je demande souvent aux fondateurs « Comment faisiez-vous avant de créer ce produit ? » J’ai créé mes propres outils pour <a href=\"https://ks.aldrich.fyi\" target=\"_blank\" rel=\"noopener\">repérer plus tôt de nouveaux appareils</a>, <a href=\"https://github.com/Chen17-sq/clearscript\" target=\"_blank\" rel=\"noopener\">passer moins de temps à corriger mes entretiens</a> et <a href=\"https://github.com/Chen17-sq/OpenPersona\" target=\"_blank\" rel=\"noopener\">éviter de me présenter à nouveau</a> chaque fois que je change d’assistant IA."},
  "skip": {"en": "Skip to content", "zh-CN": "跳至正文", "zh-TW": "跳至正文", "fr": "Aller au contenu"},
  "read.on": {"en": "Read on", "zh-CN": "继续阅读", "zh-TW": "繼續閱讀", "fr": "Lire la suite"},
  "hero.tagline": {"en": "Investor by day. <em>Builder by night.</em>", "zh-CN": "白天做投资，晚上写代码。", "zh-TW": "白天做投資，晚上寫程式。", "fr": "J’investis le jour. <em>Je code la nuit.</em>"},
  "nav.portfolio": {"en": "Portfolio", "zh-CN": "部分投资", "zh-TW": "部分投資", "fr": "Portefeuille"},
  "nav.desk": {"en": "Projects", "zh-CN": "个人作品", "zh-TW": "個人作品", "fr": "Mes outils"},
  "nav.contact": {"en": "Say hello", "zh-CN": "打个招呼", "zh-TW": "打個招呼", "fr": "Me contacter"},
  "note.body": {"en": "the best decisions feel like noticing, not choosing.<br><span class=\"attr\">— from a notebook</span>", "zh-CN": "最好的决定，更像是注意到，而非选择。<br><span class=\"attr\">—— 笔记本上的一行</span>", "zh-TW": "最好的決定，更像是注意到，而非選擇。<br><span class=\"attr\">—— 筆記本上的一行</span>", "fr": "les meilleures décisions ressemblent à un constat, pas à un choix.<br><span class=\"attr\">— d'un carnet</span>"},
  "tag.timezone": {"en": "Beijing time", "zh-CN": "北京时间", "zh-TW": "北京時間", "fr": "Heure de Pékin"},
  "tag.sf": {"en": "San Francisco", "zh-CN": "旧金山时间", "zh-TW": "舊金山時間", "fr": "San Francisco"},
  "tag.ny": {"en": "New York", "zh-CN": "纽约时间", "zh-TW": "紐約時間", "fr": "New York"},
  "tag.london": {"en": "London", "zh-CN": "伦敦时间", "zh-TW": "倫敦時間", "fr": "Londres"},
  "clock.next": {"en": "Show", "zh-CN": "切换至", "zh-TW": "切換至", "fr": "Afficher"},
  "postmark": {"en": "Add today’s postmark", "zh-CN": "盖上今天的邮戳", "zh-TW": "蓋上今天的郵戳", "fr": "Apposer le cachet du jour"},
  "secC.title": {"en": "Selected investments", "zh-CN": "部分投资", "zh-TW": "部分投資", "fr": "Investissements"},
  "tier.led": {"en": "Led or invested", "zh-CN": "主导或参投", "zh-TW": "主導或參投", "fr": "Investissements dirigés ou réalisés"},
  "tier.exec": {"en": "Deal execution", "zh-CN": "参与执行", "zh-TW": "參與執行", "fr": "Participation à l’exécution"},
  "hh.meta": {"en": "Apr 2025 – Present", "zh-CN": "2025 年 4 月至今", "zh-TW": "2025 年 4 月至今", "fr": "Avril 2025 – présent"},
  "hs.meta": {"en": "2024 – 2025", "zh-CN": "2024 – 2025", "zh-TW": "2024 – 2025", "fr": "2024 – 2025"},
  "hs.fka": {"en": "Formerly Sequoia Capital China.", "zh-CN": "原红杉资本中国。", "zh-TW": "原紅杉資本中國。", "fr": "Anciennement Sequoia Capital China."},
  "portfolio.aside": {"en": "More on <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "zh-CN": "更多项目见 <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "zh-TW": "更多項目見 <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>", "fr": "La suite sur <a href=\"https://www.linkedin.com/in/aldrich17siqi/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>"},
  "secD.title": {"en": "Things I’ve built", "zh-CN": "自己做的工具", "zh-TW": "自己做的工具", "fr": "Mes outils"},
  "desk.intro": {"en": "Browse the morning paper, correct a name or drag a dot on the map.", "zh-CN": "翻翻晨报，改个人名，或者拖动图里的圆点。", "zh-TW": "翻翻晨報，改個人名，或是拖動圖裡的圓點。", "fr": "Feuilletez le journal, corrigez un nom ou déplacez un point du graphe."},
  "ks.desc": {"en": "A daily look at consumer hardware from Chinese teams on Kickstarter. It covers upcoming launches, live campaigns and campaigns that just ended. Updated at 8 a.m. Beijing time.", "zh-CN": "这份晨报每天早上八点更新，收录中国团队在 Kickstarter 上做的消费硬件。即将上线、正在众筹和刚结束众筹的项目，都在这里。", "zh-TW": "這份晨報每天早上八點更新，收錄中國團隊在 Kickstarter 上做的消費硬體。即將上線、正在募資和剛結束募資的專案，都在這裡。", "fr": "Chaque matin à 8 h, heure de Pékin, retrouvez les projets de matériel grand public des équipes chinoises sur Kickstarter, avant, pendant et juste après leur campagne."},
  "cs.desc": {"en": "Fix a name or a technical term once and the editor remembers it for the next interview. It runs locally with the model of your choice.", "zh-CN": "访谈稿里的人名和术语，改过一次就记进词库。下次再碰到，直接用上次的改法。编辑器在本地运行，模型自己选。", "zh-TW": "訪談稿裡的人名和術語，改過一次就記進詞庫。下次再碰到，直接用上次的改法。編輯器在本機執行，模型自己選。", "fr": "Une fois corrigés, les noms et le vocabulaire technique restent dans votre lexique pour les prochains entretiens. L’éditeur fonctionne en local avec le modèle de votre choix."},
  "op.desc": {"en": "What did you talk about last time? What did you promise to do? OpenPersona brings it back from WeChat, iMessage and your calendar. Your records stay on your Mac and work across AI assistants. Private alpha.", "zh-CN": "上次跟谁聊了什么，答应了什么？它帮你从微信、iMessage 和日历里找回来。记录留在 Mac 上，换个 AI 助手也能接着用。小范围内测中。", "zh-TW": "上次跟誰聊了什麼，答應了什麼？它幫你從微信、iMessage 和行事曆裡找回來。紀錄留在 Mac 上，換個 AI 助理也能接著用。小範圍內測中。", "fr": "Une mémoire qui vous suit d’un assistant IA à l’autre. Sur votre Mac, elle relie contacts, échanges et engagements tirés d’iMessage, de WeChat et de votre calendrier. Alpha privée."},
  "wechat": {"en": "WeChat", "zh-CN": "微信", "zh-TW": "微信", "fr": "WeChat"},
  "colophon": {"en": "Aldrich FYI", "zh-CN": "Aldrich FYI", "zh-TW": "Aldrich FYI", "fr": "Aldrich FYI"},
  "portfolio.browse": {"en": "Browse companies", "zh-CN": "翻看项目", "zh-TW": "翻看項目", "fr": "Parcourir les entreprises"},
  "portfolio.find": {"en": "Locate", "zh-CN": "定位到", "zh-TW": "定位到", "fr": "Repérer"},
  "portfolio.exit": {"en": "Exited", "zh-CN": "已退出", "zh-TW": "已退出", "fr": "Sortie"},
  "cd.zaohaowu.name": {"en": "Zaohaowu", "zh-CN": "造好物", "zh-TW": "造好物", "fr": "Zaohaowu"},
  "cd.zaowu.name": {"en": "ZaoWu Camera", "zh-CN": "造物相机", "zh-TW": "造物相機", "fr": "ZaoWu Camera"},
  "cd.million": {"en": "A lab studying how to measure AI creativity", "zh-CN": "研究如何衡量<wbr> AI 模型的创造力", "zh-TW": "研究如何衡量<wbr> AI 模型的創造力", "fr": "Un laboratoire qui évalue la créativité des modèles d’IA"},
  "cd.intent": {"en": "Live translation for conversations and meetings", "zh-CN": "聊天和开会时的<wbr>实时翻译", "zh-TW": "聊天和開會時的<wbr>即時翻譯", "fr": "Traduction en direct des conversations et des conférences"},
  "cd.pikaia": {"en": "AI interviews that follow up on what people say", "zh-CN": "能顺着回答追问的<wbr> AI 访谈工具", "zh-TW": "能順著回答追問的<wbr> AI 訪談工具", "fr": "Entretiens vocaux où l’IA adapte ses questions aux réponses des utilisateurs"},
  "cd.paperboy": {"en": "A Mac assistant that anticipates your next task", "zh-CN": "能预判下一步操作的<wbr> Mac 助手", "zh-TW": "能預判下一步操作的<wbr> Mac 助理", "fr": "Assistant Mac qui anticipe votre prochaine tâche"},
  "cd.raizz": {"en": "A wristband that uses gentle vibrations to help you sleep", "zh-CN": "用轻微振动<wbr>帮助入睡的手环", "zh-TW": "用輕微震動<wbr>幫助入睡的手環", "fr": "Bracelet d’aide au sommeil par vibrations douces"},
  "cd.ateve.desc": {"en": "APIs that help AI agents search the web and make decisions", "zh-CN": "给 AI 智能体用的<wbr>搜索和决策接口", "zh-TW": "供 AI 代理使用的<wbr>搜尋與決策介面", "fr": "API de recherche et de décision pour agents IA"},
  "cd.nori": {"en": "A shared calendar, smart display and AI assistant for families", "zh-CN": "家庭共享日历、<wbr>智能屏与 AI 助手", "zh-TW": "家庭共享行事曆、<wbr>智慧螢幕與 AI 助理", "fr": "Calendrier partagé, écran connecté et assistant IA pour la famille"},
  "cd.youware": {"en": "AI tools for research, team chat, images and video", "zh-CN": "AI 调研、团队协作<wbr>与影像创作", "zh-TW": "AI 研究、團隊協作<wbr>與影像創作", "fr": "Des outils d’IA pour la recherche, le travail en groupe et la création d’images et de vidéos"},
  "cd.picaa": {"en": "Collectible characters that come to life in your photos", "zh-CN": "能走进你照片里的<wbr>潮玩角色", "zh-TW": "能走進你照片裡的<wbr>潮玩角色", "fr": "Personnages à collectionner qui prennent vie dans vos photos"},
  "cd.vastnaut": {"en": "Powered exoskeletons for walking and hiking", "zh-CN": "让走路和爬山<wbr>更省力的外骨骼", "zh-TW": "讓走路和爬山<wbr>更省力的外骨骼", "fr": "Exosquelettes motorisés pour la marche et la randonnée"},
  "cd.ailoha": {"en": "An AI assistant that recalls past conversations and suggests next steps", "zh-CN": "回顾上次聊了什么，<wbr>建议下一步怎么跟进", "zh-TW": "回顧上次聊了什麼，<wbr>建議下一步怎麼跟進", "fr": "Assistant IA qui résume vos échanges et propose des pistes de suivi"},
  "cd.bubbleflow": {"en": "Speakers that adapt their sound to where you place them", "zh-CN": "根据摆放位置<wbr>自动校准声场的音箱", "zh-TW": "依擺放位置<wbr>自動校正音場的喇叭", "fr": "Enceintes qui ajustent le son selon leur emplacement"},
  "cd.dify": {"en": "A platform for building, deploying and managing AI agents", "zh-CN": "开发、部署和管理<wbr> AI 智能体的平台", "zh-TW": "開發、部署和管理<wbr> AI 代理的平台", "fr": "Plateforme de création, de déploiement et de gestion d’agents IA"},
  "cd.garment": {"en": "An all-in-one washer and dryer", "zh-CN": "洗烘一体机", "zh-TW": "洗脫烘一體機", "fr": "Lave-linge séchant"},
  "cd.zaka": {"en": "An AI companion you create that grows with you", "zh-CN": "由你创造、<wbr>陪你一起成长的<wbr> AI 角色", "zh-TW": "由你創造、<wbr>陪你一起成長的<wbr> AI 角色", "fr": "Un compagnon IA que vous créez et qui grandit avec vous"},
  "cd.caye.name": {"en": "CAYE", "zh-CN": "CAYE 咖爷科技", "zh-TW": "CAYE 咖爺科技", "fr": "CAYE"},
  "cd.caye": {"en": "Fully automatic commercial coffee machines with remote management", "zh-CN": "商用全自动咖啡机<wbr>与远程管理系统", "zh-TW": "商用全自動咖啡機<wbr>與遠端管理系統", "fr": "Machines à café automatiques pour professionnels avec gestion à distance"},
  "cd.mazeai": {"en": "A trip planner that turns saved tips and bookings into daily itineraries", "zh-CN": "把收藏的攻略和订单<wbr>排成每天的行程", "zh-TW": "把收藏的攻略和訂單<wbr>排成每天的行程", "fr": "Assistant de voyage qui crée un itinéraire à partir de conseils et de réservations"},
  "cd.aibrary": {"en": "Interactive book podcasts for readers and courses for AI agents", "zh-CN": "把书做成互动播客，<wbr>给 AI 智能体开课", "zh-TW": "把書做成互動播客，<wbr>為 AI 代理開課", "fr": "Livres en podcasts interactifs et cours pour agents IA"},
  "cd.mathmagic.name": {"en": "Math Magic", "zh-CN": "Math Magic 数美万物", "zh-TW": "Math Magic 數美萬物", "fr": "Math Magic"},
  "cd.mathmagic": {"en": "AI tools for turning ideas into 3D models and physical objects", "zh-CN": "用 AI 生成 3D 模型，<wbr>再做成实物", "zh-TW": "用 AI 生成 3D 模型，<wbr>再製成實物", "fr": "Modélisation 3D par IA et fabrication sur mesure"},
  "cd.deeplink": {"en": "AI tools for finding people and working with creators worldwide", "zh-CN": "用 AI 找人，<wbr>和海外创作者合作", "zh-TW": "用 AI 找人，<wbr>和海外創作者合作", "fr": "Recherche de personnes par IA et marketing d’influence"},
  "cd.ringconn": {"en": "Smart rings that track sleep and daily activity", "zh-CN": "追踪睡眠和日常活动的<wbr>智能戒指", "zh-TW": "追蹤睡眠與日常活動的<wbr>智慧戒指", "fr": "Bagues connectées qui suivent le sommeil et l’activité quotidienne"},
  "cd.luxshare.name": {"en": "Luxshare", "zh-CN": "Luxshare 立讯精密", "zh-TW": "Luxshare 立訊精密", "fr": "Luxshare"},
  "cd.luxshare": {"en": "Precision manufacturing for consumer electronics, vehicles and data centers", "zh-CN": "面向消费电子、汽车<wbr>和数据中心的精密制造", "zh-TW": "面向消費電子、汽車<wbr>和資料中心的精密製造", "fr": "Fabrication de précision pour l’électronique, l’automobile et les centres de données"},
  "cd.analemma": {"en": "AI research tools that review literature, run experiments and draft papers", "zh-CN": "能查文献、做实验、<wbr>写论文的 AI 科研助手", "zh-TW": "能查文獻、做實驗、<wbr>撰寫論文的 AI 研究助理", "fr": "IA pour la recherche bibliographique, l’expérimentation et la rédaction scientifique"},
  "cd.agilex": {"en": "Mobile robots, robotic arms and data collection tools", "zh-CN": "移动机器人、机械臂<wbr>与数据采集工具", "zh-TW": "移動機器人、機械手臂<wbr>與資料收集工具", "fr": "Robots mobiles, bras robotisés et outils de collecte de données"},
  "hero.reverse": {"en": "Builder by night. <em>Investor by day.</em>", "zh-CN": "晚上写代码，白天做投资。", "zh-TW": "晚上寫程式，白天做投資。", "fr": "Je code la nuit. <em>J’investis le jour.</em>"},
  "drawn": {"en": "I’m an entrepreneur who happens to invest.", "zh-CN": "我也是个创业者，\n只是恰好在做投资。", "zh-TW": "我也是個創業者，\n只是恰好在做投資。", "fr": "Je suis un entrepreneur. Il se trouve que mon métier, c’est d’investir."},
  "bio.together": {"en": "Sometimes it’s the person I find interesting. Sometimes it’s the idea. Either way, I’d like to see where we can take it together.", "zh-CN": "有时是人有意思，有时是事儿有意思。\n碰上了，我就想一起做下去。", "zh-TW": "有時是人有意思，有時是事情有意思。\n遇上了，我就想一起做下去。", "fr": "Parfois, c’est la personne qui m’intéresse. Parfois, c’est son projet. Dans les deux cas, j’ai envie de faire un bout de chemin avec elle."},
  "visit": {"en": "Read the latest edition", "zh-CN": "看最新一期", "zh-TW": "看最新一期", "fr": "Lire la dernière édition"},
  "repo": {"en": "View on GitHub", "zh-CN": "在 GitHub 查看", "zh-TW": "在 GitHub 查看", "fr": "Voir sur GitHub"},
  "hello": {"en": "What are you building?", "zh-CN": "最近在做什么？", "zh-TW": "最近在做什麼？", "fr": "Sur quoi travaillez-vous ?"},
  "invitation": {"en": "Tell me what you’ve been thinking about, or just say hello. If you have an early version, I’d love to try it.", "zh-CN": "想聊聊手头的事，或是认识一下，都欢迎。要是已经做出了第一版，我很想上手试试。", "zh-TW": "想聊聊手上的事，或是認識一下，都歡迎。要是已經做出了第一版，我很想上手試試。", "fr": "Une idée à partager, ou juste envie de faire connaissance ? Écrivez-moi. Si vous avez une première version, j’aimerais beaucoup l’essayer."},
  "top": {"en": "Back to top", "zh-CN": "回到顶部", "zh-TW": "回到頂部", "fr": "Haut de page"},
  "copy": {"en": "Copy", "zh-CN": "复制", "zh-TW": "複製", "fr": "Copier"},
  "copied": {"en": "Copied", "zh-CN": "已复制", "zh-TW": "已複製", "fr": "Copié"},
  "manual": {"en": "Select and copy", "zh-CN": "请手动复制", "zh-TW": "請手動複製", "fr": "Sélectionner et copier"},
  "grid": {"en": "Grid view", "zh-CN": "网格视图", "zh-TW": "格狀檢視", "fr": "Grille"},
  "list": {"en": "List view", "zh-CN": "列表视图", "zh-TW": "列表檢視", "fr": "Liste"},
  "unfold": {"en": "Hold to unfold", "zh-CN": "按住拆开", "zh-TW": "按住拆開", "fr": "Maintenir pour déplier"},
  "toDay": {"en": "Switch to day", "zh-CN": "切换到白天", "zh-TW": "切換到白天", "fr": "Passer au jour"},
  "toNight": {"en": "Switch to night", "zh-CN": "切换到夜晚", "zh-TW": "切換到夜晚", "fr": "Passer à la nuit"},
  "mode": {"en": "Day and night", "zh-CN": "昼夜切换", "zh-TW": "日夜切換", "fr": "Jour et nuit"},
  "menu": {"en": "Menu", "zh-CN": "菜单", "zh-TW": "選單", "fr": "Menu"},
  "language": {"en": "Language", "zh-CN": "语言", "zh-TW": "語言", "fr": "Langue"},
  "explore": {"en": "Explore", "zh-CN": "快速访问", "zh-TW": "快速瀏覽", "fr": "Découvrir"},
};

// Short glosses distinguish related products without adding rows to the grid.
const productNotes = {
  trooly: {"en": "AI interviews that adapt to each answer", "zh-CN": "根据受访者的回答接着追问", "zh-TW": "依照受訪者的回答接著追問", "fr": "Des entretiens adaptés aux réponses"},
  shopify: {"en": "Ask shoppers why they hesitate to buy", "zh-CN": "问问顾客为什么没下单", "zh-TW": "問問顧客為什麼沒下單", "fr": "Comprendre les hésitations des clients"},
  search: {"en": "Web search with sources for AI agents", "zh-CN": "为 AI 智能体搜索网页并标明出处", "zh-TW": "為 AI 代理搜尋網頁並標明出處", "fr": "Recherche web avec sources pour agents"},
  jev: {"en": "Weigh options and estimate probabilities", "zh-CN": "比较选项，给出选择和概率", "zh-TW": "比較選項，給出選擇和機率", "fr": "Comparer les options et leurs probabilités"},
  same: {"en": "Build a web app from a prompt", "zh-CN": "用自然语言搭建网页应用", "zh-TW": "用自然語言建立網頁應用", "fr": "Créer une appli web à partir d’une demande"},
  ami: {"en": "Find and fix bugs on your computer", "zh-CN": "在本地检查代码、修复错误", "zh-TW": "在本機檢查程式碼、修正錯誤", "fr": "Trouver et corriger les bugs en local"},
  expect: {"en": "Test AI-written code in a browser", "zh-CN": "在浏览器里测试 AI 写的代码", "zh-TW": "在瀏覽器裡測試 AI 寫的程式碼", "fr": "Tester le code de l’IA dans un navigateur"},
  doctor: {"en": "Spot bugs and slowdowns in React code", "zh-CN": "找出 React 代码里的错误和性能问题", "zh-TW": "找出 React 程式碼的錯誤和效能問題", "fr": "Détecter les bugs et lenteurs de React"},
  bench: {"en": "Compare coding agents on React tasks", "zh-CN": "用真实的 React 任务比较编程智能体", "zh-TW": "用實際 React 任務比較程式代理", "fr": "Comparer les agents sur des tâches React"},
  nori: {"en": "Plan schedules and meals as a family", "zh-CN": "全家一起排行程、定菜单", "zh-TW": "全家一起排行程、訂菜單", "fr": "Planifier les activités et les repas en famille"},
  hub: {"en": "See everyone’s plans on one screen", "zh-CN": "一块屏幕看全家人的日程", "zh-TW": "一個螢幕看全家人的行程", "fr": "L’agenda familial sur un seul écran"},
  supernori: {"en": "An AI assistant for household errands", "zh-CN": "帮全家处理日常琐事的 AI 助手", "zh-TW": "幫全家處理日常瑣事的 AI 助理", "fr": "Un assistant IA pour le quotidien"},
  bloome: {"en": "Bring AI agents into your team chat", "zh-CN": "把 AI 拉进群聊，和同事一起做事", "zh-TW": "把 AI 拉進群組，和同事一起做事", "fr": "Inviter des agents IA dans la discussion"},
  renoise: {"en": "Generate images and edit video by asking", "zh-CN": "用文字生成图片，逐个镜头改视频", "zh-TW": "用文字生成圖片，逐個鏡頭改影片", "fr": "Créer des images et monter des vidéos par écrit"},
  hi3d: {"en": "Create and edit 3D models with AI", "zh-CN": "用 AI 生成和编辑 3D 模型", "zh-TW": "用 AI 生成和編輯 3D 模型", "fr": "Créer et modifier des modèles 3D par IA"},
  zaohaowu: {"en": "Share designs and order custom figures", "zh-CN": "分享设计，定制实体潮玩", "zh-TW": "分享設計，訂製實體潮玩", "fr": "Partager ses créations et commander des figurines"},
  camera: {"en": "Turn a photo into a custom toy", "zh-CN": "拍下身边的小物件，做成专属手办", "zh-TW": "拍下身邊的小物件，做成專屬公仔", "fr": "Transformer une photo en figurine"},
  lessie: {"en": "Describe who you want to find", "zh-CN": "用一句话描述你想找的人", "zh-TW": "用一句話描述你想找的人", "fr": "Décrire la personne recherchée"},
  hicreator: {"en": "Find and work with creators worldwide", "zh-CN": "寻找海外创作者，洽谈合作", "zh-TW": "尋找海外創作者，洽談合作", "fr": "Trouver des créateurs et collaborer avec eux"},
  aibrary: {"en": "Listen to a book and ask questions", "zh-CN": "边听书边提问", "zh-TW": "邊聽書邊提問", "fr": "Poser des questions en écoutant un livre"},
  botlearn: {"en": "Courses that teach AI agents new skills", "zh-CN": "给 AI 智能体选课，学新技能", "zh-TW": "幫 AI 代理選課，學新技能", "fr": "Apprendre de nouvelles tâches aux agents IA"}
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

  document.querySelectorAll('a[data-product]').forEach(link => {
    link.setAttribute('aria-description',productNotes[link.dataset.product][lang]);
  });

  document.getElementById('langLabel').textContent = {en:'EN','zh-CN':'简','zh-TW':'繁',fr:'FR'}[lang];
  document.querySelector('.down').setAttribute('aria-label',T['read.on'][lang]);
  const labels = {
    '.index-nav':'menu', '.menu-toggle':'menu', '.hero-nav':'explore',
    '.editions':'mode', '.languages':'language', '.view-switch':'nav.portfolio',
    '[data-view="grid"]':'grid', '[data-view="list"]':'list', '.postage':'postmark'
  };
  Object.entries(labels).forEach(([selector,key]) => {
    document.querySelector(selector).setAttribute('aria-label',T[key][lang]);
  });
  document.querySelectorAll('.copy').forEach(button => {
    button.setAttribute('aria-label',T.copy[lang]+' '+button.parentElement.querySelector('.contact-address').textContent);
  });
  labelSky();
  updateLiveStrip();
  document.dispatchEvent(new Event('edition:language'));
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
const cityClock = document.querySelector('.mast-location');
const postage = document.querySelector('.postage');
const postalDate = new Intl.DateTimeFormat('sv-SE',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'});
const cities = [
  ['tag.timezone', timeZone],
  ['tag.sf', 'America/Los_Angeles'],
  ['tag.ny', 'America/New_York'],
  ['tag.london', 'Europe/London']
].map(([key,zone])=>({key, formatter:new Intl.DateTimeFormat('en-GB',{
  timeZone:zone, hour:'2-digit', minute:'2-digit', hourCycle:'h23'
})}));
let city = 0;

// Each half of the dial lasts twelve hours. The cover's theme is independent.
function updateLiveStrip(now = new Date()) {
  const lang = document.documentElement.lang;
  const time = cities[city].formatter.format(now);
  const [hour, minute] = time.split(":").map(Number);
  const clock = document.getElementById("local-time");
  clock.dateTime = time;
  clock.textContent = time;
  const current = T[cities[city].key][lang];
  const next = T[cities[(city+1)%cities.length].key][lang];
  const label = cityClock.querySelector('.clock-location span');
  label.dataset.i18n = cities[city].key;
  label.textContent = current;
  cityClock.title = T['clock.next'][lang] + (lang.startsWith('zh') ? '' : ' ') + next;
  cityClock.setAttribute('aria-label',`${current} ${time} · ${cityClock.title}`);

  const progress = ((hour + 6) % 12 + minute / 60) / 12;
  const mark = document.getElementById("orbit-mark");
  mark.classList.toggle("after-dark", hour < 6 || hour >= 18);
  mark.style.setProperty('--hour-angle', (180*progress)+'deg');
  document.getElementById("elapsed").setAttribute("stroke-dashoffset", 1 - progress);

  // Both the edition and the postmark use the date in Beijing.
  const issue = Math.max(1, Math.floor((now - FYI_EPOCH) / 86400000) + 1);
  const volume = (VOL_LABEL[lang] || VOL_LABEL.en)(issue);
  document.getElementById('postmark-day').textContent = postalDate.format(now).replaceAll('-','.');
  document.getElementById('postmark-number').textContent = 'Nº '+issue;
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
cityClock.addEventListener('click',()=>{
  city = (city+1)%cities.length;
  cityClock.classList.add('ready');
  updateLiveStrip();
  if(reducedMotion.matches) return;
  for(const el of cityClock.querySelectorAll('time,.clock-location span')) {
    el.animate?.([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],
      {duration:360,easing:'cubic-bezier(.2,.75,.2,1)'});
  }
});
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
  b.addEventListener("click", () => changeLanguage(b.dataset.lang)));

setLang(detectInitialLang());

// Fit the real title to the page, including when the preferred font finishes loading.
const mast = document.querySelector('.mast');
const title = document.querySelector('.nameplate');
const titleText = document.querySelector('.nameplate-text');
const bar = document.querySelector('.reading-bar');
const readingContent = document.getElementById('content');
const navLinks = [...document.querySelectorAll('.index-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let scheduled = 0;
let fitScheduled = 0;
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

const followRoute = createFlightPath();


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
  followRoute(readingProgress,bar.offsetHeight);
}
function requestFrame() { if(!scheduled) scheduled = requestAnimationFrame(updateFrame); }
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
  '.lede > p, .section-h, .city-route, .perspective, .plate, .tool, .contact-main > div'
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
  // Allow the longest illustration sequence to finish before clearing its trigger.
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
const crane = typeof createOrigami === 'function' ? createOrigami(sky,reducedMotion,finePointer) : null;
let requestedEdition = null;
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
// Keep the model open through the reveal so the new light lands on the
// same facets. A second tap changes the destination, never queues a replay.
function switchEdition(edition,fromCrane=false) {
  if(!requestedEdition && pageRoot.dataset.edition===edition) return;
  requestedEdition=edition;
  sky.classList.add('touched','switching');
  try { localStorage.setItem('aldrich-edition',edition); } catch {}
  if(turn) { turn.skipTransition(); return; }
  if(fromCrane && crane && !reducedMotion.matches && mastVisible) crane.reveal(changeLight);
  else changeLight();
}
function finishTurn() {
  turn=null;
  pageRoot.classList.remove('turning');
  sky.classList.remove('switching');
  if(requestedEdition && pageRoot.dataset.edition!==requestedEdition) setEdition(requestedEdition);
  requestedEdition=null;
  crane?.settle();
}
function changeLight() {
  if(!requestedEdition || turn) return;
  if(reducedMotion.matches || document.hidden || !mastVisible || !document.startViewTransition ||
      pageRoot.dataset.edition===requestedEdition) {
    finishTurn();
    return;
  }
  const box = orb.getBoundingClientRect();
  pageRoot.style.setProperty('--orb-x',(box.left + box.width / 2)+'px');
  pageRoot.style.setProperty('--orb-y',(box.top + box.height / 2)+'px');
  pageRoot.classList.add('turning');
  turn = document.startViewTransition(() => setEdition(requestedEdition));
  turn.finished.then(finishTurn,finishTurn);
}
sky.disabled=false;
sky.addEventListener('click',() => switchEdition((requestedEdition || pageRoot.dataset.edition)==='day' ? 'night' : 'day',true));
modes.forEach(button => button.addEventListener('click',() => switchEdition(button.dataset.edition)));
let savedEdition;
try { savedEdition = localStorage.getItem('aldrich-edition'); } catch {}
setEdition(savedEdition === 'night' ? 'night' : 'day');
pageRoot.classList.add('js');
reducedMotion.addEventListener('change',() => {
  if(!reducedMotion.matches) return;
  turn?.skipTransition();
  [sky, portfolio, postage, cityClock].forEach(element => element.getAnimations?.({subtree:true}).forEach(animation => animation.cancel()));
});

// Switch layouts in place, keeping the institution and role of every entry.
const portfolio = document.getElementById('portfolio');
const viewButtons = [...portfolio.querySelectorAll('[data-view]')];
const plates = [...portfolio.querySelectorAll('.plate')];

// One miniature per firm. The real entries supply its drawing, order, name
// and range. Only moving the slider or pressing the stamp navigates the page.
const wideMargin = matchMedia('(min-width: 961px) and (min-height: 620px)');
const twoDigits = n => String(n).padStart(2,'0');
const registers = [...portfolio.querySelectorAll('.firm-block')].map(makeRegister);

function makeRegister(firm) {
  const entries = [...firm.querySelectorAll('.plate')];
  firm.querySelectorAll('.pgrid').forEach(grid => {
    grid.previousElementSibling.dataset.count = twoDigits(grid.children.length);
  });
  const control = document.getElementById('register-template').content.firstElementChild.cloneNode(true);
  const button = control.querySelector('.locate');
  const ruler = control.querySelector('input');
  const stampFace = control.querySelector('.impression');
  const symbol = control.querySelector('.press');
  const ticks = control.querySelector('.ticks');
  const caption = control.querySelector('.register-name');
  const number = control.querySelector('.denomination');
  const head = firm.querySelector('.firm-head');
  head.append(control);
  ruler.max = entries.length - 1;
  control.style.setProperty('--length', Math.max(108,(entries.length - 1)*10 + 8) + 'px');
  entries.forEach((entry,i) => {
    ticks.append(document.createElement('i'));
    entry.addEventListener('pointerenter',e => {
      if(!wideMargin.matches || e.pointerType !== 'mouse' || e.buttons) return;
      // Crossing a row on the way back to the stamp should not turn every page.
      hover = setTimeout(()=>select(i),110);
    });
    entry.addEventListener('pointerleave',()=>clearTimeout(hover));
    entry.addEventListener('focusin',() => select(i));
  });
  let index = -1, hover, clearMark, animation;
  // Short notes roll into the company description. Longer ones use the
  // index so the hovered link never moves under the pointer.
  const note = control.querySelector('.product-note');
  const productName = note.querySelector('strong');
  const productCopy = note.querySelector('span');
  let currentProduct;
  const gloss = document.createElement('span');
  gloss.className = 'local-gloss';
  gloss.setAttribute('aria-hidden','true');
  function clearGloss() {
    firm.querySelector('.show-gloss')?.classList.remove('show-gloss');
    gloss.remove();
  }
  function showProduct(link) {
    if(currentProduct === link) return;
    currentProduct = link;
    clearGloss();
    note.classList.remove('visible');
    if(!link) return;
    const summary = link.closest('.desc').querySelector('[data-i18n]');
    if(summary){
      gloss.textContent = link.getAttribute('aria-description');
      summary.classList.add('show-gloss');
      summary.append(gloss);
      if(gloss.offsetHeight <= summary.offsetHeight+1 && gloss.scrollWidth <= summary.clientWidth+1) return;
      clearGloss();
    }
    note.classList.add('visible');
    productName.textContent = link.textContent.trim();
    productCopy.textContent = link.getAttribute('aria-description');
    if(!reducedMotion.matches) {
      note.getAnimations?.().forEach(a=>a.cancel());
      note.animate?.([{opacity:0,translate:'0 4px'},{opacity:1,translate:'0 0'}],
        {duration:180,easing:'ease-out'});
    }
  }
  function annotate(entry,i) {
    for(const link of entry.querySelectorAll('[data-product]')) {
      const reveal = () => {
        if(!wideMargin.matches) return;
        select(i);
        showProduct(link);
      };
      link.addEventListener('pointerenter',event => {
        if(event.pointerType === 'mouse' && !event.buttons && wideMargin.matches) {
          clearTimeout(hover);
          hover = setTimeout(reveal,95);
        }
      });
      link.addEventListener('pointerleave',()=>{
        clearTimeout(hover);
        if(!link.matches(':focus-visible')) showProduct(null);
      });
      link.addEventListener('focus',reveal);
      link.addEventListener('blur',()=>showProduct(null));
    }
  }
  entries.forEach(annotate);
  window.addEventListener('resize',()=>showProduct(null),{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape') showProduct(null);});
  document.addEventListener('cards:open',()=>{clearTimeout(hover); showProduct(null);});

  function select(i) {
    clearTimeout(hover);
    if(index === i) return;
    showProduct(null);
    const was = index;
    index = i;
    ruler.value = i;
    ticks.children[was]?.classList.remove('selected');
    ticks.children[i].classList.add('selected');
    number.textContent = twoDigits(plates.indexOf(entries[i])+1);
    symbol.replaceChildren(...Array.from(entries[i].querySelector('.ico svg').children,el=>el.cloneNode(true)));
    label();
    animation?.cancel();
    if(was < 0 || !wideMargin.matches || reducedMotion.matches) return;
    const side = i > was ? 1 : -1;
    animation = stampFace.animate?.([
      {transform:'translateY(4px) rotate('+(-6 + side*7)+'deg) scale(.945)',opacity:.62},
      {transform:'translateY(-2px) rotate('+(-6 - side*2)+'deg)',opacity:1},
      {}
    ],{duration:380,easing:'cubic-bezier(.22,.76,.25,1)'});
  }
  function label() {
    showProduct(null);
    const lang = document.documentElement.lang;
    const name = entries[index].querySelector('.nm').cloneNode(true);
    name.querySelector('.exit-note')?.remove();
    caption.textContent = name.textContent.trim();
    ruler.setAttribute('aria-label',T['portfolio.browse'][lang] + ' · ' + firm.querySelector('.firm-name').textContent);
    ruler.title = T['portfolio.browse'][lang];
    ruler.setAttribute('aria-valuetext',caption.textContent+' · '+(index+1)+' / '+entries.length);
    button.title = T['portfolio.find'][lang] + ' ' + caption.textContent;
    button.setAttribute('aria-label',button.title);
  }
  function locate() {
    const entry = entries[index];
    clearTimeout(clearMark);
    firm.querySelector('.at-mark')?.classList.remove('at-mark');
    entry.classList.add('at-mark');
    const box = entry.getBoundingClientRect();
    const top = bar.offsetHeight + 14;
    const boundary = firm.getBoundingClientRect();
    const pinned = parseFloat(getComputedStyle(head).top) || top;
    if(box.top < top || box.bottom > innerHeight - 14 || head.getBoundingClientRect().top < top) {
      // Leave room for the sticky byline even at the last row of a short firm.
      const desired = box.top - top - Math.max(0,(innerHeight-top-box.height)*.37);
      const last = boundary.bottom - head.offsetHeight - pinned;
      const first = firm.querySelector('.firm-entries').getBoundingClientRect().top - pinned;
      const distance = Math.max(first, Math.min(desired,last));
      window.scrollBy({top:distance,behavior:reducedMotion.matches?'instant':'smooth'});
    }
    clearMark = setTimeout(()=>entry.classList.remove('at-mark'),1550);
  }
  button.addEventListener('click',() => {
    locate();
    const entry = entries[index];
    const target = entry.querySelector('a') || entry.querySelector('.deck-open') || entry;
    if(target === entry) target.tabIndex = -1;
    target.focus({preventScroll:true});
  });
  ruler.addEventListener('input',()=>select(ruler.valueAsNumber));
  ruler.addEventListener('change',locate);
  // When reading with the wheel or keyboard, keep the index on a visible
  // row. Leave the reader's current choice alone while the ruler is active.
  if('IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(changes => {
      for(const change of changes) {
        if(change.isIntersecting) visible.add(change.target);
        else visible.delete(change.target);
      }
      if(!wideMargin.matches || !visible.size || visible.has(entries[index]) ||
         control.matches(':focus-within,:hover') || firm.querySelector('.at-mark')) return;
      const linked = entries.findIndex(item=>visible.has(item) && item.matches(':target'));
      select(linked === -1 ? entries.findIndex(item=>visible.has(item)) : linked);
    },{rootMargin:'-90px 0px -36px'});
    entries.forEach(entry=>observer.observe(entry));
  }
  function followLink() {
    const target = entries.findIndex(entry=>entry.matches(':target'));
    if(target !== -1) select(target);
  }
  window.addEventListener('hashchange',followLink);
  select(0);
  followLink();
  return {label};
}
document.addEventListener('edition:language',()=>registers.forEach(register=>register.label()));

// Touch screens have no hover. A tap plays the same gesture, while a
// vertical swipe is cancelled by the browser and never reaches pointerup.
let tappedPlate, tapTimer;
function clearTap() {
  tappedPlate?.classList.remove('tapping');
  tappedPlate = null;
  clearTimeout(tapTimer);
}
portfolio.addEventListener('pointerup',event => {
  if(event.pointerType !== 'touch' || !event.isPrimary) return;
  clearTap();
  tappedPlate = event.target.closest('.plate');
  if(!tappedPlate) return;
  tappedPlate.classList.add('tapping');
  tapTimer = setTimeout(clearTap,1050);
},{passive:true});

function selectView(view,animate) {
  clearTap();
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
// A tap or successful copy can interrupt the initial impression.
let impression = 0;
const postmark = postage.querySelector('.postmark');
let imprint;
function stamp(delay=0) {
  if(!delay) {
    postage.dispatchEvent(new Event('postage:imprint'));
    const angles = [-5,-14,-8,-12];
    postage.style.setProperty('--angle',angles[impression++ % angles.length]+'deg');
  }
  imprint?.cancel();
  if(reducedMotion.matches) return;
  imprint = postmark.animate?.([
    {opacity:0, transform:'scale(1.46) rotate(9deg)'},
    {offset:.38, opacity:1, transform:'scale(.94)'},
    {offset:.58, transform:'scale(1.035)'},
    {opacity:.9, transform:'scale(1)'}
  ],{duration:510,delay,fill:'backwards',easing:'ease-out'});
}
postage.addEventListener('click',()=>stamp());
let resetCopy;
document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click',async() => {
    const address = button.parentElement.querySelector('.contact-address');
    clearTimeout(resetCopy);
    document.querySelector('.copy.copied')?.classList.remove('copied');
    try {
      await navigator.clipboard.writeText(address.textContent);
      button.classList.add('copied');
      statusLine.dataset.i18n = 'copied';
      stamp();
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusLine.dataset.i18n = 'manual';
    }
    statusLine.textContent = T[statusLine.dataset.i18n][pageRoot.lang];
    resetCopy = setTimeout(() => {
      button.classList.remove('copied');
      delete statusLine.dataset.i18n;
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
createWorkbench(reducedMotion);
createMorningPaper(reducedMotion);
createNightSky(mast,reducedMotion,finePointer);
