// 作业三 · 文献库：按周次整理课程课件中出现的经典研究与必读文献
// 用途：用户勾选「附文献」时，按主题取相关文献附进回答；界面「查阅文献」面板也读这里。
// 说明：只含文献题录信息（作者/年份/题名/期刊/链接），不含原文 PDF。
//      原文请到学校图书馆或 DOI 链接获取。导出清单为 .md 文件，可自行另存到桌面。

window.REFERENCES = {
  W01: [
    { author: 'Fitts, P. M., & Jones, R. E.', year: 1951, title: 'An analysis of human-motor response in relation to some variables of aircraft design', venue: 'USAF Aerospace Medical Laboratory', note: '460 起飞行错误分析，工程心理学起点' },
    { author: 'Chapanis, A.', year: 1951, title: 'The design of controls and the control of design', venue: 'Human Factors', note: '形状编码与触觉辨识' },
    { author: 'Wickens, C. D., Hollands, J. G., Banbury, S., & Parasuraman, R.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.)', venue: 'Routledge', note: '课程核心教材，Ch.1 Introduction' },
  ],
  W02: [
    { author: 'Reason, J.', year: 1990, title: 'Human Error', venue: 'Cambridge University Press', note: '瑞士奶酪模型、人因差错分类' },
    { author: 'Wickens, C. D., et al.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.), Ch.2 Research Methods', venue: 'Routledge', note: '实验设计、绩效测量、效度' },
  ],
  'W03–04': [
    { author: 'Tanner, W. P., & Swets, J. A.', year: 1954, title: 'A decision-making theory of visual detection', venue: 'Psychological Review, 61, 401–409', note: '把 SDT 从工程引入心理学' },
    { author: 'Green, D. M., & Swets, J. A.', year: 1966, title: 'Signal Detection Theory and Psychophysics', venue: 'Wiley', note: '形式化 d′ 与 β 的统计体系' },
    { author: 'Wickens, C. D., et al.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.), Ch.3 Signal Detection', venue: 'Routledge', note: 'ROC、AUC、最优 β' },
  ],
  W05: [
    { author: 'Zheng, X. S., McConkie, G. W., & Tai, Y.-C.', year: 2003, title: 'Gaze time on different areas of interest during cell phone conversation while driving', venue: 'Proc. HFES 47th Annual Meeting, 1900–1903', note: '免提通话使后视镜注视下降约 60%' },
    { author: 'Horrey, W. J., Wickens, C. D., & Consalus, K. P.', year: 2006, title: 'Modeling drivers’ visual attention allocation while interacting with in-vehicle technologies', venue: 'Journal of Experimental Psychology: Applied, 12(2), 67–78', note: 'SEEV 预测与实测 r = .98' },
    { author: 'Simons, D. J., & Chabris, C. F.', year: 1999, title: 'Gorillas in our midst: Sustained inattentional blindness for dynamic events', venue: 'Perception, 28, 1059–1074', doi: '10.1068/p281059', note: '大猩猩实验，约一半被试没看见' },
    { author: 'Simons, D. J., & Levin, D. T.', year: 1998, title: 'Failure to detect changes to people during a real-world interaction', venue: 'Psychonomic Bulletin & Review, 5, 644–649', note: '换人实验，变化盲' },
    { author: 'Rensink, R. A., O’Regan, J. K., & Clark, J. J.', year: 1997, title: 'To see or not to see: The need for attention to perceive changes in scenes', venue: 'Psychological Science, 8, 368–373', note: '闪烁范式' },
    { author: 'Hyman, I. E., Boss, S. M., Wise, B. M., McKenzie, K. E., & Caggiano, J. M.', year: 2010, title: 'Did you see the unicycling clown? Inattentional blindness while walking and talking on a cell phone', venue: 'Applied Cognitive Psychology, 24, 597–607', note: '打电话者只有约四分之一看见小丑' },
    { author: 'Wickens, C. D., Hooey, B. L., Gore, B. F., Sebok, A., & Koenicke, C.', year: 2009, title: 'Modeling noticing and visual scanning', venue: 'Proc. HFES 53rd Annual Meeting', note: 'N-SEEV 模型' },
    { author: 'Itti, L., Koch, C., & Niebur, E.', year: 1998, title: 'A model of saliency-based visual attention for rapid scene analysis', venue: 'IEEE TPAMI, 20(11), 1254–1259', note: '显著性计算模型，对应 SEEV 的 S 项' },
    { author: 'Yantis, S., & Jonides, J.', year: 1984, title: 'Abrupt visual onsets and selective attention', venue: 'JEP: Human Perception and Performance, 10, 601–621', note: '突现捕获注意' },
    { author: 'Mack, A., & Rock, I.', year: 1998, title: 'Inattentional Blindness', venue: 'MIT Press', note: '非注意盲的经典著作' },
  ],
  W06: [
    { author: 'Treisman, A. M., & Gelade, G.', year: 1980, title: 'A feature-integration theory of attention', venue: 'Cognitive Psychology, 12, 97–136', note: '特征整合论，联合特征需串行搜索' },
    { author: 'Posner, M. I., & Petersen, S. E.', year: 1990, title: 'The attention system of the human brain', venue: 'Annual Review of Neuroscience, 13, 25–42', note: '外周线索与注意定向' },
    { author: 'Wickens, C. D.', year: 2002, title: 'Multiple resources and performance prediction', venue: 'Theoretical Issues in Ergonomics Science, 3, 159–177', note: '多资源理论四维模型' },
    { author: 'Wickens, C. D., et al.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.), Ch.3 & Ch.10', venue: 'Routledge', note: '搜索、工作负荷与资源' },
  ],
  W07: [
    { author: 'Cleveland, W. S., & McGill, R.', year: 1984, title: 'Graphical perception: Theory, experimentation, and application to the development of graphical methods', venue: 'JASA, 79, 531–554', note: '图形感知等级' },
    { author: 'Getty, D. J., & Green, B. A.', year: 2007, title: 'Stereo imaging improves mammography interpretive performance', venue: 'Academic Radiology, 14, 1116–1126', note: '立体显示同时降低误报与漏报' },
    { author: 'Vicente, K. J.', year: 1999, title: 'Cognitive Work Analysis', venue: 'Erlbaum', note: '生态界面设计 EID 的基础' },
  ],
  W08: [
    { author: 'Endsley, M. R.', year: 1995, title: 'Toward a theory of situation awareness in dynamic systems', venue: 'Human Factors, 37, 32–64', note: 'SA 三层模型' },
    { author: 'Jones, D. R., & Wickens, C. D.', year: 2008, title: 'Spatial displays: The map and the path', venue: 'Human Factors, 50, 662–674', note: '地图朝向与导航' },
    { author: 'Wickens, C. D., et al.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.), Ch.5 Spatial Displays', venue: 'Routledge', note: '参照系、地图与态势感知' },
  ],
  W09: [
    { author: 'Miller, G. A.', year: 1956, title: 'The magical number seven, plus or minus two', venue: 'Psychological Review, 63, 81–97', doi: '10.1037/h0043158', note: '7±2 的原始论文，组块概念' },
    { author: 'Baddeley, A. D., & Hitch, G. J.', year: 1974, title: 'Working memory', venue: 'The Psychology of Learning and Motivation, Vol. 8, 47–89', note: '多成分模型' },
    { author: 'Cowan, N.', year: 2001, title: 'The magical number 4 in short-term memory', venue: 'Behavioral and Brain Sciences, 24, 87–114', note: '4±1 核心容量' },
    { author: 'Cowan, N.', year: 2010, title: 'The magical mystery four', venue: 'Current Directions in Psychological Science, 19, 51–57', note: '容量有限的综述' },
    { author: 'Chase, W. G., & Simon, H. A.', year: 1973, title: 'Perception in chess', venue: 'Cognitive Psychology, 4, 55–81', note: '象棋大师的组块优势' },
    { author: 'Chen, Z., & Cowan, N.', year: 2009, title: 'Core verbal working-memory capacity', venue: 'QJEP, 62, 1420–1429', note: '发音抑制下约 3 个组块' },
    { author: 'Kiger, J. I.', year: 1984, title: 'The depth/breadth trade-off in the design of menu-driven user interfaces', venue: 'IJMS, 20, 201–213', note: '宽浅菜单优于深菜单，反驳「七项神话」' },
    { author: 'Roediger, H. L., & Karpicke, J. D.', year: 2006, title: 'Test-enhanced learning', venue: 'Psychological Science, 17, 249–255', note: '检索练习' },
    { author: 'Cepeda, N. J., et al.', year: 2006, title: 'Distributed practice in verbal recall tasks', venue: 'Psychological Bulletin, 132, 354–380', note: '间隔重复' },
    { author: 'Clark, A., & Chalmers, D.', year: 1998, title: 'The extended mind', venue: 'Analysis, 58, 7–19', note: '延展心智，体外工作记忆' },
  ],
  W10: [
    { author: 'Hart, S. G., & Staveland, L. E.', year: 1988, title: 'Development of NASA-TLX', venue: 'Advances in Psychology, 52, 139–183', note: 'NASA-TLX 原始文献' },
    { author: 'Hart, S. G.', year: 2006, title: 'NASA-TLX: 20 years later', venue: 'Proc. HFES, 50, 904–908', note: 'Raw-TLX 简化版' },
    { author: 'Wickens, C. D.', year: 2002, title: 'Multiple resources and performance prediction', venue: 'Theoretical Issues in Ergonomics Science, 3, 159–177', note: '四维资源与冲突计算' },
    { author: 'Wickens, C. D.', year: 2008, title: 'Multiple resources and mental workload', venue: 'Human Factors, 50, 449–455', note: '负荷红线' },
    { author: 'Strayer, D. L., & Johnston, W. A.', year: 2001, title: 'Driven to distraction', venue: 'Psychological Science, 12, 462–466', note: '手持与免提电话都漏看红灯，广播不会' },
    { author: 'Yeh, Y.-Y., & Wickens, C. D.', year: 1988, title: 'Dissociation of performance and subjective measures of workload', venue: 'Human Factors, 30, 111–120', note: '负荷与绩效解离' },
    { author: 'Altmann, E. M., & Trafton, J. G.', year: 2004, title: 'Task interruption: Resumption lag and the role of cues', venue: 'Proc. CogSci 26', note: '恢复滞后约 3.8 秒' },
    { author: 'Westbrook, J. I., et al.', year: 2010, title: 'Association of interruptions with medication administration errors', venue: 'Archives of Internal Medicine, 170, 683–690', note: '每次打断程序性失误 +12.1%' },
    { author: 'Cvach, M.', year: 2012, title: 'Monitor alarm fatigue: An integrative review', venue: 'Biomed Instrum Technol, 46, 268–277', note: '80–99% 监护报警为假报警' },
    { author: 'Young, M. S., & Stanton, N. A.', year: 2002, title: 'Malleable attentional resources theory', venue: 'Human Factors, 44, 365–375', note: '欠载与走神漏检' },
  ],
};

