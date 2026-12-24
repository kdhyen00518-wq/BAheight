// 동물 · 인물 · 사물 비교용 멀티톤 벡터 오브젝트 (viewBox 단위 = cm)
window.BA_OBJECTS = [
  // ==================== 인물 ====================
  {
    id: "obj-male",
    category: "인물",
    name: "성인 남성",
    school: "기준 인물",
    height: 173,
    vbW: 56,
    vbH: 173,
    svg: `
      <ellipse cx="28" cy="11.5" rx="8.4" ry="10.2" fill="#e2c7b3"/>
      <path d="M19.4 10 C19.4 3.4 23 0 28 0 C33 0 36.6 3.4 36.6 10 C35.2 6.4 32.8 5 28 5 C23.2 5 20.8 6.4 19.4 10 Z" fill="#2d3748"/>
      <rect x="24.5" y="20" width="7" height="7" rx="2" fill="#d8b8a0"/>
      <path d="M14 27 C10 28 8 33 7.5 42 L5.5 76 L11.5 77 L14 48 Z" fill="#334155"/>
      <path d="M5.8 76 L11.2 77 L10.6 87 C10.2 89 6.8 89 6.2 87 Z" fill="#e2c7b3"/>
      <path d="M42 27 C46 28 48 33 48.5 42 L50.5 76 L44.5 77 L42 48 Z" fill="#334155"/>
      <path d="M50.2 76 L44.8 77 L45.4 87 C45.8 89 49.2 89 49.8 87 Z" fill="#e2c7b3"/>
      <path d="M14 27 C18 25 23 25 28 25 C33 25 38 25 42 27 L41 82 L15 82 Z" fill="#3b4d63"/>
      <path d="M23.5 25 L28 45 L32.5 25 Z" fill="#f1f5f9"/>
      <rect x="15" y="79" width="26" height="3.5" fill="#1e293b"/>
      <path d="M15 82 L41 82 L39.5 165 L31.5 165 L28 103 L24.5 165 L16.5 165 Z" fill="#1e293b"/>
      <path d="M28 82 L41 82 L39.5 165 L31.5 165 L28 103 Z" fill="#0f172a" fill-opacity="0.18"/>
      <path d="M16.5 165 L24.5 165 L24.8 173 L14.5 173 C14.5 169 15.5 167 16.5 165 Z" fill="#334155"/>
      <path d="M31.5 165 L39.5 165 C40.5 167 41.5 169 41.5 173 L31.2 173 Z" fill="#334155"/>
      <rect x="14.5" y="171" width="10.3" height="2" rx="0.8" fill="#cbd5e1"/>
      <rect x="31.2" y="171" width="10.3" height="2" rx="0.8" fill="#cbd5e1"/>
    `
  },
  {
    id: "obj-female",
    category: "인물",
    name: "성인 여성",
    school: "기준 인물",
    height: 161,
    vbW: 50,
    vbH: 161,
    svg: `
      <path d="M15 11 C15 3 19.5 0 25 0 C30.5 0 35 3 35 11 L36.5 31 C33 33 17 33 13.5 31 Z" fill="#3f3f46"/>
      <ellipse cx="25" cy="11.5" rx="7.5" ry="9.5" fill="#ebd2be"/>
      <path d="M17.5 10 C18 4 21 1.5 25 1.5 C29 1.5 32 4 32.5 10 C30 7 27 6 25 6 C23 6 20 7 17.5 10 Z" fill="#27272a"/>
      <rect x="22.3" y="19.5" width="5.4" height="6.5" rx="2" fill="#e0c2ab"/>
      <path d="M14.5 26 C11 27 9.5 32 9 40 L7 70 L12 71 L14.5 45 Z" fill="#64748b"/>
      <path d="M7.2 70 L11.8 71 L11.2 80 C10.8 82 8 82 7.6 80 Z" fill="#ebd2be"/>
      <path d="M35.5 26 C39 27 40.5 32 41 40 L43 70 L38 71 L35.5 45 Z" fill="#64748b"/>
      <path d="M42.8 70 L38.2 71 L38.8 80 C39.2 82 42 82 42.4 80 Z" fill="#ebd2be"/>
      <path d="M14.5 26 C18 24.5 32 24.5 35.5 26 L34 64 L16 64 Z" fill="#64748b"/>
      <path d="M21 25 L25 36 L29 25 Z" fill="#f8fafc"/>
      <path d="M16 63 L34 63 L39 114 L11 114 Z" fill="#334155"/>
      <path d="M25 63 L34 63 L39 114 L25 114 Z" fill="#0f172a" fill-opacity="0.14"/>
      <path d="M17.5 114 L23.5 114 L22.5 155 L18 155 Z" fill="#ebd2be"/>
      <path d="M26.5 114 L32.5 114 L32 155 L27.5 155 Z" fill="#e2c4ae"/>
      <path d="M17.5 154 L23 154 L23 161 L16 161 C16 157.5 16.5 155.5 17.5 154 Z" fill="#1e293b"/>
      <path d="M27 154 L32.5 154 C33.5 155.5 34 157.5 34 161 L27 161 Z" fill="#1e293b"/>
    `
  },
  {
    id: "obj-kid",
    category: "인물",
    name: "초등학생",
    school: "기준 인물",
    height: 135,
    vbW: 46,
    vbH: 135,
    svg: `
      <rect x="11" y="27" width="24" height="33" rx="5" fill="#d97706"/>
      <ellipse cx="23" cy="11" rx="8.2" ry="9.8" fill="#ebd2be"/>
      <path d="M14.5 10 C14.5 3.5 18 0 23 0 C28 0 31.5 3.5 31.5 10 C30 6.5 27 5.5 23 5.5 C19 5.5 16 6.5 14.5 10 Z" fill="#334155"/>
      <rect x="20.2" y="19" width="5.6" height="6" rx="2" fill="#dfc1aa"/>
      <path d="M13 26 C9.5 27 8 31 7.5 40 L12 41 L14 33 Z" fill="#3b82f6"/>
      <path d="M7.8 40 L11.8 41 L10.5 64 C10.2 66 7.5 66 7.2 64 Z" fill="#ebd2be"/>
      <path d="M33 26 C36.5 27 38 31 38.5 40 L34 41 L32 33 Z" fill="#3b82f6"/>
      <path d="M38.2 40 L34.2 41 L35.5 64 C35.8 66 38.5 66 38.8 64 Z" fill="#ebd2be"/>
      <path d="M13 25 C17 23.5 29 23.5 33 25 L32 64 L14 64 Z" fill="#3b82f6"/>
      <rect x="14.5" y="25" width="2.6" height="32" rx="1" fill="#b45309"/>
      <rect x="28.9" y="25" width="2.6" height="32" rx="1" fill="#b45309"/>
      <path d="M14 63 L32 63 L33 89 L25 89 L23 79 L21 89 L13 89 Z" fill="#475569"/>
      <rect x="15.2" y="89" width="5.2" height="32" fill="#ebd2be"/>
      <rect x="25.6" y="89" width="5.2" height="32" fill="#e2c4ae"/>
      <rect x="15" y="118" width="5.6" height="10" fill="#f8fafc"/>
      <rect x="25.4" y="118" width="5.6" height="10" fill="#f8fafc"/>
      <path d="M15 127 L21 127 L21 135 L13 135 C13 131 13.8 128.5 15 127 Z" fill="#ef4444"/>
      <rect x="13" y="133" width="8" height="2" rx="0.6" fill="#f8fafc"/>
      <path d="M25 127 L31 127 C32.2 128.5 33 131 33 135 L25 135 Z" fill="#ef4444"/>
      <rect x="25" y="133" width="8" height="2" rx="0.6" fill="#f8fafc"/>
    `
  },

  // ==================== 동물 ====================
  {
    id: "obj-cat",
    category: "동물",
    name: "고양이",
    school: "동물",
    height: 25,
    vbW: 36,
    vbH: 25,
    svg: `
      <path d="M13.5 16 L15.8 16 L15.2 24.8 L13.2 24.8 Z M25.5 16 L28.2 16 L27.5 24.8 L25.2 24.8 Z" fill="#c2783e"/>
      <path d="M29 12 C34 11 35 5 32.5 2.5 C31.5 1.5 30 2.5 30.8 4 C32.2 6 31.2 9.5 28 10.5 Z" fill="#d98a4c"/>
      <path d="M10 11 C13 9.5 24 9.5 28.5 10.5 C30.5 11.2 31 14 29.5 16.5 L29.2 25 L26.6 25 L26.2 18 C22 18.8 16 18.5 13.8 17.8 L13.2 25 L10.8 25 L10.5 16.5 C9.5 15 9.2 12.5 10 11 Z" fill="#e59a5c"/>
      <path d="M14 16.8 C17.5 18 22.5 18 25.8 17 C24.5 18.4 16.5 18.4 14 16.8 Z" fill="#fef3c7"/>
      <rect x="10.6" y="23.4" width="2.8" height="1.6" rx="0.7" fill="#fffbeb"/>
      <rect x="26.4" y="23.4" width="3" height="1.6" rx="0.7" fill="#fffbeb"/>
      <path d="M17 10 L18.2 13 M20.5 10 L21.5 13.2 M24 10.2 L24.6 13" stroke="#b45309" stroke-width="1" stroke-linecap="round"/>
      <path d="M7.5 3.5 L8.8 0 L11 3.2 Z" fill="#c2783e"/>
      <ellipse cx="8.2" cy="7.2" rx="4.8" ry="4.2" fill="#e59a5c"/>
      <ellipse cx="4.8" cy="8.4" rx="2.1" ry="1.6" fill="#fef3c7"/>
      <path d="M8.8 3.6 L11.2 0 L12.5 4.2 Z" fill="#e59a5c"/>
      <path d="M9.6 3.4 L11 1.1 L11.8 3.8 Z" fill="#fca5a5"/>
      <circle cx="6.2" cy="6.6" r="0.75" fill="#1e293b"/>
      <circle cx="3.2" cy="8" r="0.55" fill="#f472b6"/>
    `
  },
  {
    id: "obj-corgi",
    category: "동물",
    name: "웰시코기",
    school: "동물",
    height: 30,
    vbW: 56,
    vbH: 30,
    svg: `
      <rect x="17" y="21" width="4.2" height="9" rx="1.8" fill="#c2783e"/>
      <rect x="40" y="21" width="4.5" height="9" rx="1.8" fill="#c2783e"/>
      <ellipse cx="51.5" cy="14.5" rx="3.2" ry="2.6" fill="#f8fafc"/>
      <path d="M13 11.5 C18 10.5 41 10.5 48 11.5 C52 12.2 53 16 51 20 C49 22.5 46 23 43.5 23 L43.5 30 L38.5 30 L38.5 23 L21.5 23 L21.5 30 L16.5 30 L16.5 23 C13 22.5 11.5 19 13 11.5 Z" fill="#df8c43"/>
      <path d="M11.5 14.5 C14.5 14 17.5 16.5 19.5 19.5 C26 21 35 21 41 19.5 L41 23 L15 23 C12 22 10.5 18 11.5 14.5 Z" fill="#ffffff"/>
      <path d="M16.2 26.5 L21.8 26.5 L21.8 30 L15.5 30 C15.5 28.5 15.8 27 16.2 26.5 Z" fill="#ffffff"/>
      <path d="M38.2 26.5 L43.8 26.5 L43.8 30 L37.5 30 C37.5 28.5 37.8 27 38.2 26.5 Z" fill="#ffffff"/>
      <path d="M8.5 6.5 L7.5 0.5 C9.5 0.2 12 2.5 13 5.5 Z" fill="#c2783e"/>
      <ellipse cx="11.5" cy="10.8" rx="6.2" ry="5.4" fill="#df8c43"/>
      <path d="M11.5 6.8 L14 0 C16.5 0.4 17.5 3.5 16.5 7.5 Z" fill="#df8c43"/>
      <path d="M12.6 6.4 L14.3 1.8 C15.6 2.2 16 4.2 15.5 6.8 Z" fill="#fda4af"/>
      <path d="M3.5 11.2 C4.5 9.8 8.5 9.5 10.5 11.5 C10.5 13.8 7.5 15 4.2 14 C3 13.6 2.8 12 3.5 11.2 Z" fill="#ffffff"/>
      <circle cx="3.6" cy="11.4" r="1.2" fill="#1e293b"/>
      <circle cx="9.2" cy="9.6" r="1.05" fill="#1e293b"/>
      <path d="M13 14.5 L19 12.2" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round"/>
    `
  },
  {
    id: "obj-retriever",
    category: "동물",
    name: "골든리트리버",
    school: "동물",
    height: 60,
    vbW: 94,
    vbH: 60,
    svg: `
      <path d="M28 36 L34 36 L32 60 L26.5 60 Z M67 36 L74 36 L71 60 L65.5 60 Z" fill="#c89242"/>
      <path d="M74 22 C82 20 88 15 92 10 C93 14 89 23 82 27 C78 29 75 28 73 26 Z" fill="#e5b363"/>
      <path d="M20 20 C28 19 61 19 72 21 C78 22.5 80 28 77 36 L76 60 L69.5 60 L68 41 C58 43 40 43 32 41 L29.5 60 L23.5 60 L22 37 C18 33 17 25 20 20 Z" fill="#eab96a"/>
      <path d="M17.5 23 C16 28 18 35 23 38 C25 34 25 26 22 22 Z" fill="#f6d598"/>
      <path d="M11 4 C14 0.5 21 0 25 3.5 C27 6 28 12 27 21 L18 23 L15 16 L6 16 C4 16 3 14 3.5 11.5 C4.5 9.5 8 9 10 8.5 C10 6.5 10.2 5 11 4 Z" fill="#eab96a"/>
      <path d="M19 6 C23 6 26 9.5 25 16.5 C24.5 19 20.5 19 19 16 C18 13 17.5 8 19 6 Z" fill="#cf9844"/>
      <circle cx="4.6" cy="11.6" r="1.9" fill="#1e293b"/>
      <circle cx="13.5" cy="8.2" r="1.35" fill="#1e293b"/>
      <path d="M17.5 20.5 L26.5 18" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>
    `
  },
  {
    id: "obj-penguin",
    category: "동물",
    name: "황제펭귄",
    school: "동물",
    height: 115,
    vbW: 56,
    vbH: 115,
    svg: `
      <path d="M15 110 L26 110 L28 115 L12 115 Z" fill="#334155"/>
      <path d="M30 110 L41 110 L44 115 L29 115 Z" fill="#1e293b"/>
      <path d="M13 98 L6 111 L17 109 Z" fill="#1e293b"/>
      <path d="M26 0 C33 0 38 5 38 13 C38 18 36 22 39 28 C44 42 46 65 44 88 C43 101 38 110 29 112 L19 112 C13 108 10 95 11 76 C12 56 15 36 19 22 C19 10 21 0 26 0 Z" fill="#1e293b"/>
      <path d="M34 26 C41 40 43 65 41 88 C40 100 35 108 27 110 C22 108 20 97 21 78 C22 57 26 38 34 26 Z" fill="#f8fafc"/>
      <path d="M29 12 C34 11 37 15 36.5 21 C36 26 33 32 30 35 C28 31 28 24 30 19 C28 16 27.5 13 29 12 Z" fill="#f59e0b"/>
      <path d="M31 28 C34 29 36 35 35 43 C32 41 30 35 31 28 Z" fill="#fde68a"/>
      <path d="M24 34 C19 42 14 60 15 76 C16 80 19 80 21 75 C23 64 26 48 27 37 Z" fill="#334155"/>
      <path d="M36 9 L50 13.5 L36.5 15.5 Z" fill="#1e293b"/>
      <path d="M37 13 L47 13.8 L37 15 Z" fill="#f97316"/>
      <circle cx="31.5" cy="9.5" r="1.4" fill="#ffffff"/>
      <circle cx="31.8" cy="9.5" r="0.7" fill="#0f172a"/>
    `
  },
  {
    id: "obj-horse",
    category: "동물",
    name: "말 (어깨~머리)",
    school: "동물",
    height: 185,
    vbW: 215,
    vbH: 185,
    svg: `
      <path d="M74 102 L86 102 L83 145 L79 185 L70 185 L72 144 Z M162 102 L176 102 L179 144 L175 185 L166 185 L168 144 Z" fill="#6b3e26"/>
      <path d="M188 74 C202 80 210 105 206 144 C199 138 194 120 193 96 C191 86 187 80 185 78 Z" fill="#291711"/>
      <path d="M44 10 C55 18 68 38 78 62 L66 66 C56 44 46 26 38 16 Z" fill="#291711"/>
      <path d="M34 0 L41 11 C46 14 55 24 66 48 L74 64 C92 64 134 62 158 62 C178 62 191 72 192 88 C193 102 186 116 178 124 L184 146 L181 185 L171 185 L173 146 L160 116 C140 118 102 118 82 114 L72 148 L68 185 L58 185 L61 146 L56 108 C50 96 46 80 42 54 L28 42 L13 54 C8 56 4 52 5 46 L17 20 C21 12 27 8 31 7 L34 0 Z" fill="#8c5230"/>
      <path d="M78 72 C108 68 148 68 172 74 C150 78 108 78 78 72 Z" fill="#a66740" fill-opacity="0.55"/>
      <path d="M58 178 L68.5 178 L68 185 L56.5 185 Z M70.5 178 L79.5 178 L79 185 L69 185 Z M166.5 178 L175.5 178 L175 185 L165 185 Z M171.5 178 L181.5 178 L181 185 L170 185 Z" fill="#1e1b18"/>
      <circle cx="24" cy="24" r="2.2" fill="#1e1b18"/>
      <circle cx="9.5" cy="46" r="1.6" fill="#3e2214"/>
    `
  },
  {
    id: "obj-bear",
    category: "동물",
    name: "불곰 (직립)",
    school: "동물",
    height: 240,
    vbW: 126,
    vbH: 240,
    svg: `
      <circle cx="43" cy="10.5" r="10.5" fill="#5c3a21"/>
      <circle cx="83" cy="10.5" r="10.5" fill="#5c3a21"/>
      <circle cx="43" cy="11" r="5.5" fill="#8c5a36"/>
      <circle cx="83" cy="11" r="5.5" fill="#8c5a36"/>
      <path d="M38 42 C20 52 10 74 8 108 L8 134 C8 144 21 146 26 136 L34 114 L30 176 L37 240 L57 240 L60 196 L66 196 L69 240 L89 240 L96 176 L92 114 L100 136 C105 146 118 144 118 134 L118 108 C116 74 106 52 88 42 Z" fill="#6b4423"/>
      <ellipse cx="63" cy="126" rx="24" ry="44" fill="#825631"/>
      <ellipse cx="63" cy="28" rx="25" ry="22" fill="#6b4423"/>
      <ellipse cx="63" cy="34" rx="11.5" ry="9" fill="#9c7048"/>
      <ellipse cx="63" cy="30" rx="5.5" ry="3.6" fill="#1e1b18"/>
      <circle cx="51" cy="24" r="2.6" fill="#1e1b18"/>
      <circle cx="75" cy="24" r="2.6" fill="#1e1b18"/>
      <path d="M36 235 L58 235 L57 240 L37 240 Z M68 235 L90 235 L89 240 L69 240 Z" fill="#3d2512"/>
    `
  },
  {
    id: "obj-elephant",
    category: "동물",
    name: "아프리카코끼리",
    school: "동물",
    height: 320,
    vbW: 420,
    vbH: 320,
    svg: `
      <path d="M134 195 L182 195 L178 320 L132 320 Z M268 195 L318 195 L314 320 L266 320 Z" fill="#64748b"/>
      <path d="M366 118 C384 134 394 170 398 212" stroke="#64748b" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="399" cy="218" rx="5" ry="11" fill="#475569"/>
      <path d="M116 14 C144 0 184 12 224 18 C278 24 334 38 362 78 C378 102 380 144 374 182 L364 320 L314 320 L306 218 C272 226 218 228 178 222 L168 320 L116 320 L110 198 C92 192 78 214 70 248 C64 272 68 292 78 300 C85 305 78 316 68 312 C46 303 34 274 38 238 C42 198 54 162 66 132 C68 88 84 30 116 14 Z" fill="#7c8b9e"/>
      <path d="M72 138 C52 152 28 160 12 154 C6 151 8 142 16 140 C34 134 54 126 70 118 Z" fill="#fef3c7"/>
      <path d="M126 30 C166 24 206 54 206 106 C206 146 184 182 156 184 C132 186 116 158 112 118 C108 78 112 36 126 30 Z" fill="#8b9ab0"/>
      <path d="M134 48 C162 46 188 70 188 106 C188 136 172 160 152 162 C136 160 126 138 124 108 Z" fill="#6d7c90" fill-opacity="0.38"/>
      <circle cx="92" cy="92" r="4.5" fill="#1e293b"/>
      <path d="M118 312 h12 v8 h-12 z M136 312 h12 v8 h-12 z M316 312 h12 v8 h-12 z M334 312 h12 v8 h-12 z" fill="#cbd5e1"/>
    `
  },
  {
    id: "obj-giraffe",
    category: "동물",
    name: "기린",
    school: "동물",
    height: 500,
    vbW: 250,
    vbH: 500,
    svg: `
      <path d="M72 290 L88 290 L74 500 L58 500 Z M174 302 L190 302 L176 500 L160 500 Z" fill="#c98e38"/>
      <path d="M212 268 C224 288 232 326 234 366" stroke="#c98e38" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="235" cy="374" rx="5" ry="12" fill="#5c3415"/>
      <path d="M62 28 L108 216 L96 220 L52 34 Z" fill="#7c421a"/>
      <path d="M36 0 h6 l2 16 l8 -16 h6 l-2 20 c8 3 13 10 15 20 l38 176 c30 8 72 22 92 42 c14 14 18 32 16 54 l-18 188 h-16 l12 -166 l-16 -24 c-28 2 -64 -4 -86 -12 l-12 202 h-16 l8 -196 c-8 -10 -12 -24 -12 -40 l-14 -198 l-30 8 c-8 2 -12 -6 -6 -12 l20 -22 c4 -5 9 -7 14 -7 L36 0 Z" fill="#eab354"/>
      <rect x="52" y="54" width="9" height="12" rx="3" fill="#8c4a1c"/>
      <rect x="60" y="84" width="11" height="13" rx="3" fill="#8c4a1c"/>
      <rect x="66" y="116" width="12" height="14" rx="3" fill="#8c4a1c"/>
      <rect x="74" y="150" width="13" height="15" rx="3" fill="#8c4a1c"/>
      <rect x="82" y="186" width="14" height="16" rx="4" fill="#8c4a1c"/>
      <rect x="88" y="226" width="18" height="18" rx="5" fill="#8c4a1c"/>
      <rect x="118" y="232" width="22" height="20" rx="5" fill="#8c4a1c"/>
      <rect x="150" y="246" width="20" height="18" rx="5" fill="#8c4a1c"/>
      <rect x="178" y="264" width="18" height="18" rx="5" fill="#8c4a1c"/>
      <rect x="102" y="260" width="20" height="18" rx="5" fill="#8c4a1c"/>
      <rect x="136" y="268" width="22" height="18" rx="5" fill="#8c4a1c"/>
      <rect x="166" y="294" width="16" height="16" rx="4" fill="#8c4a1c"/>
      <path d="M58 492 h16 v8 h-16 z M65 492 h16 v8 h-16 z M160 492 h16 v8 h-16 z M183 492 h16 v8 h-16 z" fill="#451a03"/>
      <circle cx="38" cy="30" r="2.6" fill="#1e1b18"/>
    `
  },

  // ==================== 사물 ====================
  {
    id: "obj-bottle",
    category: "사물",
    name: "500ml 페트병",
    school: "사물",
    height: 21,
    vbW: 8,
    vbH: 21,
    svg: `
      <rect x="2.4" y="0" width="3.2" height="1.7" rx="0.4" fill="#1d4ed8"/>
      <rect x="2.2" y="1.7" width="3.6" height="0.5" fill="#1e40af"/>
      <path d="M2.5 2.2 h3 l1.7 3.6 c0.3 0.6 0.4 1.2 0.4 1.9 v11.9 c0 0.8 -0.6 1.4 -1.4 1.4 h-4.4 c-0.8 0 -1.4 -0.6 -1.4 -1.4 v-11.9 c0 -0.7 0.1 -1.3 0.4 -1.9 Z" fill="#bae6fd" stroke="#7dd3fc" stroke-width="0.3"/>
      <path d="M0.6 5.2 h6.8 v14.4 c0 0.7 -0.5 1.2 -1.2 1.2 h-4.4 c-0.7 0 -1.2 -0.5 -1.2 -1.2 Z" fill="#38bdf8" fill-opacity="0.34"/>
      <rect x="0.4" y="8.2" width="7.2" height="5.6" fill="#2563eb"/>
      <rect x="0.4" y="10.2" width="7.2" height="1.5" fill="#f8fafc"/>
      <rect x="1.5" y="5.6" width="0.9" height="13.5" rx="0.45" fill="#ffffff" fill-opacity="0.55"/>
    `
  },
  {
    id: "obj-desk",
    category: "사물",
    name: "학교 책상",
    school: "사물",
    height: 75,
    vbW: 68,
    vbH: 75,
    svg: `
      <rect x="6" y="3.5" width="3.8" height="69.5" fill="#64748b"/>
      <rect x="58.2" y="3.5" width="3.8" height="69.5" fill="#64748b"/>
      <rect x="9.8" y="56" width="48.4" height="3.2" fill="#475569"/>
      <rect x="5.4" y="72" width="5" height="3" rx="0.8" fill="#1e293b"/>
      <rect x="57.6" y="72" width="5" height="3" rx="0.8" fill="#1e293b"/>
      <rect x="9.8" y="3.5" width="48.4" height="12.5" fill="#94a3b8"/>
      <rect x="12.5" y="5.5" width="43" height="8.5" rx="1" fill="#334155"/>
      <rect x="0" y="0" width="68" height="4" rx="1" fill="#d4a373"/>
      <rect x="0" y="2.8" width="68" height="1.2" fill="#b07d4f"/>
    `
  },
  {
    id: "obj-mailbox",
    category: "사물",
    name: "우체통",
    school: "사물",
    height: 130,
    vbW: 48,
    vbH: 130,
    svg: `
      <rect x="19" y="66" width="10" height="59" fill="#475569"/>
      <rect x="24" y="66" width="5" height="59" fill="#334155"/>
      <rect x="9" y="124" width="30" height="6" rx="1.5" fill="#334155"/>
      <rect x="4" y="5" width="40" height="63" rx="3" fill="#dc2626"/>
      <rect x="38" y="5" width="6" height="63" rx="2" fill="#b91c1c"/>
      <rect x="1" y="0" width="46" height="7" rx="2" fill="#b91c1c"/>
      <rect x="1" y="0" width="46" height="2.2" rx="1" fill="#ef4444"/>
      <rect x="10" y="14" width="28" height="7" rx="1.5" fill="#1e293b"/>
      <rect x="11.5" y="15.2" width="25" height="2.2" rx="0.8" fill="#cbd5e1"/>
      <rect x="12" y="29" width="24" height="15" rx="2" fill="#f8fafc"/>
      <rect x="15" y="33" width="18" height="2.2" rx="1" fill="#dc2626"/>
      <rect x="15" y="38" width="13" height="2" rx="1" fill="#94a3b8"/>
    `
  },
  {
    id: "obj-car",
    category: "사물",
    name: "승용차",
    school: "사물",
    height: 145,
    vbW: 430,
    vbH: 145,
    svg: `
      <rect x="34" y="114" width="362" height="8" rx="4" fill="#1e293b"/>
      <path d="M138 0 L264 0 C292 0 318 16 338 44 L398 54 C416 58 426 68 428 84 L428 110 C428 118 422 122 414 122 L20 122 C10 122 4 116 4 106 L4 82 C4 68 12 58 28 54 L88 44 C104 16 118 0 138 0 Z" fill="#64748b"/>
      <path d="M6 94 L426 94 L426 112 C426 118 420 122 414 122 L20 122 C10 122 6 116 6 108 Z" fill="#475569"/>
      <path d="M138 11 L206 11 L206 47 L102 47 C114 24 126 11 138 11 Z" fill="#1e293b"/>
      <path d="M216 11 L262 11 C284 11 304 24 322 47 L216 47 Z" fill="#1e293b"/>
      <path d="M148 11 L168 11 L142 47 L122 47 Z M242 11 L260 11 L234 47 L216 47 Z" fill="#94a3b8" fill-opacity="0.28"/>
      <line x1="211" y1="47" x2="211" y2="114" stroke="#334155" stroke-width="2"/>
      <rect x="166" y="58" width="16" height="4" rx="2" fill="#cbd5e1"/>
      <rect x="242" y="58" width="16" height="4" rx="2" fill="#cbd5e1"/>
      <rect x="306" y="42" width="16" height="9" rx="4" fill="#475569"/>
      <path d="M402 62 L425 66 L426 78 L398 76 Z" fill="#fef08a"/>
      <path d="M6 62 L24 62 L22 76 L5 76 Z" fill="#ef4444"/>
      <circle cx="96" cy="115" r="35" fill="#0f172a"/>
      <circle cx="338" cy="115" r="35" fill="#0f172a"/>
      <circle cx="96" cy="115" r="30" fill="#1e293b"/>
      <circle cx="96" cy="115" r="19" fill="#cbd5e1"/>
      <circle cx="96" cy="115" r="7" fill="#64748b"/>
      <circle cx="338" cy="115" r="30" fill="#1e293b"/>
      <circle cx="338" cy="115" r="19" fill="#cbd5e1"/>
      <circle cx="338" cy="115" r="7" fill="#64748b"/>
    `
  },
  {
    id: "obj-vending",
    category: "사물",
    name: "자판기",
    school: "사물",
    height: 180,
    vbW: 100,
    vbH: 180,
    svg: `
      <rect x="10" y="174" width="12" height="6" rx="1" fill="#334155"/>
      <rect x="78" y="174" width="12" height="6" rx="1" fill="#334155"/>
      <rect x="0.75" y="0.75" width="98.5" height="173.5" rx="4" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="92" y="1" width="7" height="173" rx="2" fill="#cbd5e1"/>
      <rect x="0" y="0" width="100" height="14" rx="3" fill="#2563eb"/>
      <rect x="8" y="20" width="60" height="92" rx="2" fill="#1e293b"/>
      <rect x="11" y="23" width="54" height="86" fill="#f8fafc"/>
      <rect x="15" y="34" width="7" height="12" rx="1.5" fill="#ef4444"/>
      <rect x="25" y="34" width="7" height="12" rx="1.5" fill="#ef4444"/>
      <rect x="35" y="34" width="7" height="12" rx="1.5" fill="#3b82f6"/>
      <rect x="45" y="34" width="7" height="12" rx="1.5" fill="#3b82f6"/>
      <rect x="55" y="34" width="7" height="12" rx="1.5" fill="#10b981"/>
      <rect x="11" y="46" width="54" height="3.5" fill="#94a3b8"/>
      <rect x="15" y="61" width="7" height="14" rx="1.5" fill="#f59e0b"/>
      <rect x="25" y="61" width="7" height="14" rx="1.5" fill="#f59e0b"/>
      <rect x="35" y="61" width="7" height="14" rx="1.5" fill="#38bdf8"/>
      <rect x="45" y="61" width="7" height="14" rx="1.5" fill="#a855f7"/>
      <rect x="55" y="61" width="7" height="14" rx="1.5" fill="#ec4899"/>
      <rect x="11" y="75" width="54" height="3.5" fill="#94a3b8"/>
      <rect x="15" y="90" width="7" height="14" rx="1.5" fill="#22c55e"/>
      <rect x="25" y="90" width="7" height="14" rx="1.5" fill="#06b6d4"/>
      <rect x="35" y="90" width="7" height="14" rx="1.5" fill="#ef4444"/>
      <rect x="45" y="90" width="7" height="14" rx="1.5" fill="#64748b"/>
      <rect x="55" y="90" width="7" height="14" rx="1.5" fill="#f97316"/>
      <rect x="11" y="104" width="54" height="4" fill="#94a3b8"/>
      <path d="M11 23 L32 23 L11 66 Z" fill="#bae6fd" fill-opacity="0.28"/>
      <rect x="73" y="44" width="16" height="68" rx="2" fill="#334155"/>
      <rect x="76" y="49" width="10" height="6" rx="1" fill="#38bdf8"/>
      <rect x="76" y="60" width="10" height="4" rx="0.8" fill="#94a3b8"/>
      <rect x="76" y="70" width="10" height="14" rx="1" fill="#64748b"/>
      <rect x="76" y="94" width="10" height="12" rx="1.5" fill="#0f172a"/>
      <rect x="8" y="126" width="60" height="34" rx="3" fill="#1e293b"/>
      <rect x="12" y="130" width="52" height="18" rx="2" fill="#334155"/>
    `
  },
  {
    id: "obj-door",
    category: "사물",
    name: "방문 (표준)",
    school: "사물",
    height: 210,
    vbW: 96,
    vbH: 210,
    svg: `
      <rect x="0" y="0" width="96" height="210" fill="#a67c52"/>
      <rect x="6" y="6" width="84" height="204" fill="#7c5a38"/>
      <rect x="8" y="8" width="80" height="202" fill="#d4b08c"/>
      <rect x="18" y="20" width="60" height="72" rx="2" fill="#c49b72" stroke="#b0865c" stroke-width="2"/>
      <rect x="18" y="112" width="60" height="76" rx="2" fill="#c49b72" stroke="#b0865c" stroke-width="2"/>
      <rect x="6.5" y="34" width="3" height="11" rx="0.8" fill="#64748b"/>
      <rect x="6.5" y="162" width="3" height="11" rx="0.8" fill="#64748b"/>
      <rect x="74" y="96" width="8" height="24" rx="2" fill="#94a3b8"/>
      <rect x="64" y="102" width="16" height="4.5" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.8"/>
      <circle cx="78" cy="113" r="1.5" fill="#334155"/>
    `
  }
];