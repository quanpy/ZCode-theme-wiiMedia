(() => {
  const SKINS = [
    { id: "summer-pine", name: "夏林清风", tag: "浅色 · 鼠尾草绿", mode: "light", sw: "linear-gradient(135deg,#E2ECDF 48%,#2D5E44 52%)" },
    { id: "dawn-lime", name: "晨雾青柠", tag: "渐变 · 清晨柔光", mode: "light", sw: "linear-gradient(135deg,#FAFDF9 0%,#CFE8D6 55%,#276649 100%)" },
    { id: "dusk-blush", name: "暮云微醺", tag: "渐变 · 暖霞柔雾", mode: "light", sw: "linear-gradient(135deg,#FCF9F5 0%,#DFD7F2 55%,#635299 100%)" },
    { id: "mist-blue", name: "云雾海蓝", tag: "浅色 · 澄澈雾蓝", mode: "light", sw: "linear-gradient(135deg,#EAEFF6 48%,#345FA3 52%)" },
    { id: "warm-paper", name: "暖沙宣纸", tag: "浅色 · 古籍纸感", mode: "light", sw: "linear-gradient(135deg,#FDF6E3 48%,#216EA8 52%)" },
    { id: "pine-ink", name: "松石墨青", tag: "深色 · O包定制", mode: "dark", sw: "linear-gradient(135deg,#002B36 48%,#2AA198 52%)" },
    { id: "nord-night", name: "北欧极夜", tag: "深色 · 冰川灰蓝", mode: "dark", sw: "linear-gradient(135deg,#2E3440 48%,#88C0D0 52%)" },
    { id: "jade-night", name: "松烟墨玉", tag: "深色 · 温润墨绿", mode: "dark", sw: "linear-gradient(135deg,#0D1310 48%,#2E9E6F 52%)" },
    { id: "pro-gold", name: "黑金流光", tag: "深色 · 曜石琥珀", mode: "dark", sw: "linear-gradient(135deg,#0B0E14 48%,#D09E56 52%)" },
    { id: "stock", name: "官方默认", tag: "跟随系统深浅", mode: "auto", sw: "linear-gradient(135deg,#F0F0F0 48%,#202020 52%)" },
  ];

  const FONTS = [
    { id: "vivo", name: "定制圆黑" },
    { id: "source", name: "思源黑体" },
    { id: "serif", name: "书卷雅宋" },
    { id: "native", name: "系统默认" },
  ];

  // 4 套「阴阳师 · 雪御前 × 松石墨青」限定原画意境 + 10 款奇思妙想原创插画
  const YUKI_SNOWFLAKES_SVG =
    '<svg viewBox="0 0 1200 720" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">' +
    '<circle cx="165" cy="110" r="2.5" fill="#58D5C9" opacity="0.55"/>' +
    '<circle cx="1020" cy="95" r="2.8" fill="#58D5C9" opacity="0.6"/>' +
    '<circle cx="885" cy="220" r="2" fill="#E8F4F2" opacity="0.5"/>' +
    '<circle cx="310" cy="245" r="1.8" fill="#E8F4F2" opacity="0.45"/>' +
    '<circle cx="1090" cy="330" r="2.4" fill="#D95F6B" opacity="0.52"/>' +
    "</svg>";

  const ILLUSTRATIONS = [
    {
      id: "yuki-frost",
      name: "雪御前 · 寒潭凛雪",
      tag: "限定 · 暗夜融雾",
      photoThumb: "var(--zc-yuki-night)",
      scene:
        '<div class="zc-yuki-canvas" data-yuki="frost">' +
        '<div class="zc-yuki-layer is-night"></div>' +
        '<div class="zc-yuki-mask"></div>' +
        YUKI_SNOWFLAKES_SVG +
        "</div>",
      buddy: `<svg viewBox="0 0 90 60">
        <g transform="translate(48,30)">
          <polygon points="0,-20 5,-6 20,0 5,6 0,20 -5,6 -20,0 -5,-6" fill="rgba(88,213,201,0.32)" stroke="#58D5C9" stroke-width="1.4"/>
          <polygon points="0,-13 9,-9 13,0 9,9 0,13 -9,9 -13,0 -9,-9" fill="none" stroke="#EAE2D3" stroke-width="1" opacity="0.72"/>
          <circle cx="0" cy="0" r="3.5" fill="#EAE2D3"/>
        </g>
      </svg>`,
    },
    {
      id: "yuki-crimson",
      name: "雪御前 · 绯雪青瓷",
      tag: "限定 · 晴雪绯衣",
      photoThumb: "var(--zc-yuki-snow)",
      scene:
        '<div class="zc-yuki-canvas" data-yuki="crimson">' +
        '<div class="zc-yuki-layer is-snow"></div>' +
        '<div class="zc-yuki-mask"></div>' +
        YUKI_SNOWFLAKES_SVG +
        "</div>",
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M22 46 Q46 18 74 46 Z" fill="rgba(7,54,66,0.92)" stroke="#58D5C9" stroke-width="1.3"/>
        <circle cx="48" cy="30" r="8" fill="#D95F6B" opacity="0.88"/>
        <circle cx="48" cy="30" r="3" fill="#FCE592"/>
        <circle cx="30" cy="20" r="2.5" fill="#EAE2D3" opacity="0.8"/>
      </svg>`,
    },
    {
      id: "yuki-mirror",
      name: "雪御前 · 双生冰镜",
      tag: "限定 · 昼夜双图",
      photoThumb: "var(--zc-yuki-night)",
      scene:
        '<div class="zc-yuki-canvas" data-yuki="mirror">' +
        '<div class="zc-yuki-layer is-night"></div>' +
        '<div class="zc-yuki-mask"></div>' +
        '<div class="zc-yuki-round-window"></div>' +
        YUKI_SNOWFLAKES_SVG +
        "</div>",
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M44 34 C30 14, 18 22, 28 38 C20 44, 32 50, 44 38 Z" fill="rgba(88,213,201,0.65)" stroke="#EAE2D3" stroke-width="1.1"/>
        <path d="M46 34 C60 14, 72 22, 62 38 C70 44, 58 50, 46 38 Z" fill="rgba(217,95,107,0.68)" stroke="#EAE2D3" stroke-width="1.1"/>
        <circle cx="45" cy="16" r="3" fill="#EAE2D3"/>
      </svg>`,
    },
    {
      id: "yuki-scroll",
      name: "雪御前 · 霜刃浮世",
      tag: "限定 · 右侧画轴",
      photoThumb: "var(--zc-yuki-snow)",
      scene:
        '<div class="zc-yuki-canvas" data-yuki="scroll">' +
        '<div class="zc-yuki-layer is-snow"></div>' +
        '<div class="zc-yuki-mask"></div>' +
        "</div>",
      buddy: `<svg viewBox="0 0 90 60">
        <line x1="18" y1="48" x2="74" y2="14" stroke="#EAE2D3" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="34" cy="38" rx="6" ry="11" fill="#073642" stroke="#E5C687" stroke-width="1.4" transform="rotate(-31 34 38)"/>
        <circle cx="66" cy="12" r="2.5" fill="#58D5C9"/>
      </svg>`,
    },
    {
      id: "sky-whale",
      name: "云海巡游鲸",
      tag: "奇幻 · 星环流云",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="zcWhaleBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--zc-art-1)" stop-opacity="0.48"/><stop offset="100%" stop-color="var(--zc-art-2)" stop-opacity="0.14"/></linearGradient>
        </defs>
        <circle cx="960" cy="145" r="76" fill="var(--zc-art-glow)" opacity="0.28"/>
        <ellipse cx="960" cy="145" rx="134" ry="28" fill="none" stroke="var(--zc-art-1)" stroke-width="1.6" opacity="0.42" transform="rotate(-15 960 145)"/>
        <path d="M0 580 Q240 500 500 560 T980 530 T1200 565 L1200 720 L0 720 Z" fill="var(--zc-art-3)" opacity="0.62"/>
        <path d="M0 632 Q320 560 640 618 T1200 600 L1200 720 L0 720 Z" fill="var(--zc-art-1)" opacity="0.28"/>
        <g transform="translate(710,350) rotate(-7)">
          <path d="M24 82 C84 12, 226 6, 310 66 C355 98, 392 80, 428 42 C420 86, 394 114, 432 136 C386 132, 354 114, 308 122 C218 140, 96 132, 24 82 Z" fill="url(#zcWhaleBody)" stroke="var(--zc-art-2)" stroke-width="1.6" stroke-opacity="0.45"/>
          <path d="M174 30 L183 -2 L197 -2 L205 30 Z" fill="var(--zc-art-2)" opacity="0.52"/>
          <circle cx="190" cy="-9" r="9" fill="var(--zc-art-glow)" opacity="0.88"/>
          <circle cx="78" cy="74" r="3.8" fill="var(--zc-art-glow)"/>
        </g>
        <circle cx="220" cy="185" r="4" fill="var(--zc-art-glow)" opacity="0.65"/>
        <circle cx="310" cy="128" r="2.5" fill="var(--zc-art-2)" opacity="0.45"/>
        <circle cx="1065" cy="300" r="4.5" fill="var(--zc-art-glow)" opacity="0.6"/>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M10 37 C26 14, 58 14, 73 32 C80 40, 85 32, 89 23 C87 36, 82 43, 88 49 C78 47, 73 41, 64 44 C44 50, 21 47, 10 37 Z" fill="var(--zc-art-1)" fill-opacity="0.68" stroke="var(--zc-art-2)" stroke-width="1.5"/>
        <circle cx="25" cy="34" r="2.3" fill="var(--color-foreground)"/>
        <circle cx="18" cy="14" r="3.2" fill="var(--zc-art-glow)" opacity="0.92"/>
        <circle cx="28" cy="8" r="2" fill="var(--zc-art-2)" opacity="0.6"/>
      </svg>`,
    },
    {
      id: "escher-isles",
      name: "浮空几何迷城",
      tag: "超现实 · 错视浮岛",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <circle cx="215" cy="165" r="58" fill="var(--zc-art-glow)" opacity="0.26"/>
        <g transform="translate(110,355)" opacity="0.78">
          <polygon points="105,0 210,54 105,108 0,54" fill="var(--zc-art-3)"/>
          <polygon points="0,54 105,108 105,245 0,191" fill="var(--zc-art-1)" opacity="0.56"/>
          <polygon points="210,54 105,108 105,245 210,191" fill="var(--zc-art-2)" opacity="0.42"/>
          <path d="M76 88 L76 28 A29 29 0 0 1 134 28 L134 88 Z" fill="var(--color-background)"/>
        </g>
        <g transform="translate(865,295)" opacity="0.82">
          <polygon points="115,24 230,82 115,140 0,82" fill="var(--zc-art-3)"/>
          <polygon points="0,82 115,140 115,295 0,237" fill="var(--zc-art-1)" opacity="0.52"/>
          <polygon points="230,82 115,140 115,295 230,237" fill="var(--zc-art-2)" opacity="0.38"/>
          <circle cx="115" cy="-12" r="34" fill="none" stroke="var(--zc-art-2)" stroke-width="1.8" opacity="0.62"/>
          <ellipse cx="115" cy="-12" rx="52" ry="14" fill="none" stroke="var(--zc-art-1)" stroke-width="1.3" opacity="0.5" transform="rotate(25 115 -12)"/>
          <circle cx="115" cy="-12" r="7.5" fill="var(--zc-art-glow)"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <polygon points="45,14 76,30 45,46 14,30" fill="var(--zc-art-3)" stroke="var(--zc-art-2)" stroke-width="1.2"/>
        <polygon points="14,30 45,46 45,58 14,42" fill="var(--zc-art-1)" opacity="0.72"/>
        <polygon points="76,30 45,46 45,58 76,42" fill="var(--zc-art-2)" opacity="0.55"/>
        <circle cx="45" cy="9" r="6" fill="var(--zc-art-glow)"/>
      </svg>`,
    },
    {
      id: "clockwork-flora",
      name: "发条温室花园",
      tag: "机械 · 星轨奇花",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(175,535)" opacity="0.58">
          <circle cx="0" cy="0" r="118" fill="none" stroke="var(--zc-art-2)" stroke-width="2.2" stroke-dasharray="12 9"/>
          <circle cx="0" cy="0" r="76" fill="var(--zc-art-3)" opacity="0.52"/>
        </g>
        <g transform="translate(985,515)" opacity="0.74">
          <circle cx="0" cy="0" r="138" fill="none" stroke="var(--zc-art-1)" stroke-width="2.2" stroke-dasharray="14 8"/>
          <path d="M0 120 Q-14 14 -60 -62 Q8 -26 0 120" fill="var(--zc-art-1)" opacity="0.65"/>
          <path d="M0 120 Q26 0 78 -74 Q8 -20 0 120" fill="var(--zc-art-2)" opacity="0.52"/>
          <circle cx="-60" cy="-66" r="18" fill="var(--zc-art-glow)" opacity="0.78"/>
          <circle cx="78" cy="-78" r="24" fill="var(--zc-art-1)" opacity="0.62"/>
          <circle cx="78" cy="-78" r="9" fill="var(--zc-art-glow)"/>
        </g>
        <path d="M0 648 Q600 585 1200 655 L1200 720 L0 720 Z" fill="var(--zc-art-3)" opacity="0.58"/>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <circle cx="48" cy="38" r="16" fill="none" stroke="var(--zc-art-2)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="M48 53 Q31 28 23 13 Q46 22 48 53" fill="var(--zc-art-1)" opacity="0.82"/>
        <path d="M48 53 Q63 26 73 15 Q52 24 48 53" fill="var(--zc-art-2)" opacity="0.65"/>
        <circle cx="23" cy="12" r="5" fill="var(--zc-art-glow)"/>
      </svg>`,
    },
    {
      id: "origami-fleet",
      name: "星河折纸船",
      tag: "纸艺 · 提灯星浪",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <path d="M965 105 A62 62 0 1 1 912 195 A48 48 0 1 0 965 105 Z" fill="var(--zc-art-glow)" opacity="0.62"/>
        <path d="M0 545 Q300 478 600 532 T1200 505 L1200 720 L0 720 Z" fill="var(--zc-art-3)" opacity="0.55"/>
        <path d="M0 598 Q340 538 690 592 T1200 572 L1200 720 L0 720 Z" fill="var(--zc-art-1)" opacity="0.36"/>
        <path d="M0 648 Q400 605 800 648 T1200 635 L1200 720 L0 720 Z" fill="var(--zc-art-2)" opacity="0.26"/>
        <g transform="translate(835,518)">
          <polygon points="0,38 60,0 70,38" fill="var(--color-card)" opacity="0.92"/>
          <polygon points="60,0 110,38 70,38" fill="var(--zc-art-3)"/>
          <polygon points="-16,38 128,38 98,58 14,58" fill="var(--zc-art-2)" opacity="0.72"/>
          <circle cx="62" cy="27" r="6.5" fill="var(--zc-art-glow)"/>
        </g>
        <g transform="translate(225,555) scale(0.72)">
          <polygon points="0,38 60,0 70,38" fill="var(--color-card)" opacity="0.85"/>
          <polygon points="-16,38 128,38 98,58 14,58" fill="var(--zc-art-1)" opacity="0.75"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <polygon points="22,38 48,11 54,38" fill="var(--color-card)" stroke="var(--zc-art-2)" stroke-width="1.2"/>
        <polygon points="48,11 72,38 54,38" fill="var(--zc-art-3)" stroke="var(--zc-art-2)" stroke-width="1.2"/>
        <polygon points="12,38 80,38 66,50 26,50" fill="var(--zc-art-2)" opacity="0.76"/>
        <circle cx="48" cy="28" r="4.5" fill="var(--zc-art-glow)"/>
      </svg>`,
    },
    {
      id: "cat-observatory",
      name: "云端猫爪天文台",
      tag: "治愈 · 弯月钓星",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(905,155)">
          <path d="M52 0 A110 110 0 1 1 -46 175 A88 88 0 1 0 52 0 Z" fill="var(--zc-art-glow)" opacity="0.54"/>
          <circle cx="16" cy="94" r="18" fill="var(--zc-art-2)" opacity="0.84"/>
          <circle cx="16" cy="68" r="13" fill="var(--zc-art-2)" opacity="0.84"/>
          <polygon points="5,59 9,46 17,57" fill="var(--zc-art-2)"/>
          <polygon points="16,57 24,46 27,59" fill="var(--zc-art-2)"/>
          <line x1="26" y1="73" x2="96" y2="38" stroke="var(--zc-art-2)" stroke-width="1.8"/>
          <line x1="96" y1="38" x2="96" y2="122" stroke="var(--zc-art-1)" stroke-width="1.2" stroke-dasharray="4 4"/>
          <circle cx="96" cy="128" r="8" fill="var(--zc-art-glow)"/>
        </g>
        <circle cx="210" cy="240" r="36" fill="var(--zc-art-1)" opacity="0.36"/>
        <ellipse cx="210" cy="240" rx="64" ry="14" fill="none" stroke="var(--zc-art-2)" stroke-width="1.6" opacity="0.48" transform="rotate(20 210 240)"/>
        <path d="M0 622 Q320 562 620 618 T1200 595 L1200 720 L0 720 Z" fill="var(--zc-art-3)" opacity="0.62"/>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M24 52 C24 31, 62 31, 62 52 Z" fill="var(--zc-art-2)" opacity="0.88"/>
        <polygon points="27,38 24,21 37,33" fill="var(--zc-art-2)"/>
        <polygon points="59,38 62,21 49,33" fill="var(--zc-art-2)"/>
        <circle cx="36" cy="41" r="2.6" fill="var(--zc-art-glow)"/>
        <circle cx="50" cy="41" r="2.6" fill="var(--zc-art-glow)"/>
        <path d="M62 49 Q79 44 76 29" fill="none" stroke="var(--zc-art-2)" stroke-width="3.6" stroke-linecap="round"/>
      </svg>`,
    },
    {
      id: "jelly-woods",
      name: "深海发光水母林",
      tag: "梦境 · 森海流光",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(945,220)" opacity="0.76">
          <path d="M-76 46 C-76 -34, 76 -34, 76 46 Q38 32 0 46 Q-38 60 -76 46 Z" fill="var(--zc-art-1)" opacity="0.52" stroke="var(--zc-art-2)" stroke-width="1.6"/>
          <path d="M-36 48 Q-48 128 -26 195" fill="none" stroke="var(--zc-art-1)" stroke-width="2" opacity="0.62"/>
          <path d="M0 48 Q16 142 -6 220" fill="none" stroke="var(--zc-art-glow)" stroke-width="1.8" opacity="0.72"/>
          <path d="M34 48 Q50 124 28 188" fill="none" stroke="var(--zc-art-2)" stroke-width="1.8" opacity="0.56"/>
        </g>
        <g transform="translate(205,315) scale(0.76)" opacity="0.66">
          <path d="M-72 46 C-72 -30, 72 -30, 72 46 Z" fill="var(--zc-art-2)" opacity="0.42"/>
          <path d="M-26 46 Q-38 126 -16 182" fill="none" stroke="var(--zc-art-1)" stroke-width="2.2"/>
          <path d="M24 46 Q38 126 16 188" fill="none" stroke="var(--zc-art-glow)" stroke-width="2"/>
        </g>
        <circle cx="860" cy="150" r="5" fill="var(--zc-art-glow)" opacity="0.65"/>
        <circle cx="285" cy="220" r="4" fill="var(--zc-art-1)" opacity="0.58"/>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M22 30 C22 6, 68 6, 68 30 Q52 24 45 30 Q36 35 22 30 Z" fill="var(--zc-art-1)" fill-opacity="0.66" stroke="var(--zc-art-2)" stroke-width="1.4"/>
        <path d="M34 31 Q30 46 36 56" fill="none" stroke="var(--zc-art-2)" stroke-width="1.5"/>
        <path d="M46 31 Q50 47 44 58" fill="none" stroke="var(--zc-art-glow)" stroke-width="1.7"/>
        <path d="M57 30 Q62 45 56 54" fill="none" stroke="var(--zc-art-1)" stroke-width="1.5"/>
      </svg>`,
    },
    {
      id: "sea-express",
      name: "水上旷野列车",
      tag: "电影感 · 镜面铁轨",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <circle cx="1010" cy="500" r="115" fill="var(--zc-art-glow)" opacity="0.28"/>
        <rect x="0" y="605" width="1200" height="115" fill="var(--zc-art-3)" opacity="0.62"/>
        <line x1="0" y1="605" x2="1200" y2="605" stroke="var(--zc-art-2)" stroke-width="2" opacity="0.45"/>
        <g transform="translate(730,550)">
          <rect x="0" y="10" width="148" height="42" rx="7" fill="var(--zc-art-2)" opacity="0.72"/>
          <rect x="160" y="5" width="90" height="47" rx="6" fill="var(--zc-art-2)" opacity="0.84"/>
          <rect x="220" y="-16" width="16" height="21" rx="3" fill="var(--zc-art-2)" opacity="0.8"/>
          <rect x="18" y="20" width="22" height="15" rx="2.5" fill="var(--zc-art-glow)" opacity="0.9"/>
          <rect x="52" y="20" width="22" height="15" rx="2.5" fill="var(--zc-art-glow)" opacity="0.9"/>
          <rect x="86" y="20" width="22" height="15" rx="2.5" fill="var(--zc-art-glow)" opacity="0.9"/>
          <circle cx="204" cy="-29" r="12" fill="var(--zc-art-1)" opacity="0.5"/>
          <circle cx="178" cy="-40" r="16" fill="var(--zc-art-3)" opacity="0.76"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <rect x="16" y="26" width="56" height="24" rx="5" fill="var(--zc-art-2)" opacity="0.84"/>
        <rect x="56" y="14" width="10" height="12" rx="2" fill="var(--zc-art-2)"/>
        <rect x="24" y="32" width="11" height="9" rx="2" fill="var(--zc-art-glow)"/>
        <rect x="41" y="32" width="11" height="9" rx="2" fill="var(--zc-art-glow)"/>
        <circle cx="48" cy="9" r="5" fill="var(--zc-art-1)" opacity="0.65"/>
        <circle cx="36" cy="6" r="6.5" fill="var(--zc-art-3)"/>
      </svg>`,
    },
    {
      id: "grimoire-loft",
      name: "漂浮炼金书房",
      tag: "灵感 · 古籍极光瓶",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(165,410) rotate(-10)" opacity="0.78">
          <path d="M0 40 Q60 8 120 40 L120 58 Q60 26 0 58 Z" fill="var(--color-card)" stroke="var(--zc-art-2)" stroke-width="1.6"/>
          <path d="M120 40 Q180 8 240 40 L240 58 Q180 26 120 58 Z" fill="var(--zc-art-3)" stroke="var(--zc-art-2)" stroke-width="1.6"/>
          <polygon points="120,-36 148,-5 120,26 92,-5" fill="var(--zc-art-glow)" opacity="0.68"/>
        </g>
        <g transform="translate(965,375)" opacity="0.78">
          <circle cx="0" cy="50" r="56" fill="var(--zc-art-3)" stroke="var(--zc-art-2)" stroke-width="1.8"/>
          <path d="M-48 64 Q0 38 48 64 A50 50 0 0 1 -48 64 Z" fill="var(--zc-art-1)" opacity="0.72"/>
          <rect x="-13" y="-21" width="26" height="21" rx="4" fill="var(--zc-art-2)" opacity="0.65"/>
          <circle cx="-10" cy="32" r="5" fill="var(--zc-art-glow)"/>
          <circle cx="16" cy="20" r="4" fill="var(--zc-art-glow)"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <polygon points="32,12 46,28 32,44 18,28" fill="var(--zc-art-glow)" opacity="0.8" stroke="var(--zc-art-2)" stroke-width="1.2"/>
        <path d="M52 48 C58 28, 72 16, 82 10 C78 24, 68 38, 52 48 Z" fill="var(--zc-art-1)" stroke="var(--zc-art-2)" stroke-width="1.2"/>
        <line x1="48" y1="53" x2="78" y2="14" stroke="var(--zc-art-2)" stroke-width="1.4"/>
      </svg>`,
    },
    {
      id: "ink-crane",
      name: "松风仙鹤亭",
      tag: "新国风 · 青绿山水",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <circle cx="910" cy="175" r="72" fill="var(--zc-art-glow)" opacity="0.34"/>
        <path d="M0 545 Q190 435 410 515 T860 465 T1200 510 L1200 720 L0 720 Z" fill="var(--zc-art-3)" opacity="0.62"/>
        <path d="M0 615 Q280 515 580 588 T1200 548 L1200 720 L0 720 Z" fill="var(--zc-art-1)" opacity="0.34"/>
        <g transform="translate(88,430)" opacity="0.76">
          <path d="M40 160 L58 88 L18 68" fill="none" stroke="var(--zc-art-2)" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="22" cy="60" rx="42" ry="14" fill="var(--zc-art-2)" opacity="0.68"/>
          <ellipse cx="68" cy="78" rx="48" ry="15" fill="var(--zc-art-1)" opacity="0.72"/>
          <path d="M115 88 Q155 62 195 88 Z" fill="var(--zc-art-2)" opacity="0.75"/>
          <line x1="132" y1="88" x2="132" y2="124" stroke="var(--zc-art-2)" stroke-width="2.2"/>
          <line x1="178" y1="88" x2="178" y2="124" stroke="var(--zc-art-2)" stroke-width="2.2"/>
        </g>
        <g transform="translate(790,195)" stroke="var(--zc-art-2)" stroke-width="2" fill="none" opacity="0.78">
          <path d="M0 16 Q18 -4 34 12 Q52 -4 70 16"/>
          <path d="M62 42 Q76 26 90 38 Q104 26 118 42"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <path d="M12 48 Q32 38 48 42" fill="none" stroke="var(--zc-art-2)" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="24" cy="36" rx="15" ry="6" fill="var(--zc-art-1)" opacity="0.75"/>
        <path d="M54 44 C50 30, 62 22, 66 14 C68 22, 74 28, 66 44 Z" fill="var(--color-card)" stroke="var(--zc-art-2)" stroke-width="1.3"/>
        <circle cx="66" cy="13" r="2.2" fill="var(--zc-art-glow)"/>
        <path d="M66 14 L74 12" stroke="var(--zc-art-2)" stroke-width="1.3"/>
      </svg>`,
    },
    {
      id: "lofi-diner",
      name: "星际微缩咖啡馆",
      tag: "复古未来 · 黑胶霓虹",
      scene: `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(215,185) rotate(-14)" opacity="0.72">
          <circle cx="0" cy="0" r="44" fill="var(--zc-art-2)" opacity="0.75"/>
          <circle cx="0" cy="0" r="14" fill="var(--zc-art-glow)"/>
          <ellipse cx="0" cy="0" rx="92" ry="20" fill="none" stroke="var(--zc-art-1)" stroke-width="2.2"/>
        </g>
        <g transform="translate(815,435)" opacity="0.82">
          <ellipse cx="110" cy="128" rx="145" ry="28" fill="var(--zc-art-3)"/>
          <path d="M25 120 A85 85 0 0 1 195 120 Z" fill="var(--zc-art-1)" opacity="0.28" stroke="var(--zc-art-2)" stroke-width="1.6"/>
          <rect x="58" y="72" width="104" height="48" rx="8" fill="var(--color-card)" stroke="var(--zc-art-2)" stroke-width="1.6"/>
          <rect x="72" y="84" width="34" height="22" rx="3" fill="var(--zc-art-glow)" opacity="0.85"/>
          <rect x="116" y="84" width="32" height="22" rx="3" fill="var(--zc-art-1)" opacity="0.65"/>
          <rect x="78" y="52" width="64" height="14" rx="7" fill="var(--zc-art-glow)" opacity="0.9"/>
        </g>
      </svg>`,
      buddy: `<svg viewBox="0 0 90 60">
        <rect x="26" y="22" width="36" height="28" rx="8" fill="var(--color-card)" stroke="var(--zc-art-2)" stroke-width="1.5"/>
        <path d="M20 34 A24 24 0 0 1 68 34" fill="none" stroke="var(--zc-art-1)" stroke-width="2.6"/>
        <rect x="18" y="30" width="6" height="12" rx="3" fill="var(--zc-art-2)"/>
        <rect x="64" y="30" width="6" height="12" rx="3" fill="var(--zc-art-2)"/>
        <circle cx="38" cy="36" r="3" fill="var(--zc-art-glow)"/>
        <circle cx="50" cy="36" r="3" fill="var(--zc-art-glow)"/>
      </svg>`,
    },
  ];

  const K_SKIN = "zc-skin-id";
  const K_FONT = "zc-font-id";
  const K_GLOW = "zc-glow-id";
  const K_BRIGHT = "zc-bright-pct";
  const K_ILLUS = "zc-illus-id";
  const K_ILLUS_HOME = "zc-illus-home";
  const K_ILLUS_CHAT = "zc-illus-chat";
  const K_LAST_L = "zc-last-light";
  const K_LAST_D = "zc-last-dark";

  const get = (k, d) => {
    try { return localStorage.getItem(k) || d; } catch { return d; }
  };
  const set = (k, v) => {
    try { localStorage.setItem(k, v); } catch {}
  };

  let curSkin = get(K_SKIN, "pine-ink");
  if (!SKINS.some((s) => s.id === curSkin)) curSkin = "pine-ink";

  let curFont = get(K_FONT, "vivo");
  if (!FONTS.some((f) => f.id === curFont)) curFont = "vivo";

  let curGlow = get(K_GLOW, "on") === "off" ? "off" : "on";
  let curBright = parseInt(get(K_BRIGHT, "80"), 10) || 80;
  if (curBright < 40) curBright = 40;
  if (curBright > 120) curBright = 120;

  let curIllus = get(K_ILLUS, "yuki-mirror");
  if (!ILLUSTRATIONS.some((i) => i.id === curIllus)) curIllus = "yuki-mirror";
  let showHomeIllus = get(K_ILLUS_HOME, "on") === "off" ? "off" : "on";
  let showChatIllus = get(K_ILLUS_CHAT, "on") === "off" ? "off" : "on";

  let lastLight = get(K_LAST_L, "summer-pine");
  let lastDark = get(K_LAST_D, "pine-ink");
  let syncing = false;

  const PALETTE_SVG =
    '<svg class="zc-ext-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>';

  const ART_SVG =
    '<svg class="zc-ext-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';

  function findSkin(id) {
    return SKINS.find((s) => s.id === id) || SKINS[0];
  }
  function findIllus(id) {
    return ILLUSTRATIONS.find((i) => i.id === id) || ILLUSTRATIONS[0];
  }

  function callReactSetTheme(anchorEl, zaiMode) {
    if (!anchorEl) return false;
    const fk = Object.keys(anchorEl).find((k) => k.startsWith("__reactFiber$"));
    if (!fk) return false;
    let f = anchorEl[fk];
    while (f) {
      if (f.memoizedProps && typeof f.memoizedProps.setTheme === "function") {
        try {
          f.memoizedProps.setTheme(zaiMode);
          return true;
        } catch {}
      }
      f = f.return;
    }
    return false;
  }

  function applyState(anchorEl, syncNative) {
    syncing = true;
    const sk = findSkin(curSkin);
    const root = document.documentElement;
    set(K_SKIN, curSkin);
    set(K_FONT, curFont);
    set(K_GLOW, curGlow);
    set(K_BRIGHT, String(curBright));
    set(K_ILLUS, curIllus);
    set(K_ILLUS_HOME, showHomeIllus);
    set(K_ILLUS_CHAT, showChatIllus);

    if (sk.mode === "light") {
      lastLight = sk.id;
      set(K_LAST_L, lastLight);
    }
    if (sk.mode === "dark") {
      lastDark = sk.id;
      set(K_LAST_D, lastDark);
    }

    root.dataset.zcSkin = sk.id;
    root.dataset.zcFont = curFont;
    root.dataset.zcGlow = curGlow;
    root.dataset.zcIllus = curIllus;
    root.dataset.zcIllusHome = showHomeIllus;
    root.dataset.zcIllusChat = showChatIllus;
    root.style.setProperty("--zc-bright-pct", curBright + "%");

    if (sk.mode !== "auto") {
      const isDark = sk.mode === "dark";
      const zai = isDark ? "zai-dark" : "zai-light";
      set("zcode-theme", zai);
      let handled = false;
      if (syncNative) handled = callReactSetTheme(anchorEl, zai);
      if (!handled) {
        root.classList.toggle("dark", isDark);
        root.classList.toggle("theme-zai-dark", isDark);
        root.classList.toggle("theme-zai-light", !isDark);
        root.style.colorScheme = isDark ? "dark" : "light";
        if (syncNative && window.zcode && typeof window.zcode.setTitleBarTheme === "function") {
          try { window.zcode.setTitleBarTheme(isDark ? "dark" : "light"); } catch {}
        }
      }
    }
    syncIllustrationStage();
    setTimeout(() => { syncing = false; }, 50);
  }

  function resolveConversationPane(composer) {
    const scrollEl = composer.closest('[data-v4-timeline-scroll="true"]');
    if (scrollEl && scrollEl.parentElement) {
      return scrollEl.parentElement;
    }
    let el = composer.parentElement;
    while (el && el !== document.body && el.id !== "root") {
      if (el.classList && el.classList.contains("relative") && el.classList.contains("flex-1")) {
        return el;
      }
      el = el.parentElement;
    }
    return null;
  }

  function syncIllustrationStage() {
    if (!document.body) return;
    const art = findIllus(curIllus);
    const composers = document.querySelectorAll(".chat-composer-input-surface");
    const activePanes = new Set();

    composers.forEach((comp) => {
      const pane = resolveConversationPane(comp);
      if (!pane) return;
      activePanes.add(pane);
      const isWelcome = Boolean(pane.querySelector('[data-v4-draft-greeting="true"]'));
      const mode = isWelcome ? "welcome" : "chat";

      pane.classList.add("zc-pane-illus-host");
      let stage = null;
      for (let i = 0; i < pane.children.length; i++) {
        if (pane.children[i].classList && pane.children[i].classList.contains("zc-illus-stage")) {
          stage = pane.children[i];
          break;
        }
      }
      if (!stage) {
        stage = document.createElement("div");
        stage.className = "zc-illus-stage";
        stage.setAttribute("aria-hidden", "true");
        pane.prepend(stage);
      }
      if (stage.dataset.sceneMode !== mode) stage.dataset.sceneMode = mode;
      if (stage.dataset.illusId !== art.id) {
        stage.dataset.illusId = art.id;
        stage.innerHTML = art.scene;
      }

      let buddy = comp.querySelector(":scope > .zc-composer-buddy");
      if (!buddy) {
        buddy = document.createElement("div");
        buddy.className = "zc-composer-buddy";
        buddy.setAttribute("aria-hidden", "true");
        comp.appendChild(buddy);
      }
      if (buddy.dataset.sceneMode !== mode) buddy.dataset.sceneMode = mode;
      if (buddy.dataset.illusId !== art.id) {
        buddy.dataset.illusId = art.id;
        buddy.innerHTML = art.buddy;
      }
    });

    document.querySelectorAll(".zc-pane-illus-host").forEach((p) => {
      if (!activePanes.has(p)) {
        p.querySelectorAll(":scope > .zc-illus-stage").forEach((s) => s.remove());
        p.classList.remove("zc-pane-illus-host");
      }
    });
  }

  function refreshExtUI(ext) {
    if (!ext) return;
    ext.querySelectorAll("[data-zc-pick-skin]").forEach((btn) => {
      const on = btn.getAttribute("data-zc-pick-skin") === curSkin;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    ext.querySelectorAll("[data-zc-pick-illus]").forEach((btn) => {
      const on = btn.getAttribute("data-zc-pick-illus") === curIllus;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    ext.querySelectorAll("[data-zc-pick-font]").forEach((btn) => {
      const on = btn.getAttribute("data-zc-pick-font") === curFont;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const swGlow = ext.querySelector("#zc-glow-switch");
    if (swGlow) swGlow.setAttribute("aria-checked", String(curGlow === "on"));
    const swHome = ext.querySelector("#zc-illus-home-switch");
    if (swHome) swHome.setAttribute("aria-checked", String(showHomeIllus === "on"));
    const swChat = ext.querySelector("#zc-illus-chat-switch");
    if (swChat) swChat.setAttribute("aria-checked", String(showChatIllus === "on"));

    const brSlider = ext.querySelector("#zc-bright-slider");
    const brVal = ext.querySelector("#zc-bright-val");
    if (brSlider) brSlider.value = String(curBright);
    if (brVal) brVal.textContent = curBright + "%";
    const brRow = ext.querySelector("#zc-bright-row");
    if (brRow) brRow.style.display = curSkin === "pine-ink" ? "flex" : "none";
  }

  function mountAppearanceExt() {
    const uiInput = document.querySelector('input[aria-label="界面字号"],input[aria-label="UI font size"]');
    if (!uiInput) return;
    const card = uiInput.closest(".bg-card");
    const row = uiInput.closest(".border-t");
    const listWrap = row ? row.parentElement : card ? card.firstElementChild : null;
    if (!listWrap || listWrap.querySelector("#zc-native-appearance-ext")) return;

    const ext = document.createElement("div");
    ext.id = "zc-native-appearance-ext";
    ext.innerHTML =
      '<div class="zc-ext-row">' +
        '<div class="zc-ext-head">' + PALETTE_SVG + "<span>主题风格</span></div>" +
        '<div class="zc-ext-desc">挑选贴合当下光线与心情的界面色调；点选「松石墨青」将自动搭配定制圆黑字体。</div>' +
        '<div class="zc-theme-grid">' +
          SKINS.map(
            (s) =>
              '<button type="button" class="zc-theme-card" data-zc-pick-skin="' + s.id + '">' +
                '<span class="zc-sw-ring" style="background:' + s.sw + '"></span>' +
                '<span class="zc-theme-meta"><span class="zc-theme-name">' + s.name + '</span><span class="zc-theme-tag">' + s.tag + "</span></span>" +
              "</button>"
          ).join("") +
        "</div>" +
      "</div>" +
      '<div class="zc-ext-row">' +
        '<div class="zc-ext-head">' + ART_SVG + "<span>主题意境插画</span></div>" +
        '<div class="zc-ext-desc">含 4 套「雪御前 × 松石墨青」限定原画意境（点选自动联动松石墨青色板）与 10 款自适应手绘意境，支持双场景独立开关。</div>' +
        '<div class="zc-illus-grid">' +
          ILLUSTRATIONS.map(
            (item) =>
              '<button type="button" class="zc-illus-card" data-zc-pick-illus="' + item.id + '">' +
                (item.photoThumb
                  ? '<span class="zc-illus-thumb is-photo" style="background-image:' + item.photoThumb + '"></span>'
                  : '<span class="zc-illus-thumb">' + item.buddy + "</span>") +
                '<span class="zc-theme-meta"><span class="zc-theme-name">' + item.name + '</span><span class="zc-theme-tag">' + item.tag + "</span></span>" +
              "</button>"
          ).join("") +
        "</div>" +
        '<div class="zc-illus-toggles-bar">' +
          '<div class="zc-mini-sw-group" data-toggle-illus="home">' +
            '<span>新建任务页展示插画</span>' +
            '<button type="button" id="zc-illus-home-switch" class="zc-switch" role="switch" aria-label="新建任务页展示插画" aria-checked="true"><span class="zc-switch-thumb"></span></button>' +
          "</div>" +
          '<div class="zc-mini-sw-group" data-toggle-illus="chat">' +
            '<span>对话框内展示插画</span>' +
            '<button type="button" id="zc-illus-chat-switch" class="zc-switch" role="switch" aria-label="对话框内展示插画" aria-checked="true"><span class="zc-switch-thumb"></span></button>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="zc-ext-row zc-ext-inline">' +
        "<div>" +
          '<div class="zc-ext-head"><span>阅读字体</span></div>' +
          '<div class="zc-ext-desc">切换界面与对话的文字气质，代码与终端区域始终保持清晰等宽。</div>' +
        "</div>" +
        '<div class="zc-font-seg" role="group" aria-label="阅读字体">' +
          FONTS.map((f) => '<button type="button" class="zc-font-btn" data-zc-pick-font="' + f.id + '">' + f.name + "</button>").join("") +
        "</div>" +
      "</div>" +
      '<div class="zc-ext-row zc-ext-inline">' +
        "<div>" +
          '<div class="zc-ext-head"><span>输入框呼吸光晕</span></div>' +
          '<div class="zc-ext-desc">打字聚焦时，在底部输入框边缘浮现一圈柔和微光。</div>' +
        "</div>" +
        '<button type="button" id="zc-glow-switch" class="zc-switch" role="switch" aria-label="输入框呼吸光晕" aria-checked="true"><span class="zc-switch-thumb"></span></button>' +
      "</div>" +
      '<div id="zc-bright-row" class="zc-ext-row zc-ext-inline" style="display:none">' +
        "<div>" +
          '<div class="zc-ext-head"><span>文字亮度微调</span></div>' +
          '<div class="zc-ext-desc">微调松石墨青主题下的对话与界面文字亮度（默认 80%）。</div>' +
        "</div>" +
        '<div class="zc-bright-ctrl">' +
          '<input type="range" id="zc-bright-slider" class="zc-bright-slider" min="40" max="120" value="80" aria-label="文字亮度微调">' +
          '<span id="zc-bright-val" class="zc-bright-pill">80%</span>' +
        "</div>" +
      "</div>";

    ext.addEventListener("click", (e) => {
      const t = e.target && e.target.nodeType === 1 ? e.target : e.target?.parentElement;
      if (!t) return;
      const skBtn = t.closest("[data-zc-pick-skin]");
      if (skBtn) {
        curSkin = skBtn.getAttribute("data-zc-pick-skin") || "pine-ink";
        if (curSkin === "pine-ink") curFont = "vivo";
        applyState(card, true);
        refreshExtUI(ext);
        return;
      }
      const ilBtn = t.closest("[data-zc-pick-illus]");
      if (ilBtn) {
        curIllus = ilBtn.getAttribute("data-zc-pick-illus") || "yuki-mirror";
        const isYuki = curIllus.startsWith("yuki-");
        if (isYuki) {
          curSkin = "pine-ink";
          curFont = "vivo";
        }
        applyState(card, isYuki);
        refreshExtUI(ext);
        return;
      }
      const fnBtn = t.closest("[data-zc-pick-font]");
      if (fnBtn) {
        curFont = fnBtn.getAttribute("data-zc-pick-font") || "vivo";
        applyState(card, false);
        refreshExtUI(ext);
        return;
      }
      if (t.closest("#zc-glow-switch")) {
        curGlow = curGlow === "on" ? "off" : "on";
        applyState(card, false);
        refreshExtUI(ext);
        return;
      }
      if (t.closest('[data-toggle-illus="home"]')) {
        showHomeIllus = showHomeIllus === "on" ? "off" : "on";
        applyState(card, false);
        refreshExtUI(ext);
        return;
      }
      if (t.closest('[data-toggle-illus="chat"]')) {
        showChatIllus = showChatIllus === "on" ? "off" : "on";
        applyState(card, false);
        refreshExtUI(ext);
      }
    });

    ext.addEventListener("input", (e) => {
      const t = e.target && e.target.nodeType === 1 ? e.target : e.target?.parentElement;
      if (!t) return;
      const br = t.closest("#zc-bright-slider");
      if (br) {
        curBright = parseInt(br.value, 10) || 80;
        applyState(card, false);
        refreshExtUI(ext);
      }
    });

    listWrap.appendChild(ext);
    refreshExtUI(ext);
  }

  function initDomHooks() {
    applyState(null, true);
    mountAppearanceExt();
    syncIllustrationStage();

    new MutationObserver(() => {
      if (!syncing) {
        const sk = findSkin(curSkin);
        if (sk.mode !== "auto") {
          const nowDark = document.documentElement.classList.contains("dark");
          if (nowDark !== (sk.mode === "dark")) {
            curSkin = nowDark ? lastDark || "pine-ink" : lastLight || "summer-pine";
            syncing = true;
            set(K_SKIN, curSkin);
            document.documentElement.dataset.zcSkin = curSkin;
            refreshExtUI(document.getElementById("zc-native-appearance-ext"));
            setTimeout(() => { syncing = false; }, 40);
          }
        }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let rafPending = false;
    new MutationObserver(() => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        mountAppearanceExt();
        syncIllustrationStage();
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  applyState(null, false);
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initDomHooks);
  } else {
    initDomHooks();
  }
})();