// 联网核对补充的文献：课程课件之外、与主题高度相关的经典研究（DOI 已核对）
window.ONLINE_REFS = {
  'W03–04': [
    { author: 'Tanner, W. P., & Swets, J. A.', year: 1954, title: 'A decision-making theory of visual detection', venue: 'Psychological Review, 61, 401–409', doi: '10.1037/h0058700', note: '信号检测论奠基论文，把雷达工程方法引入心理学' },
    { author: 'Anderson, N. D.', year: 2015, title: 'Teaching signal detection theory with pseudoscience', venue: 'Frontiers in Psychology, 6, 762', doi: '10.3389/fpsyg.2015.00762', note: '用伪科学案例讲解 d′ 与判断标准，教学向' },
  ],
  W05: [
    { author: 'Horrey, W. J., Wickens, C. D., & Consalus, K. P.', year: 2006, title: 'Modeling drivers’ visual attention allocation while interacting with in-vehicle technologies', venue: 'Journal of Experimental Psychology: Applied, 12(2), 67–78', doi: '10.1037/1076-898X.12.2.67', note: 'SEEV 模型解释约 95% 的注视分配变异' },
    { author: 'Most, S. B., Scholl, B. J., Clifford, E. R., & Simons, D. J.', year: 2005, title: 'What you see is what you set: Sustained inattentional blindness and the capture of awareness', venue: 'Psychological Review, 112(1), 217–242', doi: '10.1037/0033-295X.112.1.217', note: '注意定势如何决定看到什么，非注意盲综述' },
    { author: 'Steelman-Allen, K. S., McCarley, J. S., Wickens, C. D., Sebok, A., & Bzostek, J.', year: 2009, title: 'N-SEEV: A computational model of attention and noticing', venue: 'Proc. HFES 53rd Annual Meeting, 774–778', doi: '10.1177/154193120905301203', note: 'N-SEEV 模型，从「看哪里」到「有没有注意到」' },
  ],
  W06: [
    { author: 'Treisman, A. M., & Gelade, G.', year: 1980, title: 'A feature-integration theory of attention', venue: 'Cognitive Psychology, 12(1), 97–136', doi: '10.1016/0010-0285(80)90005-5', note: '特征整合论，解释联合搜索为何更慢' },
    { author: 'Wolfe, J. M.', year: 1994, title: 'Guided search 2.0: A revised model of visual search', venue: 'Psychonomic Bulletin & Review, 1(2), 202–238', doi: '10.3758/BF03200774', note: '引导搜索模型' },
  ],
  W08: [
    { author: 'Endsley, M. R.', year: 1995, title: 'Toward a theory of situation awareness in dynamic systems', venue: 'Human Factors, 37(1), 32–64', doi: '10.1518/001872095779049543', note: '态势感知三层模型的经典论文' },
    { author: 'Endsley, M. R.', year: 1995, title: 'Measurement of situation awareness in dynamic systems', venue: 'Human Factors, 37(1), 65–84', doi: '10.1518/001872095779049499', note: 'SAGAT 测量方法' },
  ],
  W09: [
    { author: 'Cowan, N.', year: 2001, title: 'The magical number 4 in short-term memory: A reconsideration of mental storage capacity', venue: 'Behavioral and Brain Sciences, 24(1), 87–114', doi: '10.1017/S0140525X01003922', note: '4±1 容量的经典论证' },
    { author: 'Baddeley, A. D.', year: 2000, title: 'The episodic buffer: A new component of working memory?', venue: 'Trends in Cognitive Sciences, 4(11), 417–423', doi: '10.1016/S1364-6613(00)01538-2', note: '工作记忆第四成分情景缓冲器' },
    { author: 'Baddeley, A. D.', year: 2012, title: 'Working memory: Theories, models, and controversies', venue: 'Annual Review of Psychology, 63, 1–29', doi: '10.1146/annurev-psych-120710-100422', note: '工作记忆理论综述' },
  ],
  W10: [
    { author: 'Hart, S. G., & Staveland, L. E.', year: 1988, title: 'Development of NASA-TLX (Task Load Index): Results of empirical and theoretical research', venue: 'Advances in Psychology, 52, 139–183', doi: '10.1016/S0166-4115(08)62386-9', note: 'NASA-TLX 六维量表原始文献' },
    { author: 'Wickens, C. D.', year: 2002, title: 'Multiple resources and performance prediction', venue: 'Theoretical Issues in Ergonomics Science, 3(2), 159–177', doi: '10.1080/14639220210123806', note: '四维多资源模型' },
    { author: 'Wickens, C. D.', year: 2008, title: 'Multiple resources and mental workload', venue: 'Human Factors, 50(3), 449–455', doi: '10.1518/001872008X288394', note: '多资源理论与工作负荷的关系' },
  ],
};

// 通用兜底文献：问题无法归入具体周次时也要能给出文献（课程教材 + 权威综述）
window.GENERAL_REFS = [
  { author: 'Wickens, C. D., Hollands, J. G., Banbury, S., & Parasuraman, R.', year: 2021, title: 'Engineering Psychology and Human Performance (5th ed.)', venue: 'Routledge', note: '课程核心教材，覆盖注意、知觉、记忆、负荷' },
  { author: 'Wickens, C. D., McCarley, J. S., & Gutzwiller, R. S.', year: 2022, title: 'Applied Attention Theory (2nd ed.)', venue: 'CRC Press', doi: '10.1201/9781003081579', note: '注意理论的应用综述' },
  { author: 'Salvendy, G.', year: 2012, title: 'Handbook of Human Factors and Ergonomics (3rd ed.)', venue: 'Wiley', note: '人因工程百科全书式参考' },
];

// DOI 链接：有 doi 字段的可以点开，其余给出可用的检索地址
window.refUrl = function (ref) {
  if (ref.doi) return 'https://doi.org/' + ref.doi;
  return 'https://scholar.google.com/scholar?q=' + encodeURIComponent(ref.author + ' ' + ref.year + ' ' + ref.title);
};

// 按周次取文献：课程课件文献 + 联网核对的补充文献
window.getRefs = function (week) {
  const course = window.REFERENCES[week] || [];
  const online = (window.ONLINE_REFS && window.ONLINE_REFS[week]) || [];
  return course.concat(online);
};

// 按问题取文献：命中周次就取该周，没命中就给通用兜底，保证每个问题都有文献
window.getRefsForQuestion = function (weeks) {
  const list = [];
  (weeks || []).forEach((w) => window.getRefs(w).forEach((r) => { if (list.indexOf(r) === -1) list.push(r); }));
  if (!list.length) return (window.GENERAL_REFS || []).slice();
  return list.slice(0, 8);   // 最多 8 条，避免回答被文献淹没
};

// 全部文献按周次拼成 Markdown，供导出
window.exportRefsMarkdown = function (weeks) {
  const keys = weeks && weeks.length ? weeks : Object.keys(window.REFERENCES);
  const lines = ['# 工程心理学课程文献清单', '', '> 由「小注」学习助手导出，题录来自课程课件与联网核对的经典研究。原文请到学校图书馆或 DOI 链接获取。', ''];
  for (const k of keys) {
    const list = window.getRefs(k);
    if (!list || !list.length) continue;
    lines.push('## ' + k, '');
    for (const r of list) {
      const link = window.refUrl(r);
      lines.push('- ' + r.author + ' (' + r.year + '). ' + r.title + '. *' + r.venue + '*.' + (r.note ? ' ' + r.note : ''));
      lines.push('  - 链接：' + link);
    }
    lines.push('');
  }
  return lines.join('\n');
};
