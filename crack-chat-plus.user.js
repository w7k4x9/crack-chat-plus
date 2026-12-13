// ==UserScript==
// @name         크랙 채팅 편의 기능
// @namespace    https://github.com/w7k4x9/crack-easyread
// @homepageURL  https://github.com/w7k4x9/crack-chat-plus
// @version      2.2.0
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='5.5' x2='0' y2='122.5' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0' stop-color='%232C9BFF'/%3E%3Cstop offset='1' stop-color='%23047CFF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M122.5 64.0 L122.4 68.9 L122.0 73.2 L121.5 77.2 L120.7 81.1 L119.7 84.8 L118.4 88.4 L117.0 91.9 L115.3 95.2 L113.5 98.3 L111.4 101.3 L109.1 104.1 L106.7 106.7 L104.1 109.1 L101.3 111.4 L98.3 113.5 L95.2 115.3 L91.9 117.0 L88.4 118.4 L84.8 119.7 L81.1 120.7 L77.2 121.5 L73.2 122.0 L68.9 122.4 L64.0 122.5 L59.1 122.4 L54.8 122.0 L50.8 121.5 L46.9 120.7 L43.2 119.7 L39.6 118.4 L36.1 117.0 L32.8 115.3 L29.7 113.5 L26.7 111.4 L23.9 109.1 L21.3 106.7 L18.9 104.1 L16.6 101.3 L14.5 98.3 L12.7 95.2 L11.0 91.9 L9.6 88.4 L8.3 84.8 L7.3 81.1 L6.5 77.2 L6.0 73.2 L5.6 68.9 L5.5 64.0 L5.6 59.1 L6.0 54.8 L6.5 50.8 L7.3 46.9 L8.3 43.2 L9.6 39.6 L11.0 36.1 L12.7 32.8 L14.5 29.7 L16.6 26.7 L18.9 23.9 L21.3 21.3 L23.9 18.9 L26.7 16.6 L29.7 14.5 L32.8 12.7 L36.1 11.0 L39.6 9.6 L43.2 8.3 L46.9 7.3 L50.8 6.5 L54.8 6.0 L59.1 5.6 L64.0 5.5 L68.9 5.6 L73.2 6.0 L77.2 6.5 L81.1 7.3 L84.8 8.3 L88.4 9.6 L91.9 11.0 L95.2 12.7 L98.3 14.5 L101.3 16.6 L104.1 18.9 L106.7 21.3 L109.1 23.9 L111.4 26.7 L113.5 29.7 L115.3 32.8 L117.0 36.1 L118.4 39.6 L119.7 43.2 L120.7 46.9 L121.5 50.8 L122.0 54.8 L122.4 59.1Z' fill='url%28%23g%29'/%3E%3Cpath d='M64 32c-19.9 0-36 13-36 29.3 0 9.2 5.1 17.4 13.1 22.8L38 96.5l14.9-7.6c3.5.9 7.2 1.3 11.1 1.3 19.9 0 36-13 36-29S83.9 32 64 32z' fill='%23fff'/%3E%3Cpath d='M64 47v28M50 61h28' fill='none' stroke='%231688FF' stroke-width='8' stroke-linecap='round'/%3E%3C/svg%3E
// @description  크랙 채팅을 편하게: 글자 크기·글꼴·대사 강조, 답변별 크래커, 글자수·생성 시각, 모델 상태바, 로그 저장(대화록), 대화 캡처, 수정창 붙여넣기 줄바꿈 보존을 한 스크립트로.
// @downloadURL  https://raw.githubusercontent.com/w7k4x9/crack-chat-plus/main/crack-chat-plus.user.js
// @updateURL    https://raw.githubusercontent.com/w7k4x9/crack-chat-plus/main/crack-chat-plus.user.js
// @match        https://crack.wrtn.ai/*
// @run-at       document-idle
// @require      https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      rs.igx.kr
// @connect      igx-radiosonde-api-striker.b-cdn.net
// @connect      claude-radiosonde.chyoyam.chatgpt.site
// @connect      *
// @license      MIT
// ==/UserScript==

// @namespace는 예전 설치본이 같은 스크립트로 업데이트되도록 일부러 그대로 둡니다(바꾸면 Tampermonkey가 새 스크립트로 따로 설치함).
// 기능을 한 스크립트로 묶었습니다. 설정 창(Tampermonkey 메뉴 → "설정 열기")에서 각각 켜고 끌 수 있어요.
//  1) 읽기 편하게: 채팅 글자 크기·줄 간격·글꼴, "대사" 반투명 강조 (예전 "크랙 크게 읽기")
//  2) 답변별 크래커: 답변 아래에 그 답변에 쓴 크래커 수 표시 (예전 "답변별 크래커")
//  3) 모델 상태바: 입력창 위에 모델별 점수·응답 시간 표시 (예전 "라디오존데", IGX rs.igx.kr 데이터)
//  4) 로그 저장: 대화를 TXT·HTML·MD·JSON 등으로 저장 (예전 "대화록")
//  5) 글자수·생성 시각: 메시지 아래에 「1,400자 · 날짜 시각」 (예전 "크랙 글자수·시간 배지")
//  6) 수정창 붙여넣기 줄바꿈 보존 (예전 "수정창 줄바꿈 보존")
//  7) 대화 캡처: 고른 메시지를 화면에 보이는 그대로 이미지로 (예전 "소설형 익명 캡처기"를 대신함)

(function () {
  "use strict";

  // 같은 스크립트가 Tampermonkey에 두 번 설치돼 있어도 한 번만 돌게 합니다.
  const PAGE = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  if (PAGE.__crackChatPlusLoaded) return;
  PAGE.__crackChatPlusLoaded = true;

  const APP_NAME = "크랙 채팅 편의 기능";
  const APP_VERSION = "2.2.0";

  // ---------- 공통 설정 ----------
  const DEFAULTS = {
    size: 19,
    lineHeight: 1.75,
    highlight: true,
    strength: 14,
    font: "",          // 글꼴 키 (FONTS 참고). "" = 크랙 기본
    customFont: "",    // font === "custom" 일 때 쓰는 글꼴 이름
    fontEverywhere: false, // true면 크랙 화면 전체에 글꼴 적용
    readerOn: true,
    costOn: true,
    statusOn: true,
    linefixOn: true,
  };
  const settings = {};
  for (const k in DEFAULTS) settings[k] = GM_getValue(k, DEFAULTS[k]);

  const listeners = [];
  function onSettings(fn) { listeners.push(fn); }
  function save(patch) {
    Object.assign(settings, patch);
    for (const k in patch) GM_setValue(k, patch[k]);
    listeners.forEach((fn) => { try { fn(patch); } catch (e) { console.debug("[" + APP_NAME + "]", e); } });
  }

  function setRootFlag(name, on) {
    document.documentElement.classList.toggle(name, !!on);
  }

  // =====================================================================
  // 1) 읽기 편하게 — 글자 크기 · 줄 간격 · 글꼴 · 대사 강조
  // 페이지 구조(DOM)는 건드리지 않습니다. 크기·글꼴은 CSS로, 강조는 브라우저의
  // 하이라이트 기능(CSS.highlights)으로 덧칠만 해서 크랙 메뉴/입력창에 영향이 없습니다.
  // =====================================================================
  const FONTS = [
    { key: "", label: "크랙 기본" },
    { key: "pretendard", label: "프리텐다드", family: "'Pretendard Variable', Pretendard",
      css: "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" },
    { key: "noto-sans", label: "본고딕 (Noto Sans KR)", family: "'Noto Sans KR'",
      css: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap" },
    { key: "nanum-gothic", label: "나눔고딕", family: "'Nanum Gothic'",
      css: "https://fonts.googleapis.com/css2?family=Nanum+Gothic:wght@400;700&display=swap" },
    { key: "gowun-dodum", label: "고운돋움", family: "'Gowun Dodum'",
      css: "https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap" },
    { key: "noto-serif", label: "본명조 (Noto Serif KR)", family: "'Noto Serif KR'",
      css: "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700&display=swap" },
    { key: "nanum-myeongjo", label: "나눔명조", family: "'Nanum Myeongjo'",
      css: "https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700&display=swap" },
    { key: "gowun-batang", label: "고운바탕", family: "'Gowun Batang'",
      css: "https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap" },
    { key: "malgun", label: "맑은 고딕 (PC 기본)", family: "'Malgun Gothic', '맑은 고딕'" },
    { key: "custom", label: "직접 입력 (PC에 설치된 글꼴)" },
  ];

  const FALLBACK_FAMILY = "Pretendard, 'Malgun Gothic', system-ui, sans-serif";

  function fontFamily() {
    if (!settings.font) return "";
    if (settings.font === "custom") {
      const name = String(settings.customFont || "").trim().replace(/["';{}<>\\]/g, "");
      return name ? `"${name}", ${FALLBACK_FAMILY}` : "";
    }
    const f = FONTS.find((x) => x.key === settings.font);
    return f && f.family ? `${f.family}, ${FALLBACK_FAMILY}` : "";
  }

  const loadedFontCss = new Set();
  function ensureFontLoaded() {
    const f = FONTS.find((x) => x.key === settings.font);
    if (!f || !f.css || loadedFontCss.has(f.css)) return;
    loadedFontCss.add(f.css);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = f.css;
    link.dataset.ccuFont = f.key;
    (document.head || document.documentElement).appendChild(link);
  }

  const readerStyle = document.createElement("style");
  readerStyle.id = "ccu-reader-style";
  (document.head || document.documentElement).appendChild(readerStyle);

  // 예전 "크랙 크게 읽기"(1.x)가 Tampermonkey에 따로 남아 있으면 그쪽 글자 크기 CSS를 떼어내서
  // 이 스크립트 설정만 적용되게 합니다. (예전 것은 Tampermonkey 대시보드에서 지워도 됩니다.)
  function removeOldReaderStyle() {
    document.querySelectorAll("style#crack-easyread-style").forEach((el) => el.remove());
  }

  function isDarkPage() {
    const bg = getComputedStyle(document.body).backgroundColor.match(/\d+(\.\d+)?/g);
    if (!bg) return true;
    const [r, g, b] = bg.map(Number);
    return 0.299 * r + 0.587 * g + 0.114 * b < 128;
  }

  function quoteTint() {
    const a = settings.strength / 100;
    return isDarkPage() ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 0.8})`;
  }

  function applyReaderCss() {
    if (!settings.readerOn) {
      readerStyle.textContent = "";
      return;
    }
    const tint = quoteTint();
    const family = fontFamily();
    if (family) ensureFontLoaded();
    const fontRule = !family ? "" : settings.fontEverywhere
      ? `body, body :not(svg):not(svg *):not(code):not(pre):not(kbd):not(#igx-live-popup *):not(#igx-live-settings *) { font-family: ${family} !important; }`
      : `.wrtn-markdown, .wrtn-markdown :not(code):not(pre):not(kbd) { font-family: ${family} !important; }`;
    readerStyle.textContent = `
      .wrtn-markdown,
      .wrtn-markdown p, .wrtn-markdown li, .wrtn-markdown span,
      .wrtn-markdown em, .wrtn-markdown strong, .wrtn-markdown blockquote {
        font-size: ${settings.size}px !important;
        line-height: ${settings.lineHeight} !important;
      }
      ${fontRule}
      ::highlight(crack-easyread-quote) { background-color: ${tint}; }
    `;
  }

  // "..." 와 “...” 대사를 찾습니다. 굵게/기울임 등으로 텍스트가 쪼개져 있어도 이어서 찾습니다.
  const QUOTE_RE = /"[^"\n]+"|“[^”\n]+”/g;

  function buildHighlights() {
    if (!window.CSS || !CSS.highlights) return;
    if (!settings.readerOn || !settings.highlight) {
      CSS.highlights.delete("crack-easyread-quote");
      return;
    }
    const hl = new Highlight();
    document.querySelectorAll(".wrtn-markdown p, .wrtn-markdown li").forEach((block) => {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let text = "";
      let n;
      while ((n = walker.nextNode())) {
        nodes.push([n, text.length]);
        text += n.nodeValue;
      }
      if (!/["“]/.test(text)) return;
      const locate = (i) => {
        for (let k = nodes.length - 1; k >= 0; k--) {
          if (nodes[k][1] <= i) return [nodes[k][0], i - nodes[k][1]];
        }
      };
      QUOTE_RE.lastIndex = 0;
      let m;
      while ((m = QUOTE_RE.exec(text))) {
        const start = locate(m.index);
        const end = locate(m.index + m[0].length - 1);
        const r = new Range();
        r.setStart(start[0], start[1]);
        r.setEnd(end[0], end[1] + 1);
        hl.add(r);
      }
    });
    CSS.highlights.set("crack-easyread-quote", hl);
  }

  function refreshReader() {
    removeOldReaderStyle();
    applyReaderCss();
    buildHighlights();
  }

  let readerTimer = null;
  new MutationObserver((muts) => {
    // 설정 창, 크래커 표시, 상태바 안에서 일어난 변화는 무시
    if (muts.every((m) => {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return t && t.closest && t.closest("#crack-easyread-panel, .cac-answer-cost, .ccu-answer-cost, #igx-live-popup, #igx-live-settings, #ccu-capbar");
    })) return;
    clearTimeout(readerTimer);
    readerTimer = setTimeout(refreshReader, 250);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  onSettings(refreshReader);
  refreshReader();

  // =====================================================================
  // 2) 답변별 크래커 — 답변 아래에 그 답변에 쓴 크래커 수를 표시
  //
  // 크랙의 "크래커 사용 내역"(crackers/history)과 답변이 만들어진 시각을 맞춰서 찾습니다.
  //  - 답변 ID(24자리)의 앞 8자리는 답변이 만들어지기 시작한 시각입니다.
  //  - 크래커는 답변이 다 만들어진 직후에 빠집니다.
  //  - 그래서 "이 답변이 시작된 뒤 ~ 같은 채팅의 다음 메시지(다음 턴·리롤)가 시작되기 전"에
  //    같은 작품 이름으로 빠진 크래커를 그 답변의 사용량으로 봅니다.
  // 설치 전에 만든 답변도 사용 내역에 남아 있으면 표시됩니다. 짐작한 값(모델 가격표 등)은 쓰지 않습니다.
  // 예전 "답변별 크래커"가 측정해 둔 값(cac:measured-costs)이 있으면 그 값을 먼저 씁니다.
  // =====================================================================
  function startAnswerCost() {
    const W = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    const pageFetch = (...args) => W.fetch(...args);

    const API = {
      history: "https://crack-api.wrtn.ai/crack-cash/crackers/history",
      chats: "https://crack-api.wrtn.ai/crack-gen/v3/chats",
    };
    const HISTORY_PAGE_SIZE = 20;      // 크랙 API가 한 번에 주는 최대 개수
    const HISTORY_KEY = "ccu:cracker-history:v1";
    const HISTORY_MAX = 3000;          // 로컬에 보관할 최대 내역 수
    const LEGACY_COSTS_PREFIX = "cac:measured-costs:v1:";
    const MESSAGE_GROUP_SELECTOR = "div[data-message-group-id]";
    const BADGE_CLASS = "ccu-answer-cost";
    const COMPARE_RE = /답변\s*비교\s*(\d+)\s*\/\s*(\d+)/;
    const MAX_WINDOW_MS = 15 * 60 * 1000;
    const COST_ICON_HTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false" style="pointer-events:none;display:inline-block;vertical-align:-2px"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.2 4.2A4.5 4.5 0 0 1 12 4.2A4.5 4.5 0 0 1 13.5 3.36A7 7 0 0 0 20.17 11.5A4.5 4.5 0 0 1 19.8 12A4.5 4.5 0 0 1 19.8 17.8A2 2 0 0 1 17.8 19.8A4.5 4.5 0 0 1 12 19.8A4.5 4.5 0 0 1 6.2 19.8A2 2 0 0 1 4.2 17.8A4.5 4.5 0 0 1 4.2 12A4.5 4.5 0 0 1 4.2 6.2A2 2 0 0 1 6.2 4.2ZM8 6.6L9.4 8L8 9.4L6.6 8ZM8 14.6L9.4 16L8 17.4L6.6 16ZM16 14.6L17.4 16L16 17.4L14.6 16ZM12 10.6L13.4 12L12 13.4L10.6 12Z"/></svg>';

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const idTime = (id) => (/^[a-f0-9]{24}$/i.test(String(id || "")) ? parseInt(String(id).slice(0, 8), 16) * 1000 : 0);
    const norm = (s) => String(s || "").replace(/\s+/g, "").toLowerCase();

    function getCurrentChatId() {
      const m = location.pathname.match(/\/stories\/[^/]+\/episodes\/([^/?#]+)/i);
      return m ? decodeURIComponent(m[1]) : "";
    }

    function getCookie(name) {
      const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
      return m ? decodeURIComponent(m[1]) : null;
    }

    function headers() {
      const h = { accept: "application/json, text/plain, */*", platform: "web", "wrtn-locale": "ko-KR" };
      const token = getCookie("access_token");
      if (token) h.authorization = `Bearer ${token}`;
      const wrtnId = getCookie("__w_id");
      if (wrtnId) h["x-wrtn-id"] = wrtnId;
      return h;
    }

    async function getJson(url) {
      const res = await pageFetch(url, { method: "GET", credentials: "include", headers: headers() });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    }

    // ---------- 크래커 사용 내역 (최신순, 끊김 없이 이어진 구간만 보관) ----------
    function recordOf(raw) {
      const total = Number(String(raw?.balance?.total ?? "").replace(/[^0-9.-]/g, ""));
      const t = new Date(raw?.date || raw?.createdAt || "").getTime();
      const info = (Array.isArray(raw?.usageAdditionalInfos) ? raw.usageAdditionalInfos : [])
        .map((x) => [x?.title, x?.body].filter(Boolean).join(" "))
        .filter(Boolean)
        .join(" · ");
      return {
        k: [raw?.date, raw?.title, raw?.balance?.total, raw?.consumedType, raw?.kind].join("|"),
        t: Number.isFinite(t) ? t : 0,
        amt: Number.isFinite(total) ? Math.abs(total) : 0,
        title: String(raw?.title || ""),
        chat: raw?.kind === "chat" && String(raw?.isConsumed) === "true" && (!raw?.product || /cracker/i.test(raw.product)),
        info,
      };
    }

    let hist = loadHist();
    function loadHist() {
      try {
        const v = JSON.parse(localStorage.getItem(HISTORY_KEY) || "null");
        if (v && Array.isArray(v.recs)) return { recs: v.recs, end: !!v.end };
      } catch (_) {}
      return { recs: [], end: false };
    }
    function saveHist() {
      if (hist.recs.length > HISTORY_MAX) {
        hist.recs = hist.recs.slice(0, HISTORY_MAX);
        hist.end = false;
      }
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(hist)); } catch (_) {}
    }
    const oldestTime = () => (hist.recs.length ? hist.recs[hist.recs.length - 1].t : Infinity);

    async function fetchHistoryPage(page) {
      const json = await getJson(`${API.history}?limit=${HISTORY_PAGE_SIZE}&type=all&page=${page}`);
      return (Array.isArray(json?.data) ? json.data : []).map(recordOf);
    }

    let histBusy = Promise.resolve();
    function withHist(fn) {
      const run = histBusy.then(fn, fn);
      histBusy = run.catch(() => {});
      return run;
    }

    let lastHeadAt = 0;
    // 새로 생긴 내역을 앞쪽에 붙입니다. 이미 아는 내역이 나올 때까지 최대 10페이지.
    function refreshHead() {
      return withHist(async () => {
        lastHeadAt = Date.now();
        const known = new Set(hist.recs.map((r) => r.k));
        const fresh = [];
        let overlapped = !hist.recs.length;
        for (let page = 1; page <= 10; page++) {
          const recs = await fetchHistoryPage(page);
          if (!recs.length) { overlapped = true; hist.end = true; break; }
          let hit = false;
          for (const r of recs) {
            if (known.has(r.k)) hit = true;
            else if (!hit) fresh.push(r);
          }
          if (hit || !hist.recs.length) { overlapped = true; break; }
          await sleep(120);
        }
        // 너무 오래돼서 사이가 끊겼으면 예전 보관분은 버리고 새로 시작합니다.
        hist.recs = overlapped ? fresh.concat(hist.recs) : fresh;
        if (!overlapped) hist.end = false;
        saveHist();
      });
    }

    // 보이는 답변 중 가장 오래된 것까지 내역을 뒤로 더 불러옵니다 (한 번에 최대 25페이지).
    function backfillTo(minTime) {
      return withHist(async () => {
        let shift = 0;
        for (let i = 0; i < 25 && !hist.end && oldestTime() > minTime - 60 * 1000; i++) {
          if (hist.recs.length >= HISTORY_MAX) break;
          // 앞쪽에 새 내역이 생기면 페이지가 뒤로 밀릴 뿐 빠지는 내역은 없으므로, 겹치는 건 걸러냅니다.
          const page = Math.floor(hist.recs.length / HISTORY_PAGE_SIZE) + 1 + shift;
          const recs = await fetchHistoryPage(page);
          if (!recs.length) { hist.end = true; break; }
          const known = new Set(hist.recs.map((r) => r.k));
          const oldest = oldestTime();
          const add = recs.filter((r) => !known.has(r.k) && r.t <= oldest);
          if (!add.length) {
            // 그사이 새 내역이 쌓여 페이지가 밀렸으면 한 페이지 더 뒤를 봅니다.
            shift++;
            await sleep(120);
            continue;
          }
          shift = 0;
          hist.recs = hist.recs.concat(add);
          saveHist();
          await sleep(150);
        }
      });
    }

    // ---------- 채팅 정보 · 메시지 목록 ----------
    const chatInfo = new Map();
    async function getChatTitles(chatId) {
      if (chatInfo.has(chatId)) return chatInfo.get(chatId);
      const p = getJson(`${API.chats}/${encodeURIComponent(chatId)}`)
        .then((j) => [j?.data?.story?.name, j?.data?.title].filter(Boolean))
        .catch(() => { chatInfo.delete(chatId); return []; });
      chatInfo.set(chatId, p);
      return p;
    }

    let msgCache = { chatId: "", at: 0, list: [], ids: new Set() };
    let msgInFlight = null;
    async function getMessages(chatId, needIds) {
      const fresh = msgCache.chatId === chatId && Date.now() - msgCache.at < 15000;
      const missing = needIds.some((id) => !msgCache.ids.has(id));
      if (fresh && (!missing || Date.now() - msgCache.at < 3000)) return msgCache;
      if (msgInFlight) return msgInFlight;
      msgInFlight = getJson(`${API.chats}/${encodeURIComponent(chatId)}/messages?limit=200`)
        .then((j) => {
          const raw = j?.data?.messages || j?.messages || [];
          const list = (Array.isArray(raw) ? raw : []).map((m) => ({
            id: String(m?._id || m?.id || ""),
            role: String(m?.role || "").toLowerCase(),
            parentTurnId: m?.parentTurnId || "",
          })).filter((m) => m.id);
          msgCache = { chatId, at: Date.now(), list, ids: new Set(list.map((m) => m.id)) };
          return msgCache;
        })
        .finally(() => { msgInFlight = null; });
      return msgInFlight;
    }

    // ---------- 답변 ↔ 사용 내역 맞추기 ----------
    function titleMatches(recTitle, titles) {
      const a = norm(recTitle);
      if (!a) return false;
      return titles.some((t) => {
        const b = norm(t);
        return b && (a === b || a.includes(b) || b.includes(a));
      });
    }

    function computeCosts(chatId, messages, domIds, titles) {
      const out = new Map();
      // 예전 스크립트가 직접 측정한 값
      try {
        const legacy = JSON.parse(localStorage.getItem(LEGACY_COSTS_PREFIX + chatId) || "{}");
        for (const [id, v] of Object.entries(legacy)) {
          if (Number(v?.amount) > 0) out.set(id, { amt: Number(v.amount), info: "" });
        }
      } catch (_) {}

      const assistants = messages.filter((m) => m.role === "assistant" || m.role === "ai" || m.role === "model");
      const boundaries = [...new Set(messages.map((m) => idTime(m.id)).concat(domIds.map(idTime)))]
        .filter((t) => t > 0)
        .sort((a, b) => a - b);
      const recs = hist.recs.filter((r) => r.chat && r.amt > 0 && titleMatches(r.title, titles));
      if (!recs.length) return out;

      for (const m of assistants) {
        if (out.has(m.id)) continue;
        const start = idTime(m.id);
        if (!start) continue;
        // 같은 턴의 내 메시지와 답변은 같은 초에 만들어지므로 1.5초 이후의 다음 메시지를 경계로 씁니다.
        const next = boundaries.find((t) => t > start + 1500);
        const end = Math.min(next || Infinity, start + MAX_WINDOW_MS);
        let amt = 0;
        const infos = [];
        for (const r of recs) {
          if (r.t >= start && r.t < end) {
            amt += r.amt;
            if (r.info) infos.push(r.info);
          }
        }
        if (amt > 0) out.set(m.id, { amt, info: infos.join(" / ") });
      }
      return out;
    }

    // ---------- 리롤(답변 비교) 중 지금 보이는 답변 찾기 ----------
    function parseCompareInfo(group) {
      for (const button of group.querySelectorAll('button, [role="button"]')) {
        const text = String(button.textContent || "").replace(/\s+/g, " ").trim();
        const m = text.match(COMPARE_RE);
        if (!m) continue;
        const current = Number(m[1]);
        const total = Number(m[2]);
        if (current > 0 && total > 1 && current <= total) return { button, current, total };
      }
      return null;
    }

    function resolveDisplayedId(group, compareInfo, messages) {
      const domId = String(group.getAttribute("data-message-group-id") || "").trim();
      if (!compareInfo) return domId;
      const anchor = messages.find((m) => m.id === domId);
      if (!anchor || !anchor.parentTurnId) return "";
      const variants = messages
        .filter((m) => m.role === "assistant" && m.parentTurnId === anchor.parentTurnId)
        .sort((a, b) => idTime(a.id) - idTime(b.id));
      if (variants.length !== compareInfo.total) return "";
      return variants[compareInfo.current - 1]?.id || "";
    }

    // ---------- 표시 ----------
    function findActionHost(group, compareInfo) {
      const optionButton = group.querySelector('button[aria-label="메시지 옵션"], button[aria-label*="메시지 옵션"], button[aria-label*="옵션"]');
      const rows = Array.from(group.querySelectorAll('div.flex.items-center.justify-between, div[class*="justify-between"]'));
      for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i];
        if (!row.contains(optionButton) && !row.contains(compareInfo?.button)) continue;
        const left = Array.from(row.children).find((child) => {
          if (!(child instanceof HTMLElement)) return false;
          const d = getComputedStyle(child).display;
          return d === "flex" || d === "inline-flex";
        });
        return left || row;
      }
      return optionButton?.parentElement || compareInfo?.button?.parentElement || null;
    }

    function removeBadge(group) {
      group.querySelectorAll(`.${BADGE_CLASS}`).forEach((b) => b.remove());
    }

    function placeBadge(group, host, messageId, cost) {
      let badge = group.querySelector(`.${BADGE_CLASS}`);
      if (!badge) {
        badge = document.createElement("span");
        badge.className = BADGE_CLASS;
        badge.innerHTML = COST_ICON_HTML;
        const amount = document.createElement("span");
        amount.className = `${BADGE_CLASS}-amount`;
        badge.appendChild(amount);
      }
      if (badge.parentElement !== host) host.insertBefore(badge, host.firstChild);
      const text = `${cost.amt.toLocaleString("ko-KR")}개`;
      const title = `이 답변에 쓴 크래커: ${text}${cost.info ? ` (${cost.info})` : ""}`;
      if (badge.dataset.messageId !== messageId) badge.dataset.messageId = messageId;
      if (badge.title !== title) badge.title = title;
      const amountEl = badge.querySelector(`.${BADGE_CLASS}-amount`);
      if (amountEl.textContent !== text) amountEl.textContent = text;
    }

    GM_addStyle(`
      .${BADGE_CLASS} {
        display: inline-flex; align-items: center; flex: 0 0 auto; gap: 3px; margin-right: 6px;
        color: var(--icon_tertiary, var(--text-tertiary, #888));
        font-family: Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 12px; font-weight: 600; line-height: 1; letter-spacing: -0.01em; opacity: .86;
        user-select: none; white-space: nowrap; cursor: default;
      }
      .${BADGE_CLASS} svg { flex: 0 0 auto; }
      .${BADGE_CLASS}-amount { line-height: 14px; }
      html.ccu-cost-off .${BADGE_CLASS} { display: none !important; }
      /* 예전 "답변별 크래커" 스크립트가 아직 켜져 있으면 그쪽 표시는 숨깁니다 (두 번 보이지 않게). */
      html:not(.ccu-cost-off) .cac-answer-cost { display: none !important; }
    `);

    let renderTimer = 0;
    let renderSeq = 0;
    let retryCount = 0;
    let lastChatId = "";

    async function render() {
      if (!settings.costOn) return;
      const seq = ++renderSeq;
      const chatId = getCurrentChatId();
      if (chatId !== lastChatId) { lastChatId = chatId; retryCount = 0; }
      if (!chatId) return;
      const groups = Array.from(document.querySelectorAll(MESSAGE_GROUP_SELECTOR));
      if (!groups.length) return;
      const domIds = groups.map((g) => String(g.getAttribute("data-message-group-id") || "").trim()).filter(Boolean);

      const [titles, msgs] = await Promise.all([getChatTitles(chatId), getMessages(chatId, domIds)]);
      if (seq !== renderSeq || chatId !== getCurrentChatId()) return;
      const messages = msgs.chatId === chatId ? msgs.list : [];

      // 보이는 답변 시각까지 내역 확보
      const visibleTimes = domIds.map(idTime).filter((t) => t > 0);
      const newestVisible = Math.max(0, ...visibleTimes);
      const oldestVisible = Math.min(...visibleTimes);
      const newestKnown = hist.recs.length ? hist.recs[0].t : 0;
      if (!hist.recs.length || (newestVisible > newestKnown && Date.now() - lastHeadAt > 4000)) {
        await refreshHead().catch((e) => console.debug("[답변별 크래커] 내역 불러오기 실패:", e));
      }
      if (oldestTime() > oldestVisible) {
        await backfillTo(oldestVisible).catch((e) => console.debug("[답변별 크래커] 이전 내역 불러오기 실패:", e));
      }
      if (seq !== renderSeq || chatId !== getCurrentChatId()) return;

      const costs = computeCosts(chatId, messages, domIds, titles);
      let waitingRecent = false;
      for (const group of groups) {
        const compareInfo = parseCompareInfo(group);
        const id = resolveDisplayedId(group, compareInfo, messages);
        const cost = id ? costs.get(id) : null;
        const host = cost ? findActionHost(group, compareInfo) : null;
        if (!cost || !host) {
          removeBadge(group);
          const isAssistant = messages.some((m) => m.id === id && m.role === "assistant");
          if (isAssistant && Date.now() - idTime(id) < 10 * 60 * 1000) waitingRecent = true;
          continue;
        }
        placeBadge(group, host, id, cost);
      }

      // 방금 만든 답변은 크래커가 빠지기까지 잠깐 걸리므로 몇 번 더 확인합니다.
      if (waitingRecent && retryCount < 8) {
        retryCount++;
        lastHeadAt = 0;
        scheduleRender(Math.min(30000, 2500 * retryCount));
      } else if (!waitingRecent) {
        retryCount = 0;
      }
    }

    function scheduleRender(delay = 300) {
      clearTimeout(renderTimer);
      renderTimer = setTimeout(() => {
        render().catch((e) => console.debug("[답변별 크래커] 표시 갱신 실패:", e));
      }, delay);
    }

    let lastGroupSig = "";
    new MutationObserver((muts) => {
      if (!settings.costOn) return;
      for (const m of muts) {
        const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        if (!t || t.closest?.(`.${BADGE_CLASS}`)) continue;
        if (m.type === "childList" && [...m.addedNodes, ...m.removedNodes].every((n) => n.nodeType === 1 && n.classList?.contains(BADGE_CLASS))) continue;
        if (t.closest?.(MESSAGE_GROUP_SELECTOR) || t === document.body || t.tagName === "MAIN") {
          // 새 메시지가 생기면 목록 캐시를 바로 비웁니다.
          const sig = Array.from(document.querySelectorAll(MESSAGE_GROUP_SELECTOR)).slice(0, 3)
            .map((g) => g.getAttribute("data-message-group-id")).join(",");
          if (sig !== lastGroupSig) { lastGroupSig = sig; retryCount = 0; }
          scheduleRender(m.type === "childList" ? 300 : 800);
          return;
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });

    document.addEventListener("click", (e) => {
      const t = e.target?.closest?.('button, [role="button"], [role="menuitem"]');
      if (!t) return;
      if (COMPARE_RE.test(String(t.textContent || "")) || t.getAttribute("role") === "menuitem") {
        scheduleRender(80);
        setTimeout(() => scheduleRender(0), 450);
      }
    }, true);

    let lastPath = location.pathname;
    setInterval(() => {
      if (location.pathname !== lastPath) {
        lastPath = location.pathname;
        document.querySelectorAll(`.${BADGE_CLASS}`).forEach((b) => b.remove());
        scheduleRender(300);
      }
    }, 700);

    onSettings((patch) => {
      if ("costOn" in patch) {
        setRootFlag("ccu-cost-off", !settings.costOn);
        if (settings.costOn) scheduleRender(0);
      }
    });

    scheduleRender(0);
    return { refresh: () => { lastHeadAt = 0; scheduleRender(0); } };
  }

  // =====================================================================
  // 4) 대화록 — 「로그 저장」 (Crack Transcript 1.3.1을 옮겨 옴, 창은 맥 스타일로 바꿈)
  // =====================================================================
  const transcriptApi = { open: null, placeRow: null, extraRow: null };
  function startTranscript() {

/*
 * 평소에는 일하지 않아요. 페이지를 감시하는 코드가 없고, 네트워크 요청도 하지 않아요.
 * 하는 일은 두 가지뿐이에요.
 *   - 클릭할 때(채팅방 이동, 오른쪽 패널 열기 등) 몇 초 동안 0.5초마다 패널에 「로그 저장」 줄이 있는지 보고, 없으면 넣어요.
 *     (방을 옮기면 크랙이 주소를 바꾼 뒤 조금 있다가 패널을 새로 갈아 끼우기 때문이에요.)
 *   - 그 줄이나 Tampermonkey 메뉴의 「로그 저장」을 눌러 저장할 때만 크랙 공식 API(읽기 전용)를 불러요.
 *       GET /crack-gen/v3/chats/:chatId/messages?limit&cursor[&sortOrder=asc]
 *                                                                대화 (최신부터, 전체 저장은 처음부터도 같이, 커서로 다음 페이지)
 *       GET /crack-gen/v3/chats/:chatId                          방 정보 (작품명, 유저노트, 모델)
 *       GET /crack-gen/v3/chats/:chatId/summaries?limit=20&type=longTerm&orderBy=newest|oldest&filter=all&cursor
 *                                                                장기기억 (20개씩, 최신·오래된 쪽 양 끝에서 같이)
 */
(() => {
    'use strict';

    const APP = { name: 'Crack Transcript', version: '1.3.1' };
    const API = 'https://crack-api.wrtn.ai/crack-gen';
    // Page sizes, largest first. The messages API sends up to 5,000 messages in one request (measured 2026-10-20:
    // a 2,631-message chat came in one 0.46 s request, where 500 per page took six requests and about 1.4 s).
    const PAGE_LIMITS = [5000, 2000, 500, 200, 100, 20], PAGE_GAP_MS = 30;
    const MEMORY_PAGE = 20, MEMORY_MAX_PAGES = 500; // the summaries API refuses more than 20 per page
    const DEFAULTS = Object.freeze({
        mode: 'all', recent: 50, from: 1, to: 100, format: 'txt',
        info: true, memory: true, stats: true, alts: false,
        split: false, splitSize: 1000, zip: false,
        clean: { on: true, imageMarkdown: true, imageUrls: true, comments: true, blankLines: true, markdown: false, wishInject: true, loreOoc: true, codeFence: 'keep' },
    });
    const net = { fetch: (...args) => fetch(...args) };
    const hasDom = typeof document !== 'undefined';

    // ---------- small helpers ----------
    const wait = (ms, signal) => new Promise((resolve, reject) => {
        const t = setTimeout(resolve, ms);
        signal?.addEventListener('abort', () => { clearTimeout(t); reject(new DOMException('cancelled', 'AbortError')); }, { once: true });
    });
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const pad = n => String(n).padStart(2, '0');
    const stamp = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
    const fmtDate = d => d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}` : '—';
    const num = n => Number(n || 0).toLocaleString('ko-KR');
    // Cut by characters, not UTF-16 units, so an emoji is never split in half.
    const fileSafe = s => Array.from(String(s || '크랙 대화').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 60).join('').trim() || '크랙 대화';
    const oneLine = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
    const cancelled = () => new DOMException('cancelled', 'AbortError');
    // Long jobs (cleaning and writing a huge chat) pause about every 50 ms, so the page keeps painting and taking
    // input, and 취소 gets through. The pause is a posted message, not a timer: a hidden tab runs timers once a second
    // (once a minute after 5 minutes), which would stretch a big save to minutes.
    let breath = 0;
    async function breathe(signal) {
        if (performance.now() - breath < 50) return;
        await new Promise(resolve => { const ch = new MessageChannel(); ch.port1.onmessage = () => { ch.port1.close(); resolve(); }; ch.port2.postMessage(0); });
        if (signal?.aborted) throw cancelled();
        breath = performance.now();
    }
    // File text is collected as string pieces, never one huge string (a very long chat would hit the browser's maximum
    // string length). Every ~2M characters the pieces so far become one Blob part, so a long chat is not held twice
    // (as strings and as Blob data) while its file is made. done() returns the Blob parts.
    function pieces(...first) {
        const parts = [], cur = [];
        let chars = 0;
        const flush = () => { if (cur.length) parts.push(new Blob(cur)); cur.length = 0; chars = 0; };
        const push = (...xs) => { for (const x of xs) { cur.push(x); chars += x.length; } if (chars > 1 << 21) flush(); };
        push(...first);
        return { push, done() { flush(); return parts; } };
    }
    // A Mongo-style id starts with its creation time in seconds; messages carry no other timestamp.
    const idTime = id => /^[0-9a-f]{24}$/i.test(id || '') ? new Date(parseInt(id.slice(0, 8), 16) * 1000) : null;

    function readToken() {
        if (!hasDom) return '';
        const m = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : '';
    }
    function routeChat(path = hasDom ? location.pathname : '') {
        const m = String(path).match(/\/stories\/([^/]+)\/episodes\/([0-9a-f]{24})/i);
        return m ? { storyId: m[1], chatId: m[2] } : null;
    }

    // ---------- API ----------
    // `quick`: a server error or a dropped connection is not retried here but thrown at once (with `status` or
    // `network`), so the caller can ask again with a smaller page instead of waiting through the back-off.
    async function api(path, { signal, quick = false } = {}) {
        for (let attempt = 0; ; attempt++) {
            let res;
            try {
                res = await net.fetch(API + path, { headers: { accept: 'application/json, text/plain, */*', authorization: `Bearer ${readToken()}`, platform: 'web', 'wrtn-locale': 'ko-KR' }, signal });
            } catch (error) {
                if (signal?.aborted) throw error;
                if (attempt >= 5 || quick) { const e = new Error(`네트워크 오류로 받지 못했어요 (${error.message})`); e.network = true; throw e; }
                await wait(Math.min(15000, 800 * 2 ** attempt), signal);
                continue;
            }
            if (res.ok) { const body = await res.json(); return body && typeof body === 'object' && 'data' in body ? body.data : body; }
            if (res.status === 401 && attempt < 1) { await wait(1500, signal); continue; } // the page may refresh its token meanwhile
            if ((res.status === 429 || (res.status >= 500 && !quick)) && attempt < 6) {
                const after = Number(res.headers.get('retry-after'));
                await wait(after > 0 ? Math.min(after, 30) * 1000 : Math.min(15000, 800 * 2 ** attempt), signal);
                continue;
            }
            const error = new Error(res.status === 401 ? '로그인이 풀렸어요. 크랙을 새로고침한 뒤 다시 눌러 주세요.' : `크랙 서버가 요청을 거절했어요 (HTTP ${res.status}).`);
            error.status = res.status;
            throw error;
        }
    }

    // Only what the files need is kept; the rest of each page is dropped as it arrives (long chats stay light).
    const slim = m => ({ _id: m._id, role: m.role, content: m.content, turnId: m.turnId, parentTurnId: m.parentTurnId, status: m.status, reroll: m.reroll, isPrologue: m.isPrologue, crackerModel: m.crackerModel, situationImages: m.situationImages, images: m.images, imageUrls: m.imageUrls });

    // The smallest page size that holds `n` messages (sizes are listed largest first).
    const pageFor = n => PAGE_LIMITS.reduce((best, size) => size >= n ? size : best, PAGE_LIMITS[0]);

    // Messages, newest first. Each end of the chat is a chain of pages following its own cursor: the newest end (the
    // API's own order) and, for a whole chat longer than the first page, the oldest end too (`sortOrder=asc`). From the
    // second round both ends are asked at the same time until they meet (a message the other end already has) or one of
    // them reads through to the other end, so a very long chat takes half the rounds; a chat that fits in the first page
    // is asked once. With `enough(newest part)` only the newest end is read, until it says so.
    // Pages start at `first` messages and grow to the largest size. A size the server refuses or fails on steps down
    // and the same page is asked again; a failure after that keeps the part received from the newest end on the
    // error, so it can still be saved. A server that repeats a page (same cursor, nothing new) stops the paging the
    // same way instead of being asked again and again.
    async function fetchMessages(chatId, { enough, first = PAGE_LIMITS[0], onProgress, signal } = {}) {
        const ends = [false, true].map(asc => ({ asc, list: [], cursor: null, cursors: new Set(), done: asc && Boolean(enough) }));
        const newest = ends[0].list, owner = new Map(); // message id → index of the end that has it
        let size = Math.max(0, PAGE_LIMITS.indexOf(first)), shrunk = false, pages = 0;
        for (;;) {
            let got;
            try {
                got = await Promise.all(ends.map(e => e.done || (e.asc && !pages) ? null : api(`/v3/chats/${chatId}/messages?limit=${PAGE_LIMITS[size]}${e.asc ? '&sortOrder=asc' : ''}${e.cursor ? `&cursor=${encodeURIComponent(e.cursor)}` : ''}`, { signal, quick: size < PAGE_LIMITS.length - 1 })));
            } catch (error) {
                if (signal?.aborted) throw error;
                // A smaller page if the server refuses or fails on a big one (when it is only busy, api() already waited).
                if (size < PAGE_LIMITS.length - 1 && (error.network || [400, 413, 422].includes(error.status) || error.status >= 500)) { size++; shrunk = true; continue; }
                error.partial = newest;
                throw error;
            }
            pages++;
            let met = false;
            for (const [i, e] of ends.entries()) {
                const data = got[i];
                if (!data) continue;
                const list = Array.isArray(data.messages) ? data.messages : [];
                const before = e.list.length;
                for (const m of list) {
                    if (!m || !m._id) continue;
                    const has = owner.get(m._id);
                    if (has === undefined) { owner.set(m._id, i); e.list.push(slim(m)); }
                    else if (has !== i) met = true;
                }
                const next = data.nextCursor ? String(data.nextCursor) : '';
                if (!data.hasNext || !next || !list.length) { e.done = true; met = true; continue; }
                if (!met && (e.list.length === before || e.cursors.has(next))) {
                    const error = new Error('크랙 서버가 같은 페이지를 되풀이해서 받기를 멈췄어요.');
                    error.partial = newest;
                    throw error;
                }
                e.cursors.add(next);
                e.cursor = next;
            }
            onProgress?.(owner.size, pages);
            // The oldest end runs oldest first: turned around, it continues the newest end down to the first message.
            if (met) return { messages: newest.concat(ends[1].list.reverse()), complete: true };
            if (enough?.(newest)) return { messages: newest, complete: false };
            if (size && !shrunk) size--;
            await wait(PAGE_GAP_MS, signal);
        }
    }

    async function fetchChat(chatId, opts, signal) {
        if (!opts.info) return { chat: null };
        try { return { chat: await api(`/v3/chats/${chatId}`, { signal }) }; }
        catch (error) { if (signal?.aborted) throw error; return { chat: null, chatError: error.message }; }
    }

    // Long-term memories, 20 per page (the most the API gives). Both ends are read at the same time, newest first and
    // oldest first (orderBy=oldest), each following its own cursor, until they meet, one of them reads through, or the
    // count the server reports is reached, so a long list takes half the rounds. Returned oldest first, so they read in
    // story order. When a later page fails, the pages already received are kept (`failure` says why).
    async function fetchMemories(chatId, { signal } = {}) {
        const got = new Map(), ends = ['newest', 'oldest'].map(order => ({ order, cursor: null, cursors: new Set(), done: false }));
        let total = 0, failure = '';
        for (let page = 0; page < MEMORY_MAX_PAGES; page++) {
            let res;
            try {
                res = await Promise.all(ends.map(e => e.done ? null : api(`/v3/chats/${chatId}/summaries?limit=${MEMORY_PAGE}&type=longTerm&orderBy=${e.order}&filter=all${e.cursor ? `&cursor=${encodeURIComponent(e.cursor)}` : ''}`, { signal })));
            } catch (error) {
                if (signal?.aborted || !got.size) throw error;
                failure = error.message;
                break;
            }
            let met = false;
            for (const [i, e] of ends.entries()) {
                const data = res[i];
                if (!data) continue;
                const items = Array.isArray(data.summaries) ? data.summaries : [];
                total = Math.max(total, Number(data.totalCount) || 0);
                for (const s of items) {
                    if (!s || !s._id) continue;
                    if (got.has(s._id)) { met = true; continue; }
                    const at = s.createdAt ? new Date(s.createdAt) : idTime(s._id);
                    got.set(s._id, { id: s._id, title: oneLine(s.title), summary: oneLine(s.summary), createdAt: at && !isNaN(at) ? at : null });
                }
                const next = data.nextCursor ? String(data.nextCursor) : '';
                if (!next || !items.length || e.cursors.has(next)) { e.done = true; met = true; continue; }
                e.cursors.add(next);
                e.cursor = next;
            }
            if (met || (total && got.size >= total)) break;
            await wait(PAGE_GAP_MS, signal);
        }
        // Oldest first; memories made in the same moment keep the order of their ids (ids grow with time).
        const list = [...got.values()].sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
        return { memories: list, total: Math.max(total, list.length), failure };
    }

    // ---------- thread ----------
    // The list is newest first. Following parentTurnId back from the newest message gives the line the chat really
    // took; other assistant messages with the same parent are rerolls (other versions).
    function buildThread(messages) {
        const byTurn = new Map(), children = new Map();
        for (const m of messages) {
            if (m.turnId && !byTurn.has(m.turnId)) byTurn.set(m.turnId, m);
            const key = m.parentTurnId || '';
            if (!children.has(key)) children.set(key, []);
            children.get(key).push(m);
        }
        const chain = [], seen = new Set();
        let cur = messages[0] || null;
        while (cur && !seen.has(cur.turnId)) { seen.add(cur.turnId); chain.push(cur); cur = cur.parentTurnId ? byTurn.get(cur.parentTurnId) : null; }
        chain.reverse();
        const rooted = Boolean(chain.length && !chain[0].parentTurnId);
        return { chain, children, rooted, onChain: seen };
    }

    function normalize(m) {
        const images = [];
        for (const src of [m.situationImages, m.images, m.imageUrls]) {
            if (!Array.isArray(src)) continue;
            for (const it of src) { const url = typeof it === 'string' ? it : it?.url || it?.imageUrl || it?.src; if (url) images.push(String(url)); }
        }
        return {
            id: m._id, turnId: m.turnId || '', parentTurnId: m.parentTurnId || '', role: m.role === 'user' ? 'user' : 'assistant',
            content: String(m.content ?? ''), createdAt: idTime(m._id), status: m.status || '', reroll: m.reroll === true,
            prologue: m.isPrologue === true, model: m.crackerModel || '', images,
        };
    }

    // Turn = a user message and the replies that follow it. The opening message of the chat (no parent) is the
    // prologue; a reply at the head of a cut-off history is not, it is the tail of a turn whose start was not read.
    function toTurns(thread) {
        const turns = [];
        let cur = null;
        for (const raw of thread.chain) {
            const m = normalize(raw);
            if (m.role === 'user' || !cur) {
                cur = { no: null, user: m.role === 'user' ? m : null, replies: [], alts: [], prologue: m.role !== 'user' && (m.prologue || !m.parentTurnId) };
                turns.push(cur);
                if (m.role === 'user') continue;
            }
            cur.replies.push(m);
        }
        // Other versions: off-line assistant messages under the same parent as any reply of the turn (a reroll of a
        // continuation hangs under the reply before it).
        for (const t of turns) {
            if (!t.replies.length) continue;
            const parents = new Set(t.replies.map(r => r.parentTurnId || ''));
            t.alts = [...parents].flatMap(p => thread.children.get(p) || [])
                .filter(x => x.role !== 'user' && !thread.onChain.has(x.turnId))
                .map(normalize)
                .sort((a, b) => (a.createdAt?.getTime() || 0) - (b.createdAt?.getTime() || 0));
        }
        return turns;
    }

    function numberTurns(turns, base) {
        // base = the number the first user turn gets (null when unknown: the history before it was not read).
        let n = base;
        for (const t of turns) {
            if (t.prologue) { t.no = n === null ? null : 0; t.label = '프롤로그'; continue; }
            t.no = n === null ? null : n;
            if (n !== null) n++;
        }
        // `rel` is the order within the selection; files use it when the real number is unknown, so split parts and
        // every format count the same way.
        let rel = 1;
        for (const t of turns) if (!t.prologue) { t.rel = rel; t.label = t.no === null ? `최근 ${rel}` : `${t.no}턴`; rel++; }
        return turns;
    }
    const turnNo = t => t.no !== null ? t.no : t.prologue ? 0 : t.rel;

    // ---------- selection by mode ----------
    function pickTurns(mode, opts, fetched, checkpoint) {
        const thread = buildThread(fetched.messages);
        const turns = toTurns(thread);
        const note = [];
        if (mode === 'all' || mode === 'range') {
            if (!thread.rooted) note.push('대화 처음까지 다 받지 못해서 번호를 확정하지 못했어요.');
            numberTurns(turns, thread.rooted ? 1 : null);
            if (mode === 'range') {
                const a = Math.max(0, Number(opts.from) || 0), b = Math.max(a, Number(opts.to) || a);
                return { turns: turns.filter(t => t.no !== null && t.no >= a && t.no <= b), note, newest: false };
            }
            return { turns, note, newest: true };
        }
        if (mode === 'recent') {
            const want = Math.max(1, Number(opts.recent) || 1);
            const keep = turns.filter(t => !t.prologue).slice(-want);
            // Without the start of the chat, real numbers can still come from the saved point when it was received.
            const at = !thread.rooted && Number.isFinite(checkpoint.no) && checkpoint.userTurnId ? turns.findIndex(t => t.user?.turnId === checkpoint.userTurnId) : -1;
            if (thread.rooted) numberTurns(turns, 1);
            else if (at >= 0) numberTurns(turns, checkpoint.no - turns.slice(0, at).filter(t => !t.prologue).length);
            else numberTurns(keep, null); // unknown numbers: count within the file
            if (keep.length && keep[0].no === null) {
                note.push('대화 처음까지 받지 않아서 턴 번호는 이번 파일 안의 순서예요.');
                // A saved point with a real number is worth more than one without: keep it.
                if (Number.isFinite(checkpoint.no)) return { turns: keep, note, newest: false };
            }
            return { turns: keep, note, newest: true };
        }
        // mode === 'new': everything after the saved point.
        const idx = turns.findIndex(t => (checkpoint.userTurnId && t.user?.turnId === checkpoint.userTurnId) || (!checkpoint.userTurnId && t.prologue));
        if (idx < 0) return { turns: [], note: ['저장해 둔 지점을 대화에서 찾지 못했어요. 「전체」로 한 번 저장해 주세요.'], newest: false, lost: true };
        const savedTurn = turns[idx];
        const lastReply = savedTurn.replies[savedTurn.replies.length - 1];
        // The saved last turn counts again when its reply was regenerated or continued after saving.
        const from = lastReply && lastReply.turnId !== checkpoint.leafTurnId ? idx : idx + 1;
        if (from === idx) note.push('저장 뒤에 마지막 턴의 답변이 바뀌어서 그 턴도 다시 넣었어요.');
        // The prologue opens the chat, so the turn after it is always 1, whatever number was stored with it.
        const baseNo = savedTurn.prologue ? 1 : Number.isFinite(checkpoint.no) ? checkpoint.no : null;
        numberTurns(baseNo === null ? turns.slice(from) : turns.slice(idx), baseNo);
        if (baseNo === null) note.push('이전 저장의 턴 번호를 몰라서 이번 파일 안의 순서로 표시했어요.');
        return { turns: turns.slice(from), note, newest: true };
    }

    // ---------- cleaning (applied to every message before saving) ----------
    const FENCE = /^\s*```/;
    // ```text``` opening and closing on one line is an inline span (bots use it for status lines), not a fence.
    const FENCE_SPAN = /^\s*```(.*?)```(.*)$/;
    // Whole ``` blocks; an opening fence that never closes is kept as it is, and so is a line that only starts with
    // an inline span.
    function dropCodeBlocks(text) {
        const kept = [];
        let held = null;
        for (const line of text.split('\n')) {
            if (held) { held.push(line); if (/^\s*```\s*$/.test(line)) held = null; continue; }
            if (FENCE.test(line)) { if (/^\s*```.+```\s*$/.test(line)) continue; if (!FENCE_SPAN.test(line)) { held = [line]; continue; } }
            kept.push(line);
        }
        if (held) kept.push(...held);
        return kept.join('\n');
    }
    // An image address may hold one level of (parentheses).
    const IMG_DEST = String.raw`(?:[^()\n]|\([^()\n]*\))*`;
    // Pieces the decoration rule leaves alone: linked images, images, links (their text is still cleaned), inline
    // code (its marks go) and bare addresses, whose _ and * belong to the address. A private-use character already in
    // the text is kept the same way, so the placeholders below always come back in order.
    const SLOT = '';
    const KEEP = new RegExp(`(${[
        String.raw`\[!\[[^\]\n]*\]\(${IMG_DEST}\)\]\(${IMG_DEST}\)`,
        String.raw`!\[[^\]\n]*\]\(${IMG_DEST}\)`,
        String.raw`\[[^\]\n]+\]\([^)\n]+\)`,
        '`[^`\\n]+`',
        String.raw`https?:\/\/[^\s<>]+`,
        SLOT,
    ].join('|')})`, 'g');
    // Keeps the words, drops the decoration: headings, quotes, links, inline code, bold, italic, strike. _x_ counts
    // as italic only on word edges, so ㅠ_ㅠ or snake_case stay as written.
    // [mark, rule, replacement]: a rule runs only when its mark is in the text (most pieces have few or none), so a
    // new rule must come with its mark.
    const PLAIN = [
        ['**', /\*\*([^*\n]+)\*\*/g, '$1'],
        ['__', /(^|[^\p{L}\p{N}_])__([^_\n]+)__(?![\p{L}\p{N}_])/gu, '$1$2'],
        ['*', /(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1$2'],
        ['_', /(^|[^\p{L}\p{N}_])_([^_\n]+)_(?![\p{L}\p{N}_])/gu, '$1$2'],
        ['~~', /~~([^~\n]+)~~/g, '$1'],
    ];
    const plainText = s => PLAIN.reduce((t, [mark, re, to]) => t.includes(mark) ? t.replace(re, to) : t, s);
    // The kept pieces are parked as placeholders while the rules run over the whole line, so a mark that wraps a link
    // or code (**[링크](주소)**, *`코드`*) still pairs up. An address gives back trailing * _ ~, which close such a mark
    // (autolinks end before them too).
    const keepBack = p => p[0] === '`' ? p.slice(1, -1) : p[0] === '[' && p[1] !== '!' ? plainText(p.replace(/^\[([^\]\n]+)\]\([^)\n]+\)$/, '$1').replace(/`([^`\n]+)`/g, '$1')) : p;
    const plainLine = line => {
        const kept = [];
        const body = line.replace(/^\s{0,3}#{1,6}\s+/, '').replace(/^\s{0,3}>\s?/, '').replace(KEEP, p => {
            const tail = p[0] === 'h' ? /[*_~]+$/.exec(p)?.[0] || '' : '';
            kept.push(tail ? p.slice(0, -tail.length) : p);
            return SLOT + tail;
        });
        let i = 0;
        return plainText(body).replace(new RegExp(SLOT, 'g'), () => keepBack(kept[i++]));
    };
    const IMAGE_URL_LINE = /^\s*https?:\/\/\S+\.(?:png|jpe?g|webp|gif|avif|svg)(?:\?\S*)?\s*$/i;
    const IMAGE_URL_LINES = /^[ \t]*https?:\/\/\S+\.(?:png|jpe?g|webp|gif|avif|svg)(?:\?\S*)?[ \t]*$/gim;
    // An image, or an image wrapped in a link (counted and removed as one).
    const IMAGE_MD = new RegExp(String.raw`\[!\[[^\]\n]*\]\((${IMG_DEST})\)\]\(${IMG_DEST}\)|!\[[^\]\n]*\]\((${IMG_DEST})\)`, 'g');
    const COMMENT_LINE = /^\s*\[(?:\/\/|comment)\]:\s*#\s*\(.*\)\s*$/i;
    const urlOf = inner => { const s = String(inner).trim(); const u = s[0] === '<' ? s.slice(1, s.indexOf('>') > 0 ? s.indexOf('>') : undefined) : s.split(/\s+/)[0]; return /^https?:\/\//i.test(u) ? u : ''; };

    // Reference blocks other extensions hide inside messages. Only whole blocks go (an opening marker with its own
    // closing marker), and a block never reaches across another opening marker of the same kind, so a lone broken
    // marker cannot swallow the story around it. Markers may be raw or HTML-escaped (&lt;!-- … --&gt;), and a \ or ?
    // in front of a marker at the start of a line belongs to it (one ending a sentence stays).
    const OPEN = '(?:<|&lt;)', CLOSE = '(?:>|&gt;)';
    const WISH_FAMILIES = 'RP_CONTEXT_MANAGER|WISH_SESSION_SETUP|RP_CTX';
    const hiddenComment = families => new RegExp(`(?:(^|\\n)[\\\\?])?${OPEN}!--\\s*(${families})(?:_START)?\\b(?:(?!${OPEN}!--\\s*\\2(?:_START)?\\b)[\\s\\S])*?\\2_END\\s*--${CLOSE}`, 'gi');
    const tagBlock = name => new RegExp(`${OPEN}${name}\\b(?:(?!${OPEN}${name}\\b)[\\s\\S])*?${OPEN}\\/${name}\\s*${CLOSE}`, 'gi');
    // Wish RP Manager · Core: context/memory notes, the first-message session setup, cognition notes and their
    // older one-line form. [rule, replacement]
    const WISH_RULES = [
        [hiddenComment(WISH_FAMILIES), (all, nl) => nl || ''],
        [tagBlock('rp_context_manager'), ''],
        [/^[ \t]*\[\/\/\]:[ \t]*#[ \t]*\(RP_COG_V1\|[^\n]*\)[ \t]*(?:\n|$)/gim, ''],
    ];
    const LORE_RULES = [[tagBlock('ooc_lore_context'), '']];
    // Nested blocks of one kind come off from the inside out, a few passes at most.
    const stripBlocks = (text, rules) => {
        for (let pass = 0; pass < 8; pass++) {
            const before = text;
            for (const [re, to] of rules) text = text.replace(re, to);
            if (text === before) break;
        }
        return text;
    };
    // Plain HTML comments. While the Wish rule is on, a Wish marker left in the text is a broken block kept on
    // purpose, so no comment may start there (it would run to any later --> and take the story with it).
    const COMMENTS = /<!--[\s\S]*?-->/g;
    const COMMENTS_NOT_WISH = new RegExp(`<!--(?!\\s*(?:${WISH_FAMILIES})(?![A-Za-z0-9]))[\\s\\S]*?-->`, 'gi');

    // `cut` (optional) collects the addresses of images taken out of the text, so the statistics still count them.
    function cleanContent(input, c, cut) {
        let text = String(input ?? '').replace(/\r\n?/g, '\n').replace(/﻿/g, '');
        if (!c?.on) return text;
        if (c.wishInject) text = stripBlocks(text, WISH_RULES);
        if (c.loreOoc) text = stripBlocks(text, LORE_RULES);
        if (c.codeFence === 'blocks') text = dropCodeBlocks(text);
        if (c.comments) text = text.replace(c.wishInject ? COMMENTS_NOT_WISH : COMMENTS, '');
        const lines = [];
        let inFence = false;
        for (let line of text.split('\n')) {
            if (c.comments && COMMENT_LINE.test(line)) continue;
            if (c.imageMarkdown && line.includes('![')) line = line.replace(IMAGE_MD, (all, a, b) => { const u = urlOf(a ?? b); if (u) cut?.push(u); return ''; });
            if (c.imageUrls && IMAGE_URL_LINE.test(line)) { cut?.push(line.trim()); continue; }
            if (FENCE.test(line)) {
                const span = FENCE_SPAN.exec(line);
                if (!span) { inFence = !inFence; if (c.codeFence === 'fences') continue; } // a fence line: ``` or ```lang
                else if (c.codeFence === 'fences') { line = `${span[1].trim()} ${span[2].trim()}`.trim(); if (!line) continue; } // ```x``` keeps x
            } else if (c.markdown && !inFence && !IMAGE_URL_LINE.test(line)) line = plainLine(line);
            // Trailing spaces and tabs off in one pass from the end (a regex here is quadratic on long space runs).
            // Only ASCII space and tab: trimEnd() would also take NBSP and U+3000.
            let end = line.length;
            while (end && (line.charCodeAt(end - 1) === 32 || line.charCodeAt(end - 1) === 9)) end--;
            if (end < line.length) line = line.slice(0, end);
            lines.push(line.trim() ? line : '');
        }
        text = lines.join('\n');
        if (c.blankLines) text = text.replace(/\n{3,}/g, '\n\n').trim();
        return text;
    }
    // Cleans the chosen turns in place; returns how many characters went away. Other versions are cleaned only when
    // they go into the file.
    function cleanTurns(turns, c, { alts = true } = {}) {
        let removed = 0;
        if (!c?.on) return removed;
        for (const t of turns) for (const m of [t.user, ...t.replies, ...(alts ? t.alts : [])]) {
            if (!m) continue;
            const before = m.content.length, cut = [];
            m.content = cleanContent(m.content, c, cut);
            if (cut.length) m.cut = [...(m.cut || []), ...cut];
            removed += before - m.content.length;
        }
        return removed;
    }
    // Text formats: images attached to a message (situation images) are listed as links unless the cleaning drops
    // image URL lines, and images written in the text stay or go with the text.
    const showImages = opts => !(opts.clean?.on && opts.clean.imageUrls);
    // The HTML file shows every image as a picture where it is written, so its cleaning leaves images in the text and
    // the HTML builder turns them into pictures in place.
    const cleaningFor = opts => opts.format === 'html' && opts.clean?.on ? { ...opts.clean, imageMarkdown: false, imageUrls: false } : opts.clean;

    // ---------- stats ----------
    function computeStats(turns) {
        let userChars = 0, aiChars = 0, rerolls = 0, images = 0, first = null, last = null;
        for (const t of turns) {
            for (const m of [t.user, ...t.replies]) {
                if (!m) continue;
                if (m.role === 'user') userChars += m.content.length; else aiChars += m.content.length;
                images += m.images.length + (m.cut?.length || 0) + (m.content.match(IMAGE_MD)?.length || 0) + (m.content.match(IMAGE_URL_LINES)?.length || 0);
                if (m.createdAt) { if (!first || m.createdAt < first) first = m.createdAt; if (!last || m.createdAt > last) last = m.createdAt; }
            }
            rerolls += t.alts.length;
        }
        return { turns: turns.filter(t => !t.prologue).length, userChars, aiChars, totalChars: userChars + aiChars, rerolls, images, first, last };
    }

    // ---------- shared document parts ----------
    function describe(ctx) {
        const c = ctx.chat || {};
        const story = c.story || {};
        return {
            title: story.name || c.title || ctx.pageTitle || '크랙 대화',
            chatTitle: c.title || '',
            model: c.crackerModel || (typeof c.model === 'string' ? c.model : c.model?.name) || '',
            created: c.createdAt ? new Date(c.createdAt) : null,
            userNote: typeof story.userNote === 'string' ? story.userNote : story.userNote?.content || '',
        };
    }
    const rangeLabel = turns => {
        const nums = turns.filter(t => !t.prologue).map(t => t.no).filter(n => n !== null);
        if (nums.length) return `${nums[0]}-${nums[nums.length - 1]}턴`;
        const n = turns.filter(t => !t.prologue).length;
        return n ? `${n}턴` : '프롤로그';
    };
    const statsLine = s => `${num(s.turns)}턴 · 내 글 ${num(s.userChars)}자 · AI ${num(s.aiChars)}자 · 리롤 ${num(s.rerolls)}${s.images ? ` · 이미지 ${num(s.images)}` : ''} · ${fmtDate(s.first)} ~ ${fmtDate(s.last)}`;
    const whoOf = (t, m) => m.role === 'user' ? '나' : t.prologue ? '프롤로그' : 'AI';
    const memoriesOf = ctx => ctx.memories || [];

    // Image markdown (also wrapped in a link) as the HTML file draws it; the address ends at the first space.
    const HTML_URL = String.raw`(https?:\/\/(?:[^\s()]|\([^\s()]*\))+)(?:\s${IMG_DEST})?`;
    const HTML_IMG = new RegExp(String.raw`\[!\[[^\]\n]*\]\(\s*${HTML_URL}\)\]\(${IMG_DEST}\)|!\[[^\]\n]*\]\(\s*${HTML_URL}\)`, 'g');
    // Markdown-lite for display: **bold** and *narration*, on already-escaped text.
    const inline = s => s.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');

    // Every builder is async, pauses now and then (breathe) and returns the file as Blob parts (see pieces), except
    // EPUB, which returns its finished Blob.

    // ---------- TXT ----------
    // Turn blocks, so a tool reading the file can split it by whole turns:
    //   ===== TURN 12 =====
    //   [USER] / [CHARACTER]       (the other-version label is plain text inside the turn)
    // Attached image addresses sit on their own lines.
    async function buildTxt(ctx, turns, part, signal) {
        const d = describe(ctx), out = pieces('﻿');
        out.push(`${d.title}\n`);
        if (ctx.opts.info && d.chatTitle && d.chatTitle !== d.title) out.push(`대화: ${d.chatTitle}\n`);
        out.push(`범위: ${rangeLabel(turns)}${part ? ` (${part})` : ''} · 저장 ${fmtDate(ctx.now)}\n`);
        if (ctx.opts.stats) out.push(`통계: ${statsLine(computeStats(turns))}\n`);
        for (const n of ctx.notes) out.push(`※ ${n}\n`);
        if (ctx.opts.info && d.userNote) out.push(`\n유저노트:\n${d.userNote}\n`);
        const mem = memoriesOf(ctx);
        if (mem.length) out.push(`\n장기기억 ${num(mem.length)}개:\n${mem.map(m => `- ${m.title ? `${m.title}: ` : ''}${m.summary}`).join('\n')}\n`);
        const links = showImages(ctx.opts);
        const imgs = m => links && m.images.length ? `\n${m.images.join('\n')}` : '';
        for (const [i, t] of turns.entries()) {
            await breathe(signal);
            const blocks = [];
            if (t.user) blocks.push(`[USER]\n${t.user.content}${imgs(t.user)}`);
            for (const m of t.replies) blocks.push(`[CHARACTER]\n${m.content}${imgs(m)}`);
            if (ctx.opts.alts) t.alts.forEach((m, k) => blocks.push(`(다른 버전 ${k + 1})\n${m.content}`));
            out.push(`\n===== TURN ${turnNo(t) ?? i + 1} =====\n${blocks.join('\n\n')}\n`);
        }
        return out.done();
    }

    // ---------- HTML ----------
    // A browser cannot lay out a page taller than about 33.5M px (Chrome, Safari) or 17.9M px (Firefox): past that the
    // end of a long chat piles up on one spot and cannot be reached. 2,000 turns of ~3.5k characters on a phone in
    // Firefox measure about 12.6M px, so one HTML file holds at most this many turns.
    const HTML_PART = 2000;
    async function buildHtml(ctx, turns, part, signal) {
        const d = describe(ctx), s = ctx.opts.stats ? computeStats(turns) : null, mem = memoriesOf(ctx);
        // Pictures, not links, loading lazily: image markdown and bare image addresses in the text show right where they
        // are written (see cleaningFor), and the message's attached situation images show under it. Each picture is
        // parked as <n> while *emphasis* is applied, so a * inside an address cannot break it (escaped text has no <).
        const pic = u => `<a class="pic" href="${u}" target="_blank" rel="noopener"><img src="${u}" loading="lazy" decoding="async" alt=""></a>`;
        const body = text => {
            const parked = [];
            const park = u => `<${parked.push(pic(u)) - 1}>`;
            return inline(esc(text).replace(HTML_IMG, (all, a, b) => park(a ?? b)).replace(IMAGE_URL_LINES, line => park(line.trim())))
                .replace(/<(\d+)>/g, (all, i) => parked[+i]);
        };
        const pics = m => { const list = [...new Set([...m.images, ...(m.cut || [])])].filter(u => /^https?:\/\//i.test(u)); return list.length ? `<div class="pics">${list.map(u => pic(esc(u))).join('')}</div>` : ''; };
        const msg = (m, who) => `<div class="m ${m.role === 'user' ? 'u' : 'a'}"><div class="who">${who}${m.status && m.status !== 'end' ? ` <span class="st">(${esc(m.status)})</span>` : ''}<time>${fmtDate(m.createdAt)}</time></div><div class="tx">${body(m.content)}</div>${pics(m)}</div>`;
        const info = `<table class="meta">${ctx.opts.info && d.chatTitle && d.chatTitle !== d.title ? `<tr><th>대화</th><td>${esc(d.chatTitle)}</td></tr>` : ''}<tr><th>범위</th><td>${esc(rangeLabel(turns))}${part ? ` · ${part}` : ''}</td></tr><tr><th>저장</th><td>${fmtDate(ctx.now)}</td></tr></table>${ctx.opts.info && d.userNote ? `<details class="box" open><summary>유저노트</summary><div class="tx">${body(d.userNote)}</div></details>` : ''}${mem.length ? `<details class="box"><summary>장기기억 ${num(mem.length)}개</summary><ol class="mem">${mem.map(m => `<li>${m.title ? `<b>${esc(m.title)}</b> ` : ''}${esc(m.summary)}</li>`).join('')}</ol></details>` : ''}`;
        const stats = s ? `<div class="stats"><span><b>${num(s.turns)}</b>턴</span><span>내 글 <b>${num(s.userChars)}</b>자</span><span>AI <b>${num(s.aiChars)}</b>자</span><span>리롤 <b>${num(s.rerolls)}</b></span>${s.images ? `<span>이미지 <b>${num(s.images)}</b></span>` : ''}<span>${fmtDate(s.first)} ~ ${fmtDate(s.last)}</span></div>` : '';
        const notes = ctx.notes.length ? `<p class="note">${ctx.notes.map(esc).join('<br>')}</p>` : '';
        const out = pieces(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.title)} · ${esc(rangeLabel(turns))}</title>
<style>
:root{--bg:#fff;--ink:#1a1918;--sub:#61605a;--mute:#85837d;--line:#e5e5e1;--u:#f5f5f2;--acc:#0c6acf}
@media(prefers-color-scheme:dark){:root{--bg:#141413;--ink:#f0efeb;--sub:#a8a69f;--mute:#85837d;--line:#2c2b29;--u:#1e1e1c;--acc:#6aa7ff}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.75 Pretendard,'Apple SD Gothic Neo',system-ui,sans-serif}
.wrap{max-width:820px;margin:0 auto;padding:28px 20px 80px}header{padding-bottom:16px;border-bottom:1px solid var(--line)}
.k{font-size:12px;font-weight:500;color:var(--mute)}h1{font-size:24px;font-weight:600;margin:6px 0 12px;line-height:1.35}
.meta{border-collapse:collapse;font-size:13px}.meta th{text-align:left;color:var(--sub);font-weight:500;padding:2px 16px 2px 0;white-space:nowrap}.meta td{padding:2px 0}
.stats{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--sub);margin-top:10px}.stats b{color:var(--ink);font-weight:600}
.box{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-top:12px}.box summary{cursor:pointer;font-weight:600;font-size:14px}
.mem{margin:8px 0 0;padding-left:22px;font-size:14px;line-height:1.6}.mem li{margin:4px 0}.mem b{font-weight:600}
.bar{position:sticky;top:0;z-index:2;display:flex;gap:8px;padding:12px 0;background:var(--bg);border-bottom:1px solid var(--line)}
.bar input{flex:1;min-width:0;height:40px;font:inherit;font-size:14px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:transparent;color:inherit}.bar #go{flex:0 0 120px}.bar span{font-size:12px;color:var(--sub);align-self:center;white-space:nowrap}
.t{padding:16px 0;border-bottom:1px solid var(--line);scroll-margin-top:68px}.blk{content-visibility:auto;contain-intrinsic-size:80000px;contain-intrinsic-size:auto 80000px}.blk.part{content-visibility:visible}.t h2{font-size:12px;font-weight:600;color:var(--mute);margin:0 0 8px}
.m{border-radius:12px;padding:12px 16px;margin:8px 0}.m.u{background:var(--u)}.m.a{border:1px solid var(--line)}
.who{font-size:12px;font-weight:600;color:var(--sub);display:flex;gap:8px;margin-bottom:4px}.who time{margin-left:auto;font-weight:400;color:var(--mute)}.st{color:#e5432a}
.tx{white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere}.tx em{color:var(--sub)}
.pic{display:inline-block;max-width:100%;vertical-align:top}.pic img{display:block;max-width:100%;max-height:480px;height:auto;border-radius:10px;background:var(--u)}
.pics{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.pics .pic img{max-height:360px}
.alt{margin-top:6px;font-size:14px}.alt summary{cursor:pointer;color:var(--acc);font-size:13px}.note{font-size:13px;color:var(--sub)}.hide{display:none}
</style></head><body><div class="wrap"><header><div class="k">크랙 대화 로그 · ${esc(APP.name)} ${APP.version}</div><h1>${esc(d.title)}</h1>${info}${stats}${notes}</header>
<div class="bar"><input id="q" type="search" placeholder="내용 검색"><input id="go" type="number" placeholder="턴 번호로 이동"><span id="n"></span></div>
<main>
`);
        // 50 turns per block: the browser lays out and paints only the blocks near the screen. The search hides blocks
        // without a hit and draws partly hidden ones normally; a jump gives its block and the one before it real height.
        for (const [i, t] of turns.entries()) {
            await breathe(signal);
            const id = t.no !== null ? `t${t.no}` : t.prologue ? 'p' : `r${t.rel ?? i}`;
            const alts = ctx.opts.alts && t.alts.length ? `<details class="alt"><summary>다른 버전 ${t.alts.length}개</summary>${t.alts.map((m, k) => msg(m, `버전 ${k + 1}`)).join('')}</details>` : '';
            out.push(`${i % 50 ? '' : i ? '</div><div class="blk">' : '<div class="blk">'}<section class="t" id="${id}"><h2>${esc(t.label)}</h2>${[t.user, ...t.replies].filter(Boolean).map(m => msg(m, whoOf(t, m))).join('')}${alts}</section>\n`);
        }
        out.push(`${turns.length ? '</div>' : ''}</main></div>
<script>
(function(){var q=document.getElementById('q'),go=document.getElementById('go'),n=document.getElementById('n'),ts=[].slice.call(document.querySelectorAll('.t')),bs=[].slice.call(document.querySelectorAll('.blk')),timer=0;
function run(){var v=q.value.trim().toLowerCase(),c=0,cs=v!==v.toUpperCase();ts.forEach(function(t){var hit=!v||(cs?t.textContent.toLowerCase():t.textContent).indexOf(v)>=0;t.classList.toggle('hide',!hit);if(hit)c++;});
bs.forEach(function(b){var k=b.querySelectorAll('.t:not(.hide)').length;b.classList.toggle('hide',!k);b.classList.toggle('part',k>0&&k<b.children.length);});n.textContent=v?c+'턴':'';}
q.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(run,200);});
go.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var el=document.getElementById('t'+go.value)||document.getElementById('r'+go.value);if(el){q.value='';run();var b=el.parentNode;[b,b.previousElementSibling].forEach(function(x){if(x)x.style.contentVisibility='visible';});el.scrollIntoView();}});})();
</script></body></html>`);
        return out.done();
    }

    // ---------- Markdown ----------
    async function buildMd(ctx, turns, part, signal) {
        const d = describe(ctx), out = pieces(`# ${d.title}\n\n`), mem = memoriesOf(ctx);
        if (ctx.opts.info && d.chatTitle && d.chatTitle !== d.title) out.push(`- 대화: ${d.chatTitle}\n`);
        out.push(`- 범위: ${rangeLabel(turns)}${part ? ` · ${part}` : ''}\n- 저장: ${fmtDate(ctx.now)}\n\n`);
        if (ctx.opts.stats) out.push(`> ${statsLine(computeStats(turns))}\n\n`);
        for (const n of ctx.notes) out.push(`> ${n}\n\n`);
        if (ctx.opts.info && d.userNote) out.push('## 유저노트\n\n', d.userNote.split('\n').map(l => `> ${l}`).join('\n'), '\n\n');
        if (mem.length) out.push(`## 장기기억 (${num(mem.length)}개)\n\n`, mem.map(m => `- ${m.title ? `**${m.title}** — ` : ''}${m.summary}`).join('\n'), '\n\n');
        out.push('---\n\n');
        const links = showImages(ctx.opts);
        const imgs = m => links && m.images.length ? `\n\n${m.images.map((u, i) => `[이미지 ${i + 1}](${u})`).join(' · ')}` : '';
        // A <!-- with no --> after it in the same message would make Markdown viewers hide the rest of the file.
        const md = s => { const end = s.lastIndexOf('-->'); return s.replace(/<!--/g, (o, i) => i > end ? '&lt;!--' : o); };
        for (const t of turns) {
            await breathe(signal);
            out.push(`## ${t.label}\n\n`);
            for (const m of [t.user, ...t.replies]) if (m) out.push(`**${whoOf(t, m)}**\n\n${md(m.content)}${imgs(m)}\n\n`);
            if (ctx.opts.alts && t.alts.length) {
                out.push(`<details><summary>다른 버전 ${t.alts.length}개</summary>\n\n`);
                t.alts.forEach((m, i) => out.push(`**버전 ${i + 1}**\n\n${md(m.content)}\n\n`));
                out.push('</details>\n\n');
            }
        }
        return out.done();
    }

    // ---------- JSON ----------
    // A plain `title` + `messages[].role/content` shape that other tools can read; the rest rides along.
    async function buildJson(ctx, turns, part, signal) {
        const d = describe(ctx), s = computeStats(turns), mem = memoriesOf(ctx);
        const brief = x => ({ id: x.id, content: x.content, createdAt: x.createdAt?.toISOString() || null, model: x.model || undefined });
        const head = JSON.stringify({
            title: d.title,
            meta: {
                title: d.title, chatTitle: d.chatTitle || undefined, model: d.model || undefined, chatId: ctx.chatId, storyId: ctx.storyId,
                savedAt: ctx.now.toISOString(), app: `${APP.name} ${APP.version}`, range: rangeLabel(turns), part: part || undefined,
                userNote: ctx.opts.info && d.userNote ? d.userNote : undefined, notes: ctx.notes.length ? ctx.notes : undefined,
                stats: ctx.opts.stats ? { turns: s.turns, userChars: s.userChars, aiChars: s.aiChars, rerolls: s.rerolls, images: s.images, first: s.first?.toISOString() || null, last: s.last?.toISOString() || null } : undefined,
                memories: mem.length ? mem.map(m => ({ title: m.title, summary: m.summary, createdAt: m.createdAt?.toISOString() || null })) : undefined,
                // The text below went through these cleaning rules (so the file says it is not the raw text).
                cleaned: ctx.opts.clean?.on ? Object.entries(cleaningFor(ctx.opts)).filter(([k, v]) => k !== 'on' && v && v !== 'keep').map(([k, v]) => v === true ? k : `${k}:${v}`) : undefined,
            },
        }, null, 2);
        const out = pieces(head.slice(0, -2), ',\n  "messages": [\n');
        const links = showImages(ctx.opts);
        // One row per line, written as it is made (", " goes in front of every row but the first).
        let rows = 0;
        for (const [i, t] of turns.entries()) {
            await breathe(signal);
            const no = turnNo(t) ?? i + 1;
            for (const m of [t.user, ...t.replies]) {
                if (!m) continue;
                const row = { role: m.role, content: m.content, turn: no, id: m.id, createdAt: m.createdAt?.toISOString() || null };
                if (m.role !== 'user' && m.model) row.model = m.model;
                if (links && m.images.length) row.images = m.images;
                if (m.status && m.status !== 'end') row.status = m.status;
                if (t.prologue) row.prologue = true;
                // Other versions ride on the reply they stand in for.
                const mine = ctx.opts.alts && m.role !== 'user' ? t.alts.filter(a => a.parentTurnId === m.parentTurnId) : [];
                if (mine.length) row.alternates = mine.map(brief);
                out.push(`${rows++ ? ',\n' : ''}    ${JSON.stringify(row)}`);
            }
        }
        out.push(rows ? '\n  ]\n}\n' : '  ]\n}\n');
        return out.done();
    }

    // ---------- ZIP (stored, no compression) ----------
    // Slicing-by-8: table k (at k * 256) advances a byte through k more zero bytes, so 8 bytes take 8 lookups.
    const CRC_TABLE = (() => { const t = new Uint32Array(2048); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } for (let i = 256; i < 2048; i++) t[i] = t[t[i - 256] & 255] ^ (t[i - 256] >>> 8); return t; })();
    const crcStep = (c, u8) => {
        const T = CRC_TABLE;
        let i = 0;
        for (const end = u8.length - 7; i < end; i += 8) {
            const a = c ^ (u8[i] | u8[i + 1] << 8 | u8[i + 2] << 16 | u8[i + 3] << 24);
            c = T[1792 + (a & 255)] ^ T[1536 + (a >>> 8 & 255)] ^ T[1280 + (a >>> 16 & 255)] ^ T[1024 + (a >>> 24)] ^ T[768 + u8[i + 4]] ^ T[512 + u8[i + 5]] ^ T[256 + u8[i + 6]] ^ T[u8[i + 7]];
        }
        for (; i < u8.length; i++) c = T[(c ^ u8[i]) & 255] ^ (c >>> 8);
        return c;
    };
    const crc32 = u8 => (crcStep(0xFFFFFFFF, u8) ^ 0xFFFFFFFF) >>> 0;
    async function crcOf(data) {
        if (!(data instanceof Blob)) return crc32(data);
        let c = 0xFFFFFFFF;
        for (let off = 0; off < data.size; off += 4 << 20) c = crcStep(c, new Uint8Array(await data.slice(off, off + (4 << 20)).arrayBuffer()));
        return (c ^ 0xFFFFFFFF) >>> 0;
    }
    // Entries may be strings, bytes or Blobs; Blobs are read in 4 MB slices for the checksum and then referenced as
    // they are, so bundling big files does not copy them into memory.
    async function makeZip(entries, type = 'application/zip') {
        const enc = new TextEncoder(), parts = [], central = [];
        let offset = 0, centralSize = 0;
        const d = new Date();
        const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
        for (const e of entries) {
            await breathe();
            const name = enc.encode(e.name), data = typeof e.data === 'string' ? enc.encode(e.data) : e.data;
            const size = data instanceof Blob ? data.size : data.length, crc = await crcOf(data);
            const flags = /^[\x20-\x7e]*$/.test(e.name) ? 0 : 0x0800; // UTF-8 names
            const h = new DataView(new ArrayBuffer(30));
            h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, flags, true); h.setUint16(8, 0, true);
            h.setUint16(10, time, true); h.setUint16(12, date, true); h.setUint32(14, crc, true);
            h.setUint32(18, size, true); h.setUint32(22, size, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
            parts.push(h.buffer, name, data);
            const c = new DataView(new ArrayBuffer(46));
            c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, flags, true); c.setUint16(10, 0, true);
            c.setUint16(12, time, true); c.setUint16(14, date, true); c.setUint32(16, crc, true); c.setUint32(20, size, true); c.setUint32(24, size, true);
            c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
            central.push(c.buffer, name);
            centralSize += 46 + name.length;
            offset += 30 + name.length + size;
        }
        const end = new DataView(new ArrayBuffer(22));
        end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true); end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
        return new Blob([...parts, ...central, end.buffer], { type });
    }

    // ---------- EPUB ----------
    async function buildEpub(ctx, turns, part, signal) {
        const d = describe(ctx), s = ctx.opts.stats ? computeStats(turns) : null, mem = memoriesOf(ctx);
        // XML forbids most control characters: a vertical tab or form feed becomes a line break, the rest go.
        const x = v => esc(String(v ?? '').replace(/[\u000B\u000C]/g, '\n').replace(/[\u0000-\u0008\u000E-\u001F￾￿]/g, '')).replace(/&#39;/g, '&#x27;');
        const para = text => inline(x(text)).replace(/\n/g, '<br/>');
        const page = (title, inner) => `<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="ko" lang="ko"><head><meta charset="utf-8"/><title>${x(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body>${inner}</body></html>`;
        // 50 turns per chapter; the prologue rides with the first chapter without counting as a turn.
        const CH = 50, chapters = [], lead = turns[0]?.prologue ? 1 : 0;
        for (let i = lead; i < turns.length; i += CH) chapters.push(turns.slice(i === lead ? 0 : i, i + CH));
        if (!chapters.length) chapters.push(turns);
        // Without real numbers every chapter would read "50턴": name it by its first and last turn instead.
        const chLabel = list => {
            const ts = list.filter(t => !t.prologue);
            if (!ts.length || ts.some(t => t.no !== null)) return rangeLabel(list);
            const a = ts[0].label, b = ts[ts.length - 1].label;
            return a === b ? a : `${a} – ${b}`;
        };
        const links = showImages(ctx.opts);
        const msg = (m, who) => `<div class="m ${m.role === 'user' ? 'u' : 'a'}"><p class="who">${x(who)}</p><p>${para(m.content)}</p>${links && m.images.length ? `<p class="img">${m.images.map((u, i) => `<a href="${x(u)}">이미지 ${i + 1}</a>`).join(' · ')}</p>` : ''}</div>`;
        const files = [];
        const info = `<h1>${x(d.title)}</h1><p class="sub">${x(rangeLabel(turns))}${part ? ` · ${x(part)}` : ''} · ${x(fmtDate(ctx.now))} 저장</p>${s ? `<p class="sub">${x(statsLine(s))}</p>` : ''}${ctx.notes.map(n => `<p class="sub">${x(n)}</p>`).join('')}${ctx.opts.info && d.userNote ? `<h2>유저노트</h2><p>${para(d.userNote)}</p>` : ''}${mem.length ? `<h2>장기기억 ${x(num(mem.length))}개</h2><ol class="mem">${mem.map(m => `<li>${m.title ? `<b>${x(m.title)}</b> ` : ''}${x(m.summary)}</li>`).join('')}</ol>` : ''}`;
        files.push({ name: 'OEBPS/info.xhtml', data: page(d.title, info) });
        for (const [i, list] of chapters.entries()) {
            await breathe(signal);
            const inner = list.map(t => `<section class="t"><h2>${x(t.label)}</h2>${[t.user, ...t.replies].filter(Boolean).map(m => msg(m, whoOf(t, m))).join('')}${ctx.opts.alts && t.alts.length ? `<div class="alt"><p class="who">다른 버전 ${t.alts.length}개</p>${t.alts.map((m, k) => msg(m, `버전 ${k + 1}`)).join('')}</div>` : ''}</section>`).join('');
            // A Blob per chapter right away: the book is never held as strings and bytes at once (makeZip takes Blobs).
            files.push({ name: `OEBPS/c${String(i + 1).padStart(5, '0')}.xhtml`, data: new Blob([page(chLabel(list), inner)]) });
        }
        const css = 'body{font-family:serif;line-height:1.7;margin:0 4%}h1{font-size:1.5em}h2{font-size:.85em;color:#777;margin:1.6em 0 .4em}.sub{color:#777;font-size:.85em;margin:.2em 0}.m{margin:.6em 0}.who{font-size:.8em;font-weight:bold;color:#777;margin:0}.u p{color:#3a3a8a}em{color:#666}.alt{border-left:2px solid #ccc;padding-left:.8em;margin-top:.6em}.img{font-size:.8em}.mem{font-size:.9em;padding-left:1.4em}.mem li{margin:.3em 0}';
        const ids = files.map((f, i) => ({ id: i === 0 ? 'info' : `c${i}`, href: f.name.replace('OEBPS/', '') }));
        const modified = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
        const uid = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        const opf = `<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="ko"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">urn:uuid:${uid}</dc:identifier><dc:title>${x(d.title)} · ${x(rangeLabel(turns))}</dc:title><dc:language>ko</dc:language><dc:creator>크랙</dc:creator><meta property="dcterms:modified">${modified}</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="style.css" media-type="text/css"/>${ids.map(i => `<item id="${i.id}" href="${i.href}" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine>${ids.map(i => `<itemref idref="${i.id}"/>`).join('')}</spine></package>`;
        const nav = page('목차', `<nav epub:type="toc" id="toc"><h1>목차</h1><ol><li><a href="info.xhtml">정보</a></li>${chapters.map((list, i) => `<li><a href="${ids[i + 1].href}">${x(chLabel(list))}</a></li>`).join('')}</ol></nav>`);
        const container = '<?xml version="1.0" encoding="utf-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>';
        return makeZip([
            { name: 'mimetype', data: 'application/epub+zip' },
            { name: 'META-INF/container.xml', data: container },
            { name: 'OEBPS/content.opf', data: opf },
            { name: 'OEBPS/nav.xhtml', data: nav },
            { name: 'OEBPS/style.css', data: css },
            ...files,
        ], 'application/epub+zip');
    }

    // ---------- export ----------
    const FORMATS = {
        txt: { label: 'TXT', ext: 'txt', type: 'text/plain;charset=utf-8', build: buildTxt, hint: '턴 단위로 나눈 텍스트' },
        html: { label: 'HTML', ext: 'html', type: 'text/html;charset=utf-8', build: buildHtml, hint: '브라우저로 여는 읽기용 파일 (이미지 표시, 검색, 턴 번호로 이동)' },
        md: { label: 'MD', ext: 'md', type: 'text/markdown;charset=utf-8', build: buildMd, hint: 'Markdown · 노션, 옵시디언 같은 메모 앱용' },
        json: { label: 'JSON', ext: 'json', type: 'application/json;charset=utf-8', build: buildJson, hint: '다른 도구로 다시 가공하기 좋은 데이터 (청소 설정이 적용돼요)' },
        epub: { label: 'EPUB', ext: 'epub', type: 'application/epub+zip', build: buildEpub, hint: '전자책 앱으로 소설처럼 읽기' },
    };

    async function makeFiles(ctx, turns, signal) {
        const chunks = [];
        // N turns per file (HTML at most HTML_PART); the prologue rides with the first file without counting as a turn.
        let size = ctx.opts.split ? Math.max(10, Number(ctx.opts.splitSize) || 1000) : Infinity;
        if (ctx.opts.format === 'html') size = Math.min(size, HTML_PART);
        const lead = turns[0]?.prologue ? 1 : 0;
        if (turns.length - lead > size) for (let i = lead; i < turns.length; i += size) chunks.push(turns.slice(i === lead ? 0 : i, i + size));
        else chunks.push(turns);
        const base = `${fileSafe(describe(ctx).title)}_${stamp(ctx.now)}`, f = FORMATS[ctx.opts.format] || FORMATS.txt;
        const files = [];
        for (let i = 0; i < chunks.length; i++) {
            const list = chunks[i], part = chunks.length > 1 ? `${i + 1}/${chunks.length}` : '';
            const out = await f.build(ctx, list, part, signal);
            files.push({ name: `${base}_${rangeLabel(list)}${chunks.length > 1 ? `_${i + 1}of${chunks.length}` : ''}.${f.ext}`, blob: out instanceof Blob ? out : new Blob(out, { type: f.type }) });
        }
        return files;
    }

    async function bundle(files, ctx) {
        if (!ctx.opts.zip || files.length < 2) return files;
        return [{ name: `${fileSafe(describe(ctx).title)}_${stamp(ctx.now)}.zip`, blob: await makeZip(files.map(f => ({ name: f.name, data: f.blob }))) }];
    }

    // Files go out 400 ms apart (browsers drop downloads that start too close together). A cancel stops before the
    // next file is handed to the browser; the save is done as soon as the last file is out.
    async function download(files, signal) {
        for (const [i, f] of files.entries()) {
            if (i) await wait(400);
            if (signal?.aborted) throw cancelled();
            const url = URL.createObjectURL(f.blob), a = document.createElement('a');
            a.href = url; a.download = f.name; a.style.display = 'none';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 120000);
        }
    }
    const io = { download };

    // ---------- saved point ----------
    const CK_PREFIX = 'checkpoint:';
    const ckKey = chatId => `${CK_PREFIX}${chatId}`;
    const getCheckpoint = chatId => { try { return GM_getValue(ckKey(chatId), null); } catch { return null; } };
    function setCheckpoint(chatId, turns) {
        const last = turns[turns.length - 1];
        if (!last) return;
        const leaf = last.replies[last.replies.length - 1] || last.user;
        const no = last.prologue ? 0 : last.no;
        try { GM_setValue(ckKey(chatId), { userTurnId: last.user?.turnId || null, leafTurnId: leaf?.turnId || null, no: Number.isFinite(no) ? no : null, at: Date.now() }); } catch {}
    }
    // Saved points of every room (the saved options stay).
    const savedKeys = () => { try { return (GM_listValues() || []).filter(k => String(k).startsWith(CK_PREFIX)); } catch { return []; } };
    const wipeSaved = () => { const keys = savedKeys(); for (const k of keys) { try { GM_deleteValue(k); } catch {} } return keys.length; };
    const pageTitle = () => hasDom ? document.title.replace(/\s*\|\s*크랙\s*$/, '').trim() : '';

    // `route` is the room the dialog was opened in, so a save never picks up another room after the page moved.
    async function runSave(opts, ui, signal, route = routeChat()) {
        if (!route) throw new Error('채팅방 안에서 눌러 주세요.');
        const title = pageTitle(); // read before the first await: the page may move to another room meanwhile
        const checkpoint = getCheckpoint(route.chatId);
        if (opts.mode === 'new' && !checkpoint) throw new Error('아직 이 방을 저장한 적이 없어요. 먼저 「전체」로 저장해 주세요.');
        const now = new Date(), started = Date.now();
        ui.progress('대화를 받는 중…');
        let enough = null, first;
        if (opts.mode === 'recent') { const want = Math.max(1, Number(opts.recent) || 1); enough = all => all.reduce((n, m) => n + (m.role === 'user' ? 1 : 0), 0) > want; first = pageFor(want * 3 + 20); }
        if (opts.mode === 'new') { const anchor = checkpoint.userTurnId || checkpoint.leafTurnId; enough = all => all.some(m => m.turnId === anchor); first = 500; }
        // The room info and the long-term memories do not depend on the messages, so they come in at the same time.
        // When the save ends early (an error, a cancel), whatever of them is still loading stops too.
        const side = new AbortController(), stopSide = () => side.abort();
        signal.addEventListener('abort', stopSide, { once: true });
        const chatJob = fetchChat(route.chatId, opts, side.signal).catch(error => ({ chat: null, chatError: error.message }));
        const memoryJob = opts.memory ? fetchMemories(route.chatId, { signal: side.signal }).then(got => ({ got }), error => ({ error })) : null;
        let fetched, partial = false;
        try {
            try {
                fetched = await fetchMessages(route.chatId, { enough, first, signal, onProgress: n => ui.progress(`메시지 ${num(n)}개 받는 중… (${Math.round((Date.now() - started) / 1000)}초)`) });
            } catch (error) {
                // A cut-off history can serve 「전체」 and 「최근」. 「구간」 needs real numbers and 「새 턴만」 its saved point,
                // which a cut-off history never reached, so those show the real error instead.
                if (signal.aborted || !error.partial?.length || opts.mode === 'range' || opts.mode === 'new') throw error;
                if (!(await ui.confirmPartial(error.message, error.partial.length))) throw error;
                fetched = { messages: error.partial, complete: false };
                partial = true;
            }
            if (!fetched.messages.length) throw new Error('받은 메시지가 없어요.');
            const picked = pickTurns(opts.mode, opts, fetched, checkpoint || {});
            fetched = null; // the raw pages are no longer needed; on a very long chat this frees the text before cleaning copies it
            if (picked.lost) throw new Error(picked.note[0]);
            if (!picked.turns.length) throw new Error(opts.mode === 'new' ? '저장한 뒤로 새로 생긴 턴이 없어요.' : '고른 범위에 해당하는 턴이 없어요.');
            const notes = [...picked.note];
            if (partial) notes.push('중간에 받기가 끊겨서 받은 데까지만 저장했어요.');
            const { chat, chatError } = await chatJob;
            if (signal.aborted) throw cancelled();
            if (chatError) notes.push(`작품 정보를 받지 못했어요: ${chatError}`);
            let memories = [];
            if (memoryJob) {
                ui.progress('장기기억을 받는 중…');
                const { got, error } = await memoryJob;
                if (signal.aborted) throw cancelled();
                if (error) notes.push(`장기기억을 받지 못했어요: ${error.message}`);
                else {
                    memories = got.memories;
                    if (got.failure || got.total > memories.length) notes.push(`장기기억 ${num(got.total)}개 중 ${num(memories.length)}개만 받았어요.${got.failure ? ` (${got.failure})` : ''}`);
                }
            }
            return await finishSave({ opts, ui, signal, route, picked, partial, notes, memories, ctx: { opts, now, chat, notes, memories, chatId: route.chatId, storyId: route.storyId, pageTitle: title } });
        } finally {
            signal.removeEventListener('abort', stopSide);
            side.abort();
        }
    }

    // The rest of a save once everything is received: clean, make the files, hand them to the browser, report.
    async function finishSave({ opts, ui, signal, route, picked, partial, notes, memories, ctx }) {
        ui.progress(`파일을 만드는 중… (${num(picked.turns.length)}턴)`);
        await wait(30, signal);
        // Cleaned 500 turns at a time with pauses in between, so the page stays responsive on huge chats.
        const clean = cleaningFor(opts);
        let removed = 0;
        for (let i = 0; i < picked.turns.length; i += 500) { await breathe(signal); removed += cleanTurns(picked.turns.slice(i, i + 500), clean, { alts: Boolean(opts.alts) }); }
        const files = await bundle(await makeFiles(ctx, picked.turns, signal), ctx);
        await io.download(files, signal);
        // Notes below this line only go to the dialog: the files are already made.
        if (picked.newest && !partial) setCheckpoint(route.chatId, picked.turns);
        else notes.push('이번 저장은 「새 턴만」의 기준 지점을 바꾸지 않았어요.');
        // Several downloads in a row may wait behind the browser's "download multiple files" question.
        if (files.length > 1) notes.unshift(`파일 ${files.length}개를 차례로 내려받아요. 브라우저가 여러 파일 받기를 물으면 허용해 주세요.`);
        const total = picked.turns.filter(t => !t.prologue).length;
        if (opts.format === 'html' && total > HTML_PART && !(opts.split && opts.splitSize <= HTML_PART)) notes.push(`HTML은 한 파일이 너무 길면 브라우저가 끝부분을 보여 주지 못해서 ${num(HTML_PART)}턴씩 나눠 저장했어요.`);
        return `${num(total)}턴을 파일 ${files.length}개로 저장했어요.${memories.length ? ` 장기기억 ${num(memories.length)}개도 넣었어요.` : ''}${removed > 0 ? ` 청소로 ${num(removed)}자를 덜어냈어요.` : ''}${notes.length ? `\n${notes.join('\n')}` : ''}`;
    }

    // ---------- dialog (built only when opened) ----------
    const loadOpts = () => {
        let v = null;
        try { v = GM_getValue('options', null); } catch {}
        const o = { ...DEFAULTS, ...(v || {}), clean: { ...DEFAULTS.clean, ...(v?.clean || {}) } };
        // 1.0/1.1 kept several formats and a reroll mode; keep the first chosen format and the reroll choice.
        if (!v?.format && v?.formats) o.format = Object.keys(FORMATS).find(k => v.formats[k]) || DEFAULTS.format;
        if (v?.rerolls && v.alts === undefined) o.alts = v.rerolls === 'all';
        if (!FORMATS[o.format]) o.format = DEFAULTS.format;
        // 1.3 changed two defaults that 1.2 stored with every save: ZIP now starts off (kept on for anyone who splits
        // files, so they do not get a burst of downloads) and lore blocks are now removed (1.2 started that rule off,
        // so a stored "off" is almost always just the old default). Image links follow the image cleaning rules.
        if (v && !v.rev) {
            if (!v.split) o.zip = DEFAULTS.zip;
            o.clean.loreOoc = DEFAULTS.clean.loreOoc;
        }
        o.rev = 2;
        delete o.formats; delete o.rerolls; delete o.showButton; delete o.images;
        return o;
    };
    const saveOpts = o => { try { GM_setValue('options', o); } catch {} };

    // Material Symbols (Outlined, weight 400), the same family as Crack's own panel icons.
    const ICONS = {
        arrow: 'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200Z',
        tray: 'M240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
        error: 'M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z',
        article: 'M280-280h280v-80H280v80Zm0-160h400v-80H280v80Zm0-160h400v-80H280v80Zm-80 480q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z',
        clean: 'M120-40v-280q0-83 58.5-141.5T320-520h40v-320q0-33 23.5-56.5T440-920h80q33 0 56.5 23.5T600-840v320h40q83 0 141.5 58.5T840-320v280H120Zm80-80h80v-120q0-17 11.5-28.5T320-280q17 0 28.5 11.5T360-240v120h80v-120q0-17 11.5-28.5T480-280q17 0 28.5 11.5T520-240v120h80v-120q0-17 11.5-28.5T640-280q17 0 28.5 11.5T680-240v120h80v-200q0-50-35-85t-85-35H320q-50 0-85 35t-35 85v200Zm320-400v-320h-80v320h80Zm0 0h-80 80Z',
        tune: 'M440-120v-240h80v80h320v80H520v80h-80Zm-320-80v-80h240v80H120Zm160-160v-80H120v-80h160v-80h80v240h-80Zm160-80v-80h400v80H440Zm160-160v-240h80v80h160v80H680v80h-80Zm-480-80v-80h400v80H120Z',
        hideImage: 'm840-234-80-80v-446H314l-80-80h526q33 0 56.5 23.5T840-760v526ZM792-56l-64-64H200q-33 0-56.5-23.5T120-200v-528l-64-64 56-56 736 736-56 56ZM240-280l120-160 90 120 33-44-283-283v447h447l-80-80H240Zm297-257ZM424-424Z',
        linkOff: 'm770-302-60-62q40-11 65-42.5t25-73.5q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 57-29.5 105T770-302ZM634-440l-80-80h86v80h-6ZM792-56 56-792l56-56 736 736-56 56ZM440-280H280q-83 0-141.5-58.5T80-480q0-69 42-123t108-71l74 74h-24q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h65l79 80H320Z',
        codeOff: 'M791-55 280-566l-87 87 183 183-56 56L80-480l143-143L55-791l57-57 736 736-57 57Zm-54-282-57-57 87-87-183-183 56-56 240 240-143 143Z',
        lineSpacing: 'M240-160 80-320l56-56 64 62v-332l-64 62-56-56 160-160 160 160-56 56-64-62v332l64-62 56 56-160 160Zm240-40v-80h400v80H480Zm0-240v-80h400v80H480Zm0-240v-80h400v80H480Z',
        formatClear: 'm528-546-93-93-121-121h486v120H568l-40 94ZM792-56 460-388l-80 188H249l119-280L56-792l56-56 736 736-56 56Z',
        code: 'M320-240 80-480l240-240 57 57-184 184 183 183-56 56Zm320 0-57-57 184-184-183-183 56-56 240 240-240 240Z',
        notesOff: 'M280-400q-17 0-28.5-11.5T240-440q0-17 11.5-28.5T280-480q17 0 28.5 11.5T320-440q0 17-11.5 28.5T280-400Zm548 154-74-74h46v-480H274l-80-80h606q33 0 56.5 23.5T880-800v480q0 26-14.5 45.5T828-246ZM554-520l-80-80h246v80H554ZM820-28 606-240H240L80-80v-688l-52-52 56-56L876-84l-56 56ZM344-504Zm170-56Zm-234 40q-17 0-28.5-11.5T240-560q0-17 11.5-28.5T280-600q17 0 28.5 11.5T320-560q0 17-11.5 28.5T280-520Zm154-120-34-34v-46h320v80H434Zm-274-48v413l46-45h322L160-688Z',
        book: 'M560-564v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-600q-38 0-73 9.5T560-564Zm0 220v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-380q-38 0-73 9t-67 27Zm0-110v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-490q-38 0-73 9.5T560-454ZM260-320q47 0 91.5 10.5T440-278v-394q-41-24-87-36t-93-12q-36 0-71.5 7T120-692v396q35-12 69.5-18t70.5-6Zm260 42q44-21 88.5-31.5T700-320q36 0 70.5 6t69.5 18v-396q-33-14-68.5-21t-71.5-7q-47 0-93 12t-87 36v394Zm-40 118q-48-38-104-59t-116-21q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740q51-30 106.5-45T700-800q52 0 102 12t96 36q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-60 0-116 21t-104 59ZM280-494Z',
        info: 'M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z',
        memory: 'M390-120q-51 0-88-35.5T260-241q-60-8-100-53t-40-106q0-21 5.5-41.5T142-480q-11-18-16.5-38t-5.5-42q0-61 40-105.5t99-52.5q3-51 41-86.5t90-35.5q26 0 48.5 10t41.5 27q18-17 41-27t49-10q52 0 89.5 35t40.5 86q59 8 99.5 53T840-560q0 22-5.5 42T818-480q11 18 16.5 38.5T840-400q0 62-40.5 106.5T699-241q-5 50-41.5 85.5T570-120q-25 0-48.5-9.5T480-156q-19 17-42 26.5t-48 9.5Zm130-590v460q0 21 14.5 35.5T570-200q20 0 34.5-16t15.5-36q-21-8-38.5-21.5T550-306q-10-14-7.5-30t16.5-26q14-10 30-7.5t26 16.5q11 16 28 24.5t37 8.5q33 0 56.5-23.5T760-400q0-5-.5-10t-2.5-10q-17 10-36.5 15t-40.5 5q-17 0-28.5-11.5T640-440q0-17 11.5-28.5T680-480q33 0 56.5-23.5T760-560q0-33-23.5-56T680-640q-11 18-28.5 31.5T613-587q-16 6-31-1t-20-23q-5-16 1.5-31t22.5-20q15-5 24.5-18t9.5-30q0-21-14.5-35.5T570-760q-21 0-35.5 14.5T520-710Zm-80 460v-460q0-21-14.5-35.5T390-760q-21 0-35.5 14.5T340-710q0 16 9 29.5t24 18.5q16 5 23 20t2 31q-6 16-21 23t-31 1q-21-8-38.5-21.5T279-640q-32 1-55.5 24.5T200-560q0 33 23.5 56.5T280-480q17 0 28.5 11.5T320-440q0 17-11.5 28.5T280-400q-21 0-40.5-5T203-420q-2 5-2.5 10t-.5 10q0 33 23.5 56.5T280-320q20 0 37-8.5t28-24.5q10-14 26-16.5t30 7.5q14 10 16.5 26t-7.5 30q-14 19-32 33t-39 22q1 20 16 35.5t35 15.5q21 0 35.5-14.5T440-250Zm40-230Z',
        chart: 'M640-160v-280h160v280H640Zm-240 0v-640h160v640H400Zm-240 0v-440h160v440H160Z',
        layers: 'M480-118 120-398l66-50 294 228 294-228 66 50-360 280Zm0-202L120-600l360-280 360 280-360 280Zm0-280Zm0 178 230-178-230-178-230 178 230 178Z',
        split: 'M200-520q-33 0-56.5-23.5T120-600v-160q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v160q0 33-23.5 56.5T760-520H200Zm0-80h560v-160H200v160Zm0 480q-33 0-56.5-23.5T120-200v-160q0-33 23.5-56.5T200-440h560q33 0 56.5 23.5T840-360v160q0 33-23.5 56.5T760-120H200Zm0-80h560v-160H200v160Zm0-400v-160 160Zm0 400v-160 160Z',
        zip: 'M640-480v-80h80v80h-80Zm0 80h-80v-80h80v80Zm0 80v-80h80v80h-80ZM447-640l-80-80H160v480h400v-80h80v80h160v-400H640v80h-80v-80H447ZM160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Zm0-80v-480 480Z',
    };
    const svg = (name, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;

    // One glass layer only (the dialog). The scrim is a plain tint, sections are translucent fills without blur, and
    // every animation moves only transform/opacity (only the one-shot check mark draws a stroke). Nothing keeps running
    // once the dialog has opened. Crack's own
    // theme variables (set on body[data-theme]) pass into the shadow root; the values after the commas are fallbacks.
    const UI_CSS = `
:host{all:initial}
.v{
 --f:"Pretendard","Apple SD Gothic Neo",-apple-system,BlinkMacSystemFont,"Malgun Gothic","Segoe UI","Noto Sans KR",sans-serif;
 --sheet:#FFFFFF;--card:#F5F5F7;--line:rgba(0,0,0,.1);--line2:rgba(0,0,0,.08);
 --ink:#1D1D1F;--sub:#6E6E73;--mute:#6E6E73;--accent:#007AFF;--accent-soft:rgba(0,122,255,.1);
 --push:#FFFFFF;--pushedge:rgba(0,0,0,.18);--fbg:#FFFFFF;--fedge:rgba(0,0,0,.24);
 --swoff:rgba(0,0,0,.14);--track:rgba(0,0,0,.1);--segbg:rgba(0,0,0,.06);--segthumb:#FFFFFF;
 --scrim:rgba(0,0,0,.18);--shell:0 0 0 .5px rgba(0,0,0,.18),0 22px 60px rgba(0,0,0,.25);
 --err:#FF3B30;--err-soft:rgba(255,59,48,.08);
 font:13px/1.4 var(--f);letter-spacing:-.005em;color:var(--ink);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;color-scheme:light}
.v[data-theme=dark]{
 --sheet:#1E1E1E;--card:#2A2A2C;--line:rgba(255,255,255,.09);--line2:rgba(255,255,255,.07);
 --ink:#F2F2F2;--sub:#A1A1A6;--mute:#98989D;--accent:#0A84FF;--accent-soft:rgba(10,132,255,.16);
 --push:#5B5B5F;--pushedge:rgba(255,255,255,.06);--fbg:#1C1C1E;--fedge:rgba(255,255,255,.2);
 --swoff:rgba(255,255,255,.18);--track:rgba(255,255,255,.15);--segbg:rgba(255,255,255,.08);--segthumb:#636366;
 --scrim:rgba(0,0,0,.35);--shell:0 0 0 .5px rgba(0,0,0,.7),0 22px 60px rgba(0,0,0,.6);
 --err:#FF453A;--err-soft:rgba(255,69,58,.14);color-scheme:dark}
.v *,.v *::before,.v *::after{box-sizing:border-box;font-family:var(--f)}
.scrim{position:fixed;inset:0;z-index:2147483600;background:var(--scrim);animation:fade .18s ease-out backwards}
.wrap{position:fixed;inset:0;z-index:2147483601;display:grid;place-items:center;padding:16px}
.dlg{position:relative;width:min(440px,100%);height:min(540px,calc(100vh - 32px));height:min(540px,calc(100dvh - 32px));display:flex;flex-direction:column;overflow:hidden;border-radius:12px;
 background:var(--sheet);box-shadow:var(--shell);animation:rise .16s ease-out backwards}
.v.out .scrim{opacity:0;transition:opacity .15s ease}
.v.out .dlg{opacity:0;transform:scale(.98);transition:opacity .15s ease,transform .15s ease}

/* 맥 창 제목 줄: 신호등 + 가운데 제목 */
.tb{position:relative;flex:none;height:38px;display:flex;align-items:center;padding:0 12px;border-bottom:.5px solid var(--line);user-select:none}
.lights{display:flex;gap:8px}
.light{width:12px;height:12px;padding:0;border:0;border-radius:50%;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.2);cursor:default}
.light.r{background:#FF5F57;cursor:pointer}.light.r:hover{filter:brightness(.88)}
.light.y{background:#FEBC2E}.light.g{background:#28C840}
.tb h2{position:absolute;left:70px;right:70px;margin:0;text-align:center;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}

.hd{display:flex;align-items:center;gap:10px;padding:14px 16px 4px}
.ic{position:relative;flex:none;width:28px;height:28px;border-radius:7px;display:grid;place-items:center;background:var(--accent);color:#fff}
.ic::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 2px var(--accent);opacity:0;pointer-events:none}
.ic>.glyph,.ic>.arrow{grid-area:1/1}
.glyph{display:block;width:17px;height:17px;overflow:visible}
.glyph path{transform-box:fill-box;transform-origin:center;transition:opacity .2s,transform .3s ease}
.glyph .tray,.arrow,.glyph .bad{fill:currentColor}
.arrow{transform-origin:50% 41.7%;transition:opacity .2s,transform .3s ease}
.glyph .ok{fill:none;stroke:currentColor;stroke-width:96;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;opacity:0}
.glyph .bad{opacity:0;transform:scale(.6)}
.ring{display:none}
.dlg[data-state=busy] .arrow{animation:fall 1.05s cubic-bezier(.5,0,.4,1) infinite}
.dlg[data-state=done] .arrow,.dlg[data-state=done] .glyph .tray,.dlg[data-state=error] .arrow,.dlg[data-state=error] .glyph .tray{opacity:0;transform:scale(.6)}
.dlg[data-state=done] .glyph .ok{opacity:1;animation:draw .45s .05s cubic-bezier(.6,0,.2,1) forwards}
.dlg[data-state=done] .ic{background:#34C759}
.dlg[data-state=error] .glyph .bad{opacity:1;transform:none}
.dlg[data-state=error] .ic{background:var(--err);animation:shake .4s ease}
.ttl{min-width:0}
.ttl p{margin:0;font-size:12px;color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* 탭 = 맥 세그먼트 컨트롤 (툴바 가운데) */
.tabbar,.seg{--i:0;position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));padding:2px;border-radius:7px;background:var(--segbg)}
.tabbar{width:min(300px,calc(100% - 32px));margin:10px auto 2px}
.tabbar .thumb,.seg .thumb{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 4px) / var(--n));border-radius:5px;background:var(--segthumb);
 box-shadow:0 0 0 .5px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.16);transform:translateX(calc(var(--i) * 100%));transition:transform .2s ease}
.tabbar label,.seg label{position:relative;z-index:1;min-width:0;height:22px;display:flex;align-items:center;justify-content:center;gap:5px;padding:0 6px;border-radius:5px;
 font-size:12.5px;font-weight:500;color:var(--sub);white-space:nowrap;cursor:pointer;user-select:none;transition:color .15s}
.tabbar label.on,.seg label.on{color:var(--ink)}
.tabbar .ti{flex:none;width:14px;height:14px;fill:currentColor}
.tabbar input,.seg input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.tabbar .fx,.seg .fx{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
.tabbar input:focus-visible+.fx,.seg input:focus-visible+.fx{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 45%,transparent)}
.seg label.off{opacity:.35;cursor:not-allowed}
.seg.sm label{height:20px;font-size:12px}

.bd{flex:1;min-height:0;display:grid;overflow:hidden}
.pane{grid-area:1/1;min-width:0;min-height:0;overflow:hidden auto;padding:14px 16px 6px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--track) transparent;visibility:hidden;pointer-events:none}
.dlg[data-tab=main] [data-pane=main],.dlg[data-tab=clean] [data-pane=clean],.dlg[data-tab=more] [data-pane=more]{visibility:visible;pointer-events:auto;animation:pane .16s ease-out backwards}
.sec{margin:0 0 18px}
.sec>h3{margin:0 2px 8px;font-size:13px;font-weight:700;color:var(--ink)}
.hint{margin:7px 2px 0;font-size:11.5px;line-height:1.45;color:var(--mute)}

.extra{display:grid;align-items:center;min-height:32px;margin-top:8px;padding:0 2px}
.extra>*{grid-area:1/1;display:none;margin:0;align-items:center;gap:8px;font-size:13px}
.extra>p{font-size:11.5px;color:var(--mute)}
.dlg[data-mode=all] [data-for=all],.dlg[data-mode=new] [data-for=new],.dlg[data-mode=recent] [data-for=recent],.dlg[data-mode=range] [data-for=range]{display:flex}

.num{width:64px;height:24px;padding:3px 8px;border:0;border-radius:5px;background:var(--fbg);color:var(--ink);font:inherit;font-size:13px;text-align:center;
 box-shadow:0 0 0 .5px var(--fedge),inset 0 .5px 1px rgba(0,0,0,.06)}
.num:focus{outline:none;box-shadow:0 0 0 .5px var(--accent),0 0 0 3.5px color-mix(in srgb,var(--accent) 38%,transparent)}

/* 그룹 · 줄 (시스템 설정 규칙) */
.card{border-radius:10px;background:var(--card);overflow:hidden}
.card>*{position:relative}
.card>*+*::before{content:"";position:absolute;left:12px;right:0;top:0;height:.5px;background:var(--line2);pointer-events:none}
.ri{flex:none;width:20px;height:20px;display:grid;place-items:center;color:var(--mute)}
.ri svg{width:17px;height:17px;fill:currentColor}
.row.lit .ri,.row.fence .ri{color:var(--accent)}
.row{display:flex;align-items:center;gap:10px;min-height:40px;padding:7px 12px;font-size:13px;cursor:pointer;user-select:none}
.row .t{flex:1;min-width:0}
.row .t small{display:block;margin-top:1px;font-size:11.5px;line-height:1.45;color:var(--mute)}
.row.split{cursor:default}
.row.split .lbl{flex:1;display:flex;align-items:center;gap:10px;align-self:stretch;cursor:pointer}
.row.fence{flex-wrap:wrap;cursor:default;row-gap:8px}
.row.fence .seg{flex:1 1 calc(100% - 30px);margin-left:30px}

.sw-in{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.sw{flex:none;position:relative;width:32px;height:19px;border-radius:10px;background:var(--swoff);transition:background .2s}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .2s ease}
.sw-in:checked+.sw{background:var(--accent)}
.sw-in:checked+.sw::after{transform:translateX(13px)}
.sw-in:focus-visible+.sw{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 45%,transparent)}

[data-clean]{transition:opacity .2s}
[data-clean].dim{opacity:.45}

.row.danger{width:100%;border:0;background:none;font:inherit;text-align:left;color:var(--err)}
.row.danger .ri{color:var(--err)}
.row.danger .ri svg{overflow:visible}
.row.danger .t small{color:var(--err);opacity:.75}
.row.danger[data-armed]{background:var(--err-soft)}
.row.danger:disabled{cursor:default}
.row.danger:disabled .t,.row.danger:disabled .ri{opacity:.5}
.row.danger[data-done]:disabled .ri{opacity:1}
.row.danger:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--err)}
.lid{transform-box:fill-box;transform-origin:100% 100%;transition:transform .25s ease}
@media (hover:hover){.row.danger:not(:disabled):hover .lid{transform:rotate(-10deg)}}
.row.danger[data-armed] .lid{transform:rotate(-24deg)}
.hint.warn{color:var(--err);opacity:.85}

.ft{position:relative;display:flex;align-items:center;gap:8px;padding:10px 16px 14px}
.ft::before{content:"";position:absolute;left:0;right:0;top:0;height:.5px;background:var(--line)}
.bar{position:absolute;left:0;right:0;top:0;height:2px;overflow:hidden;opacity:0;transition:opacity .2s}
.bar::before{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(90deg,transparent,var(--accent),transparent);transform:translateX(-100%)}
.dlg[data-state=busy] .bar{opacity:1}
.dlg[data-state=busy] .bar::before{animation:run 1.1s cubic-bezier(.45,0,.2,1) infinite}
.dlg:focus{outline:none}
.msg{flex:1;min-width:0;max-height:48px;overflow:auto;overscroll-behavior:contain;font-size:11.5px;color:var(--sub);white-space:pre-line;line-height:1.45}
.msg.err{color:var(--err)}
/* 푸시 버튼 · 기본 버튼(파랑) */
.btn{flex:none;height:24px;min-width:72px;padding:3px 14px;border:0;border-radius:6px;font:inherit;font-size:13px;cursor:pointer}
.btn.ghost{background:var(--push);color:var(--ink);box-shadow:0 0 0 .5px var(--pushedge),0 .5px 1.5px rgba(0,0,0,.14)}
.btn.key{background:var(--accent);color:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 .5px 1.5px rgba(0,0,0,.2)}
.btn:active{filter:brightness(.92)}
.btn:disabled{opacity:.5;cursor:default;filter:none}
.btn:focus-visible{outline:none;box-shadow:0 0 0 3.5px color-mix(in srgb,var(--accent) 45%,transparent)}

@keyframes fade{from{opacity:0}}
@keyframes rise{from{opacity:0;transform:translateY(-4px) scale(.98)}}
@keyframes pane{from{opacity:0}}
@keyframes fall{0%{opacity:0;transform:translateY(-4.6px)}30%{opacity:1}70%{opacity:1;transform:translateY(.7px)}100%{opacity:0;transform:translateY(1.4px)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes shake{20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
@keyframes run{to{transform:translateX(300%)}}
@media (max-width:480px){.wrap{padding:10px}.ft{flex-wrap:wrap;justify-content:flex-end}.msg{flex-basis:100%;order:-1;max-height:72px}.msg:empty{display:none}}
@media (prefers-reduced-motion:reduce){.v *,.v *::before,.v *::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}`;

    const CLEAN_ROWS = [['imageMarkdown', '이미지 마크다운 제거', '', 'hideImage'], ['imageUrls', '이미지 URL 줄 제거', '', 'linkOff'], ['comments', 'HTML · 마크다운 주석 제거', '', 'codeOff'], ['blankLines', '빈 줄 정리', '', 'lineSpacing'], ['markdown', '마크다운 장식 제거', '굵게, 기울임 같은 표시만 빼고 내용은 남겨요', 'formatClear']];
    const INJECT_ROWS = [['wishInject', 'Wish 매니저 주입 블록 제거', 'Wish RP Manager · Core가 숨겨 넣은 기억·인지·시작 설정', 'notesOff'], ['loreOoc', '로어 주입 블록 제거', '&lt;ooc_lore_context&gt; 참고 블록', 'book']];
    const INCLUDE_ROWS = [['info', '작품 정보 · 유저노트', '', 'info'], ['memory', '장기기억', '요약 메모리의 장기 기억 전부', 'memory'], ['stats', '통계', '턴 수, 글자 수, 기간, 이미지 수', 'chart'], ['alts', '리롤된 다른 버전', '', 'layers']];
    const CLEAN_KEYS = ['on', 'imageMarkdown', 'imageUrls', 'comments', 'blankLines', 'markdown', 'wishInject', 'loreOoc'];
    const NEED_SAVE = '「전체」나 「최근」으로 저장하면 쓸 수 있어요';
    const tile = name => `<span class="ri">${svg(name)}</span>`;
    const sw = (name, label, sub = '', icon = '') => `<label class="row">${icon ? tile(icon) : ''}<span class="t">${label}${sub ? `<small>${sub}</small>` : ''}</span><input class="sw-in" type="checkbox" name="${name}"><span class="sw" aria-hidden="true"></span></label>`;
    // Segmented control (also the tab bar): items are [value, label, disabled, icon]; `group` names it for screen readers.
    const seg = (name, items, cls = '', kind = 'seg', group = '') => `<div class="${kind} ${cls}" style="--n:${items.length}" role="radiogroup"${group ? ` aria-label="${group}"` : ''}><i class="thumb" aria-hidden="true"></i>${items.map(([v, l, off, icon]) => `<label class="${off ? 'off' : ''}" data-k="${v}"${off ? ` title="${NEED_SAVE}"` : ''}><input type="radio" name="${name}" value="${v}"${off ? ' disabled' : ''}><i class="fx" aria-hidden="true"></i>${icon ? svg(icon, 'ti') : ''}${l}</label>`).join('')}</div>`;
    // Header glyph: tray + arrow (idle/busy), a drawn check (done), an alert (error), plus a ring that orbits while busy.
    const GLYPH = `<span class="ic"><svg class="glyph" viewBox="0 -960 960 960" aria-hidden="true"><path class="tray" d="${ICONS.tray}"/><path class="ok" d="M250-470 410-310 720-620" pathLength="100"/><path class="bad" d="${ICONS.error}"/></svg><i class="arrow"><svg class="glyph" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS.arrow}"/></svg></i><i class="ring" aria-hidden="true"></i></span>`;
    // Bin with a separate lid so the lid can tip open.
    const BIN = `<span class="ri"><svg viewBox="0 -960 960 960" aria-hidden="true"><path class="lid" d="M160-720v-80h200v-40h240v40h200v80H160Z"/><path d="M200-720h80v520h400v-520h80v520q0 33-23.5 56.5T680-120H280q-33 0-56.5-23.5T200-200v-520Zm160 440h80v-360h-80v360Zm160 0h80v-360h-80v360Z"/></svg></span>`;
    const ckLine = c => `${pageTitle() || '현재 채팅방'} · ${c ? `마지막 저장 ${fmtDate(new Date(c.at))}${Number.isFinite(c.no) ? ` · ${c.no}턴까지` : ''}` : '이어 저장할 기준 지점이 아직 없어요'}`;
    const newHint = c => c ? `마지막 저장${Number.isFinite(c.no) ? `(${c.no}턴)` : ''} 뒤로 새로 생긴 턴만 저장해요.` : '';

    function dialogHtml(ck, theme) {
        return `<style>${UI_CSS}</style><div class="v" data-theme="${theme}"><div class="scrim"></div><div class="wrap"><div class="dlg" role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="t">
<div class="tb"><div class="lights"><button type="button" class="light r" data-act="close" title="닫기" aria-label="닫기"></button><span class="light y"></span><span class="light g"></span></div><h2 id="t">로그 저장</h2></div>
<div class="hd">${GLYPH}<div class="ttl"><p data-sub>${esc(ckLine(ck))}</p></div></div>
${seg('tab', [['main', '기본', false, 'article'], ['clean', '청소', false, 'clean'], ['more', '옵션', false, 'tune']], '', 'tabbar', '설정 탭')}
<div class="bd">
<div class="pane" data-pane="main">
<section class="sec"><h3>범위</h3>${seg('mode', [['all', '전체'], ['new', '새 턴만', !ck], ['recent', '최근'], ['range', '구간']], '', 'seg', '범위')}
<div class="extra"><p data-for="all">대화 처음부터 지금까지 모두 저장해요.</p><p data-for="new" data-new-hint>${esc(newHint(ck))}</p>
<div data-for="recent">최근 <input class="num" type="number" name="recent" min="1" inputmode="numeric" aria-label="최근 몇 턴"> 턴</div>
<div data-for="range"><input class="num" type="number" name="from" min="0" inputmode="numeric" aria-label="시작 턴"> 턴부터 <input class="num" type="number" name="to" min="0" inputmode="numeric" aria-label="끝 턴"> 턴까지</div></div></section>
<section class="sec"><h3>형식</h3>${seg('format', Object.entries(FORMATS).map(([k, f]) => [k, f.label]), '', 'seg', '형식')}<p class="hint" data-format-hint></p></section>
<section class="sec"><h3>로컬 데이터</h3><div class="card"><button type="button" class="row danger" data-act="wipe">${BIN}<span class="t"><span data-wipe-label></span><small data-wipe-sub></small></span></button></div>
<p class="hint warn">지금까지 저장한 턴 정보(마지막 저장 지점)를 모든 방에서 지워요. 지운 뒤에는 「새 턴만」을 못 쓰고, 처음부터 다시 저장해야 해요.</p></section>
</div>
<div class="pane" data-pane="clean">
<section class="sec"><div class="card">${sw('c-on', '메시지 청소', '저장할 때 아래 규칙으로 메시지를 정리해요', 'clean')}</div></section>
<section class="sec"><h3>기본 정리</h3><div class="card" data-clean>${CLEAN_ROWS.map(([k, l, s, i]) => sw(`c-${k}`, l, s, i)).join('')}
<div class="row fence">${tile('code')}<span class="t">코드블록</span>${seg('c-codeFence', [['keep', '유지'], ['fences', '경계만 삭제'], ['blocks', '블록 전체 삭제']], 'sm', 'seg', '코드블록')}</div></div></section>
<section class="sec"><h3>확장 프로그램 주입</h3><div class="card" data-clean>${INJECT_ROWS.map(([k, l, s, i]) => sw(`c-${k}`, l, s, i)).join('')}</div>
<p class="hint">RP에는 안 보이지만 메시지 원문에 숨어 있는 참고 블록이에요. 대화 내용은 건드리지 않아요.</p></section>
</div>
<div class="pane" data-pane="more">
<section class="sec"><h3>함께 넣기</h3><div class="card">${INCLUDE_ROWS.map(([k, l, s, i]) => sw(k, l, s, i)).join('')}</div></section>
<section class="sec"><h3>파일</h3><div class="card"><div class="row split">${tile('split')}<input class="num" type="number" name="splitSize" min="10" inputmode="numeric" aria-label="한 파일에 넣을 턴 수"><label class="lbl"><span class="t">턴마다 나눠 저장<small>큰 방은 나누면 파일이 가벼워요</small></span><input class="sw-in" type="checkbox" name="split"><span class="sw" aria-hidden="true"></span></label></div>${sw('zip', '여러 파일은 ZIP 하나로', '', 'zip')}</div></section>
</div>
</div>
<div class="ft"><i class="bar" aria-hidden="true"></i><div class="msg" aria-live="polite"></div><button type="button" class="btn ghost" data-act="close">닫기</button><button type="button" class="btn key" data-act="save">저장</button></div>
</div></div></div>`;
    }

    let openDialog = null;
    function openSaver() {
        if (openDialog?.isConnected) return; // a dialog removed by the page itself does not block a new one
        const route = routeChat();
        if (!route) { alert(`${APP.name}: 채팅방 안에서 눌러 주세요.`); return; }
        const opts = loadOpts(), ck = getCheckpoint(route.chatId);
        if (opts.mode === 'new' && !ck) opts.mode = 'all';
        const theme = document.body?.dataset.theme === 'dark' ? 'dark' : 'light';
        const prevFocus = document.activeElement;
        const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' });
        root.innerHTML = dialogHtml(ck, theme);
        const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
        const v = $('.v'), dlg = $('.dlg'), msg = $('.msg'), saveBtn = $('[data-act="save"]'), closeBtn = $('.ft [data-act="close"]'), wipeBtn = $('[data-act="wipe"]');
        const set = (name, value) => { for (const el of $$(`[name="${name}"]`)) { if (el.type === 'radio') el.checked = el.value === value; else if (el.type === 'checkbox') el.checked = Boolean(value); else el.value = value; } };
        // The sliding thumb follows the checked option; only a CSS variable and a class change.
        const syncSeg = s => { const labels = [...s.querySelectorAll('label')], i = Math.max(0, labels.findIndex(l => l.querySelector('input').checked)); s.style.setProperty('--i', i); labels.forEach((l, k) => l.classList.toggle('on', k === i)); };
        const hint = animate => { const el = $('[data-format-hint]'); el.textContent = FORMATS[($$('[name="format"]').find(x => x.checked) || {}).value]?.hint || ''; if (animate) el.animate([{ opacity: 0, transform: 'translateY(-3px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' }); };
        const syncClean = () => { const on = $('[name="c-on"]').checked; $$('[data-clean]').forEach(el => el.classList.toggle('dim', !on)); };
        // A row whose switch is on shows its icon at full colour (a class, so it works without :has()).
        const syncLit = () => $$('.row').forEach(r => r.classList.toggle('lit', Boolean(r.querySelector('.sw-in:checked'))));
        set('mode', opts.mode); set('recent', opts.recent); set('from', opts.from); set('to', opts.to); set('format', opts.format); set('splitSize', opts.splitSize);
        for (const k of ['info', 'memory', 'stats', 'alts', 'split', 'zip']) set(k, opts[k]);
        for (const k of CLEAN_KEYS) set(`c-${k}`, opts.clean[k]);
        set('c-codeFence', opts.clean.codeFence);
        set('tab', 'main');
        dlg.dataset.mode = opts.mode; dlg.dataset.tab = 'main';
        const TABS = ['main', 'clean', 'more'];
        $$('.seg, .tabbar').forEach(syncSeg); hint(false); syncClean(); syncLit();
        root.addEventListener('change', e => {
            const t = e.target, s = t.closest('.seg, .tabbar');
            if (s) syncSeg(s);
            if (t.name === 'tab') {
                // The new tab slides in from the side it sits on.
                dlg.style.setProperty('--dx', `${TABS.indexOf(t.value) > TABS.indexOf(dlg.dataset.tab) ? 18 : -18}px`);
                dlg.dataset.tab = t.value;
                return;
            }
            if (t.name === 'mode') dlg.dataset.mode = t.value;
            if (t.name === 'format') hint(true);
            if (t.name === 'c-on') syncClean();
            if (t.classList.contains('sw-in')) syncLit();
        });
        $('[name="splitSize"]').addEventListener('input', () => { set('split', true); syncLit(); });
        // Wheel outside a scrollable tab or message must not scroll the chat behind (that would also re-blur the glass).
        $('.wrap').addEventListener('wheel', e => { const box = e.target.closest('.pane, .msg'); if (!box || box.scrollHeight <= box.clientHeight) e.preventDefault(); }, { passive: false });
        const read = () => {
            const val = n => $(`[name="${n}"]`), radio = n => ($$(`[name="${n}"]`).find(el => el.checked) || {}).value;
            return {
                ...opts, mode: radio('mode') || 'all', recent: Number(val('recent').value) || 50, from: Number(val('from').value) || 0, to: Number(val('to').value) || 0, format: radio('format') || 'txt',
                info: val('info').checked, memory: val('memory').checked, stats: val('stats').checked, alts: val('alts').checked, split: val('split').checked, splitSize: Number(val('splitSize').value) || 1000, zip: val('zip').checked,
                clean: { ...Object.fromEntries(CLEAN_KEYS.map(k => [k, val(`c-${k}`).checked])), codeFence: radio('c-codeFence') || 'keep' },
            };
        };
        // 「새 턴만」 follows whether this room has a saved point.
        const syncSaved = c => {
            const label = $('.seg [data-k="new"]');
            label.classList.toggle('off', !c); label.querySelector('input').disabled = !c;
            if (c) label.removeAttribute('title'); else label.title = NEED_SAVE;
            if (!c && dlg.dataset.mode === 'new') { set('mode', 'all'); dlg.dataset.mode = 'all'; }
            $('[data-sub]').textContent = ckLine(c);
            $('[data-new-hint]').textContent = newHint(c);
            syncSeg(label.parentElement);
        };

        let controller = null, settle = 0, disarm = 0, armedAt = 0, saved = savedKeys().length;
        // A control that gets disabled while it has focus drops focus out of the dialog (and Escape with it).
        const keepFocus = el => { if (root.activeElement === el) dlg.focus({ preventScroll: true }); };
        // Header glyph state: busy while saving, done (check) or error (alert) for a moment, then back to idle.
        const setState = s => { clearTimeout(settle); if (s) dlg.dataset.state = s; else delete dlg.dataset.state; if (s === 'done' || s === 'error') settle = setTimeout(() => setState(''), 2600); };
        // Clearing saved history takes two taps: the first arms it (lid opens) for 3 s, the second clears. The second
        // click of a double-click (or a bouncing button) comes too soon to count.
        const wipeText = (label, sub) => { $('[data-wipe-label]').textContent = label; $('[data-wipe-sub]').textContent = sub; };
        const wipeIdle = () => { clearTimeout(disarm); delete wipeBtn.dataset.armed; delete wipeBtn.dataset.done; if (!saved) keepFocus(wipeBtn); wipeBtn.disabled = !saved; wipeText('저장 기록 비우기', saved ? `방 ${num(saved)}곳의 마지막 저장 지점` : '비울 기록이 없어요'); };
        const onWipe = () => {
            if (!('armed' in wipeBtn.dataset)) { wipeBtn.dataset.armed = ''; armedAt = performance.now(); wipeText('한 번 더 누르면 지워져요', '3초 안에 다시 누르세요'); disarm = setTimeout(wipeIdle, 3000); return; }
            if (performance.now() - armedAt < 500) return;
            clearTimeout(disarm);
            const n = wipeSaved();
            saved = savedKeys().length;
            keepFocus(wipeBtn);
            delete wipeBtn.dataset.armed; wipeBtn.dataset.done = ''; wipeBtn.disabled = true;
            wipeText('비웠어요', `방 ${num(n)}곳의 저장 기록을 지웠어요`);
            syncSaved(null);
        };
        wipeIdle();
        // The dialog belongs to the room it was opened in: going back to another chat closes it.
        const onRoute = () => { if (!controller && routeChat()?.chatId !== route.chatId) close(); };
        const close = () => {
            window.removeEventListener('popstate', onRoute);
            controller?.abort(); clearTimeout(settle); clearTimeout(disarm); openDialog = null;
            v.classList.add('out'); setTimeout(() => host.remove(), 200);
            if (prevFocus?.isConnected) prevFocus.focus?.({ preventScroll: true });
        };
        const ui = {
            progress: text => { msg.classList.remove('err'); msg.textContent = text; },
            confirmPartial: (why, n) => Promise.resolve(confirm(`${why}\n\n받은 메시지 ${num(n)}개만이라도 저장할까요?`)),
        };
        // The backdrop closes the dialog only when the press also started there (a drag out of the dialog does not).
        let pressedBackdrop = false;
        root.addEventListener('pointerdown', e => { pressedBackdrop = e.target === $('.wrap'); });
        root.addEventListener('click', async e => {
            const act = e.target.closest('[data-act]')?.dataset.act;
            if (act === 'wipe') { if (!controller) onWipe(); return; }
            if (act === 'close') { if (controller) controller.abort(); else close(); return; }
            if (e.target === $('.wrap') && pressedBackdrop && !controller) return close();
            if (act !== 'save' || controller) return;
            if (routeChat()?.chatId !== route.chatId) return close();
            const o = read();
            if (o.mode === 'range' && o.to < o.from) { msg.classList.add('err'); msg.textContent = '턴 범위를 다시 확인해 주세요.'; return; }
            saveOpts(o);
            controller = new AbortController();
            keepFocus(saveBtn);
            setState('busy'); saveBtn.disabled = true; saveBtn.textContent = '저장 중'; closeBtn.textContent = '취소';
            try {
                msg.classList.remove('err');
                msg.textContent = await runSave(o, ui, controller.signal, route);
                setState('done');
                // After a save, 「새 턴만」 and the history count are up to date without reopening the dialog.
                const c = getCheckpoint(route.chatId);
                if (c) syncSaved(c);
                saved = savedKeys().length; wipeIdle();
            } catch (error) {
                const cancelled = error.name === 'AbortError';
                msg.classList.add('err'); msg.textContent = cancelled ? '취소했어요.' : error.message;
                setState(cancelled ? '' : 'error');
            } finally {
                controller = null; saveBtn.disabled = false; saveBtn.textContent = '저장'; closeBtn.textContent = '닫기';
                if (routeChat()?.chatId !== route.chatId) return close(); // the page moved to another room while saving
                if (!root.activeElement || root.activeElement === dlg) saveBtn.focus({ preventScroll: true });
            }
        });
        // Escape closes; Tab stays inside the dialog (it is modal).
        root.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !controller) close();
            if (e.repeat && e.key === 'Enter' && e.target === wipeBtn) e.preventDefault(); // a held Enter is not a second tap
            if (e.key !== 'Tab') return;
            const first = $('[name="tab"]:checked'), last = saveBtn.disabled ? closeBtn : saveBtn, a = root.activeElement;
            if (e.shiftKey && (!a || a === first || a === dlg)) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && (!a || a === last)) { e.preventDefault(); first.focus(); }
        });
        document.body.appendChild(host);
        openDialog = host;
        window.addEventListener('popstate', onRoute);
        saveBtn.focus({ preventScroll: true });
    }

    // ---------- 「로그 저장」 row in Crack's right panel ----------
    // Material Symbols "download", the same family as Crack's own panel icons.
    const ICON = `<svg xmlns="http://www.w3.org/2000/svg" fill="var(--icon_secondary)" viewBox="0 -960 960 960" width="24" height="24" aria-hidden="true"><path d="${ICONS.arrow}${ICONS.tray}"/></svg>`;
    const ROW_MARK = 'data-crack-transcript';
    const isPanel = el => /\bborder-l\b/.test(el.className) && /\bbg-background\b/.test(el.className);
    function placeRow() {
        if (!routeChat()) return;
        for (const panel of document.querySelectorAll('div.bg-background.border-l')) {
            if (!isPanel(panel) || panel.querySelector(`[${ROW_MARK}]`)) continue;
            // Last row of the 「채팅방 설정」 group, else the row of a known item.
            let anchor = null;
            const heading = [...panel.querySelectorAll('span,p')].find(e => !e.children.length && e.textContent.trim() === '채팅방 설정');
            for (let el = heading?.nextElementSibling; el && el.querySelector?.('[role="button"]'); el = el.nextElementSibling) anchor = el;
            if (!anchor) anchor = [...panel.querySelectorAll('[role="button"]')].find(r => /^(키보드 단축키|요약 메모리|유저 노트)$/.test(r.textContent.trim()))?.parentElement || null;
            const sample = anchor?.querySelector('[role="button"]');
            if (!sample) continue;
            const wrap = document.createElement('div');
            wrap.className = anchor.className;
            wrap.setAttribute(ROW_MARK, '');
            const row = document.createElement('div');
            row.setAttribute('role', 'button');
            row.tabIndex = 0;
            row.className = sample.className;
            const inner = document.createElement('span');
            inner.className = sample.firstElementChild?.className || 'flex space-x-2 items-center';
            inner.innerHTML = `${ICON}<span class="${esc(sample.querySelector('span span')?.className || 'whitespace-nowrap overflow-hidden text-ellipsis typo-text-sm_leading-none_medium')}">로그 저장</span>`;
            row.appendChild(inner);
            // Our own handler only: the event stops here, so Crack's handlers never see a click on this row.
            row.addEventListener('click', e => { e.stopPropagation(); openSaver(); });
            row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); openSaver(); } });
            wrap.appendChild(row);
            anchor.after(wrap);
            // 같은 모양으로 「대화 캡처」 줄도 바로 아래에 넣어요.
            if (typeof transcriptApi.extraRow === 'function') {
                const extra = transcriptApi.extraRow(wrap, row, inner);
                if (extra) wrap.after(extra);
            }
        }
    }

    // The Node test hook (module.exports) loads the script without wiring the page.
    if (hasDom && !(typeof module === 'object' && module.exports)) {
        // The panel row needs no GM API, so it is placed even where the manager has no menu commands.
        transcriptApi.open = openSaver; transcriptApi.placeRow = placeRow;
        // No observers: a click (opening the panel, moving to another room) may re-render the panel, so the row is
        // checked every half second for a few seconds after each click. Moving to another room swaps in a whole new
        // panel some time after the address changes (0.7 s measured, longer on a slow connection; a single check at
        // 0.4 s still saw the old panel with its row and missed the new one), so after a move the checks go on for 10 s.
        let timer = 0, until = 0, path = location.pathname;
        const tick = () => {
            timer = 0;
            if (location.pathname !== path) { path = location.pathname; until = Math.max(until, Date.now() + 10000); }
            placeRow();
            if (Date.now() < until) timer = setTimeout(tick, 500);
        };
        const soon = (ms = 3000) => { until = Math.max(until, Date.now() + ms); if (!timer) timer = setTimeout(tick, 250); };
        document.addEventListener('click', () => soon(), true);
        document.addEventListener('keyup', e => { if (e.ctrlKey || e.metaKey || e.altKey) soon(); }, true);
        window.addEventListener('popstate', () => soon(10000));
        soon(10000); // while the page first loads
    }

    // Test hook: Node, or a page that set window.__CT_TEST before loading (never set by the userscript itself).
    const hook = { net, io, runSave, api, fetchMessages, fetchChat, fetchMemories, buildThread, toTurns, numberTurns, pickTurns, computeStats, cleanContent, cleanTurns, cleaningFor, loadOpts, buildTxt, buildHtml, buildMd, buildJson, buildEpub, makeZip, crc32, makeFiles, bundle, routeChat, idTime, placeRow, openSaver, savedKeys, wipeSaved, DEFAULTS };
    if (typeof module === 'object' && module.exports) module.exports = hook;
    else if (hasDom && window.__CT_TEST) window.__CT_TEST = hook;
})();
  }

  // =====================================================================
  // 5) 글자수 · 생성 시각 — 답변 아래 크랙 기본 툴바에 「1,400자 · 날짜 시각」 (Crack Char Clock Badge 1.2.8)
  // 설정은 예전 스크립트와 같은 이름으로 저장돼서 쓰던 켜짐/꺼짐이 그대로 이어집니다.
  // =====================================================================
  const clockApi = { get: null, set: null };
  function startClock() {
(function () {
    'use strict';

    const API_BASE = 'https://crack-api.wrtn.ai/crack-gen/v3';
    const SCRIPT_NS = 'crack-char-clock-badge';
    const LOG_PREFIX = '[Crack Char Clock Badge]';
    const BADGE_CLASS = `${SCRIPT_NS}-badge`;
    const COMPARE_BUTTON_RE = /답변\s*비교\s*(\d+)\s*\/\s*(\d+)/;
    const USER_PAD_ABS_PLACEMENT = 'user-pad-abs';
    const USER_NOVEL_PAD_ABS_PLACEMENT = 'user-novel-pad-abs';
    const USER_FLOW_ROW_CLASS = `${SCRIPT_NS}-flow-row`;
    const USER_BUBBLE_FLOW_PLACEMENT = 'user-bubble-flow';
    const USER_NOVEL_FLOW_PLACEMENT = 'user-novel-flow';
    const MESSAGE_SELECTOR = 'div[data-message-group-id]';
    const MESSAGE_LIMIT = 200;

    const SETTING_KEYS = {
        showChars: `${SCRIPT_NS}:showChars`,
        showTime: `${SCRIPT_NS}:showTime`
    };

    const DEFAULT_SETTINGS = {
        showChars: true,
        showTime: true
    };

    // 답변 비교 n/m 상태에서 data-message-group-id가 실제 현재 답변 ID가 아닐 수 있어서,
    // API 메시지 목록을 읽어 현재 표시 중인 리롤 답변의 시간/글자수를 보정합니다.
    // API 실패 시에는 DOM의 data-message-group-id 기준 시간으로 fallback합니다.
    const RESOLVE_COMPARE_BY_API = true;

    // 새 답변이 생성된 직후에는 기존 messages API 캐시에 새 messageId가 없을 수 있습니다.
    // 글자수 미해결 상태에서만 캐시를 제한적으로 새로고침해, 새 메시지 글자수가 계속 time-only로 남는 문제를 막습니다.
    const API_FORCE_REFRESH_MIN_INTERVAL = 1600;

    let lastUrlKey = getUrlKey();
    let scanTimer = null;
    let apiCache = null;
    let apiPromise = null;
    let forcedApiRefreshPromise = null;
    let lastForcedApiRefreshAt = 0;
    const resultCache = new Map();
    const queuedGroups = new Set();
    const retryGroups = new Set();
    let fullScanPending = false;

    function getUrlKey() {
        return location.origin + location.pathname + location.search;
    }

    function resetPageCacheIfNeeded() {
        const key = getUrlKey();
        if (key === lastUrlKey) return;

        lastUrlKey = key;
        retryGroups.clear();
        apiCache = null;
        apiPromise = null;
        resultCache.clear();
    }

    function legacySettingKey(name) {
        const oldNs = 'crack-message-info-badge';
        if (name === 'showChars') return `${oldNs}:showChars`;
        if (name === 'showTime') return `${oldNs}:showTime`;
        return '';
    }

    function getSetting(name) {
        const key = SETTING_KEYS[name];
        const fallback = DEFAULT_SETTINGS[name];
        const legacyKey = legacySettingKey(name);

        try {
            if (typeof GM_getValue === 'function') {
                const saved = GM_getValue(key, undefined);
                if (typeof saved !== 'undefined') return saved !== false;

                if (legacyKey) {
                    const legacy = GM_getValue(legacyKey, undefined);
                    if (typeof legacy !== 'undefined') return legacy !== false;
                }

                return fallback;
            }
        } catch (e) {}

        try {
            const saved = localStorage.getItem(key);
            if (saved != null) return saved !== 'false';

            if (legacyKey) {
                const legacy = localStorage.getItem(legacyKey);
                if (legacy != null) return legacy !== 'false';
            }

            return fallback;
        } catch (e) {
            return fallback;
        }
    }

    function setSetting(name, value) {
        const key = SETTING_KEYS[name];
        const bool = !!value;

        try {
            if (typeof GM_setValue === 'function') {
                GM_setValue(key, bool);
            }
        } catch (e) {}

        try {
            localStorage.setItem(key, String(bool));
        } catch (e) {}
    }

    function anyInfoEnabled() {
        return getSetting('showChars') || getSetting('showTime');
    }

    function needApiForInfo() {
        // 글자수뿐 아니라 역할 보정에도 messages API를 씁니다.
        return anyInfoEnabled();
    }

    function toggleSetting(name, label) {
        const next = !getSetting(name);
        setSetting(name, next);

        // 설정 변경 후 기존 캐시를 버려야 껐다 켰을 때 글자수/API 보정이 즉시 반영됩니다.
        resultCache.clear();

        if (!anyInfoEnabled()) {
            retryGroups.clear();
            removeAllBadges();
        } else {
            scanAllVisibleGroups();
        }

        console.info(`${LOG_PREFIX} ${label}: ${next ? 'ON' : 'OFF'}`);
    }

    function registerMenuCommands() {
        if (typeof GM_registerMenuCommand !== 'function') return;

        GM_registerMenuCommand('글자수 On/Off', () => {
            toggleSetting('showChars', '글자수');
        });

        GM_registerMenuCommand('생성 시간 On/Off', () => {
            toggleSetting('showTime', '생성 시간');
        });
    }

    function normalizeText(text = '') {
        return String(text || '').replace(/\s+/g, ' ').trim();
    }

    function countChars(text = '') {
        // [...str] 기준이라 이모지/서로게이트 페어를 1글자로 세는 쪽에 가깝습니다.
        return [...String(text || '')].length;
    }

    function formatNumber(value) {
        if (typeof value !== 'number' || !Number.isFinite(value)) return '';
        return value.toLocaleString('ko-KR');
    }

    function getCookie(name) {
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const match = document.cookie.match(new RegExp('(?:^|; )' + escaped + '=([^;]*)'));
        return match ? decodeURIComponent(match[1]) : null;
    }

    function getCommonHeaders() {
        const token = getCookie('access_token');
        const headers = {
            accept: 'application/json, text/plain, */*',
            platform: 'web',
            'wrtn-locale': 'ko-KR'
        };

        if (token) headers.authorization = `Bearer ${token}`;

        const wrtnId = getCookie('__w_id');
        if (wrtnId) headers['x-wrtn-id'] = wrtnId;

        const mixpanelId = getCookie('Mixpanel-Distinct-Id');
        if (mixpanelId) headers['mixpanel-distinct-id'] = mixpanelId;

        return headers;
    }

    function extractChatIdFromUrl(url = location.href) {
        const str = String(url || '');
        const patterns = [
            /\/episodes\/([a-f0-9]{24})(?:[/?#]|$)/i,
            /\/chats\/([a-f0-9]{24})(?:[/?#]|$)/i,
            /"chatId":"([a-f0-9]{24})"/i
        ];

        for (const pattern of patterns) {
            const match = str.match(pattern);
            if (match) return match[1];
        }

        return null;
    }

    function findChatId() {
        const fromUrl = extractChatIdFromUrl();
        if (fromUrl) return fromUrl;

        try {
            return extractChatIdFromUrl(document.documentElement.innerHTML);
        } catch (e) {
            return null;
        }
    }

    async function fetchAllMessagesOnce(options = {}) {
        const force = !!options.force;

        if (!force && apiCache) return apiCache;
        if (apiPromise) return apiPromise;

        if (force) apiCache = null;

        const chatId = findChatId();
        if (!chatId) throw new Error('chatId not found');

        apiPromise = fetch(`${API_BASE}/chats/${chatId}/messages?limit=${MESSAGE_LIMIT}`, {
            method: 'GET',
            credentials: 'include',
            headers: getCommonHeaders()
        })
            .then(async res => {
                if (!res.ok) throw new Error(`messages fetch failed: ${res.status}`);
                const json = await res.json();
                const messages = json?.data?.messages || json?.messages || [];
                const list = Array.isArray(messages) ? messages : [];
                apiCache = buildApiCache(list);
                return apiCache;
            })
            .catch(err => {
                console.warn(`${LOG_PREFIX} API resolve failed:`, err);
                apiCache = null;
                throw err;
            })
            .finally(() => {
                apiPromise = null;
            });

        return apiPromise;
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function refreshApiCacheThrottled() {
        if (forcedApiRefreshPromise) return forcedApiRefreshPromise;

        forcedApiRefreshPromise = (async () => {
            const elapsed = Date.now() - lastForcedApiRefreshAt;
            const wait = Math.max(0, API_FORCE_REFRESH_MIN_INTERVAL - elapsed);
            if (wait > 0) await sleep(wait);

            lastForcedApiRefreshAt = Date.now();
            return fetchAllMessagesOnce({ force: true });
        })().finally(() => {
            forcedApiRefreshPromise = null;
        });

        return forcedApiRefreshPromise;
    }

    function hasResolvedChars(resolved) {
        return typeof resolved?.charCount === 'number' && Number.isFinite(resolved.charCount);
    }

    function buildApiCache(messages) {
        const idMap = new Map();
        const apiIndexMap = new Map();

        messages.forEach((msg, index) => {
            const id = messageIdOf(msg);
            if (!id) return;
            idMap.set(id, msg);
            apiIndexMap.set(id, index);
        });

        return { messages, idMap, apiIndexMap };
    }

    function messageIdOf(msg) {
        return msg?._id || msg?.id || msg?.messageId || '';
    }

    function isAssistantMessage(msg) {
        return String(msg?.role || '').toLowerCase() === 'assistant';
    }

    function isUserResolvedMessage(resolved) {
        return String(resolved?.role || '').toLowerCase() === 'user';
    }

    function messageContentOf(msg) {
        if (!msg) return '';

        const direct = msg.content ?? msg.text ?? msg.message ?? msg.answer ?? msg.response ?? '';
        if (typeof direct === 'string') return direct;

        if (Array.isArray(direct)) {
            return direct.map(item => {
                if (typeof item === 'string') return item;
                if (item && typeof item === 'object') {
                    return item.text || item.content || item.value || '';
                }
                return '';
            }).join('');
        }

        if (direct && typeof direct === 'object') {
            return direct.text || direct.content || direct.value || '';
        }

        return '';
    }

    function sortVariantsUiOrder(variants, apiIndexMap) {
        // 크랙 메시지 API는 보통 최신 리롤이 앞에 옵니다.
        // UI의 답변 1 → n 순서로 보려면 API index가 큰 것부터 정렬합니다.
        return [...variants].sort((a, b) => {
            const ai = apiIndexMap.get(messageIdOf(a)) ?? 0;
            const bi = apiIndexMap.get(messageIdOf(b)) ?? 0;
            return bi - ai;
        });
    }

    function getGroupMessageId(group) {
        return group?.getAttribute?.('data-message-group-id') || '';
    }

    function isObjectId(value = '') {
        return /^[a-f0-9]{24}$/i.test(String(value || ''));
    }

    function objectIdToDate(objectId = '') {
        if (!isObjectId(objectId)) return null;

        const seconds = parseInt(String(objectId).slice(0, 8), 16);
        if (!Number.isFinite(seconds) || seconds <= 0) return null;

        const date = new Date(seconds * 1000);
        if (Number.isNaN(date.getTime())) return null;

        return date;
    }

    function findCompareButtonInGroup(group) {
        if (!group) return null;

        const buttons = Array.from(group.querySelectorAll('button'));
        return buttons.find(btn => COMPARE_BUTTON_RE.test(normalizeText(btn.textContent || ''))) || null;
    }

    function parseCompareButton(group) {
        const btn = findCompareButtonInGroup(group);
        if (!btn) return null;

        const text = normalizeText(btn.textContent || '');
        const match = text.match(COMPARE_BUTTON_RE);
        if (!match) return null;

        return {
            current: Number(match[1]),
            total: Number(match[2])
        };
    }

    function makeCacheKey(group) {
        const id = getGroupMessageId(group);
        const compare = parseCompareButton(group);
        return compare ? `${id}:${compare.current}/${compare.total}` : id;
    }

    function resolveByDomId(group) {
        const domId = getGroupMessageId(group);
        const date = objectIdToDate(domId);

        return {
            messageId: domId,
            date,
            source: 'dom',
            role: null,
            note: date ? 'DOM messageId 기준 생성 시각' : 'ObjectId 형식이 아니어서 시간 계산 불가',
            charCount: null
        };
    }

    function enrichResolvedWithMessage(resolved, msg, sourceNote) {
        if (!msg) return resolved;

        const currentId = messageIdOf(msg) || resolved.messageId;
        const content = messageContentOf(msg);

        return {
            ...resolved,
            messageId: currentId,
            date: objectIdToDate(currentId) || resolved.date,
            source: sourceNote || resolved.source,
            role: String(msg?.role || resolved.role || '').toLowerCase() || null,
            note: sourceNote === 'api-current-reroll'
                ? resolved.note
                : 'messages API 기준 메시지 본문/생성 시각',
            charCount: content ? countChars(content) : null
        };
    }

    async function resolveCurrentMessageInfo(group, options = {}) {
        const fallback = resolveByDomId(group);
        const compare = parseCompareButton(group);

        const shouldUseApi =
            needApiForInfo() ||
            (RESOLVE_COMPARE_BY_API && compare && compare.total > 1);

        if (!shouldUseApi) return fallback;
        if (!fallback.messageId || !isObjectId(fallback.messageId)) return fallback;

        try {
            const { messages, idMap, apiIndexMap } = await fetchAllMessagesOnce(options);

            if (RESOLVE_COMPARE_BY_API && compare && compare.total > 1) {
                const anchor = idMap.get(fallback.messageId);

                if (!anchor || !isAssistantMessage(anchor) || !anchor.parentTurnId) {
                    return enrichResolvedWithMessage(fallback, idMap.get(fallback.messageId), 'api-message');
                }

                const variants = messages.filter(msg =>
                    isAssistantMessage(msg) &&
                    msg.parentTurnId &&
                    msg.parentTurnId === anchor.parentTurnId &&
                    messageIdOf(msg)
                );

                if (variants.length !== compare.total) {
                    return enrichResolvedWithMessage(fallback, idMap.get(fallback.messageId), 'api-message');
                }

                const ordered = sortVariantsUiOrder(variants, apiIndexMap);
                const currentMsg = ordered[compare.current - 1];
                const currentId = messageIdOf(currentMsg);
                const date = objectIdToDate(currentId);

                if (!date) {
                    return enrichResolvedWithMessage(fallback, currentMsg, 'api-current-reroll');
                }

                return enrichResolvedWithMessage({
                    messageId: currentId,
                    date,
                    source: 'api-current-reroll',
                    note: `답변 비교 ${compare.current}/${compare.total} 현재 답변 기준`
                }, currentMsg, 'api-current-reroll');
            }

            return enrichResolvedWithMessage(fallback, idMap.get(fallback.messageId), 'api-message');
        } catch (e) {
            return fallback;
        }
    }

    function pad2(n) {
        return String(n).padStart(2, '0');
    }

    function formatBadgeDate(date) {
        if (!date) return '';

        // 요청 형식: 0000.00.00. 24:00
        // 실제 표기는 24시간제 HH:mm으로 표시합니다.
        return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}. ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
    }

    function formatFullDate(date) {
        if (!date) return '';

        return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ` +
            `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
    }

    function buildBadgeParts(resolved) {
        const parts = [];

        // 요청 순서: 몇 자 · 시간
        if (getSetting('showChars') && hasResolvedChars(resolved)) {
            parts.push(`${formatNumber(resolved.charCount)}자`);
        }

        if (getSetting('showTime') && resolved?.date) {
            parts.push(formatBadgeDate(resolved.date));
        }

        return parts;
    }

    function findMessageOptionAnchor(group) {
        if (!group) return null;

        const optionButton = group.querySelector('button[aria-label="메시지 옵션"]');
        if (!optionButton) return null;

        return optionButton.closest('.dropdown-button') || optionButton;
    }

    function findRerollButtonAnchor(group) {
        if (!group) return null;

        const buttons = Array.from(group.querySelectorAll('button'));
        const compareButton = findCompareButtonInGroup(group);
        const optionButton = group.querySelector('button[aria-label="메시지 옵션"]');

        return buttons.find(btn => {
            if (!btn || btn === compareButton || btn === optionButton) return false;
            if (btn.closest('.dropdown-button')) return false;

            const text = normalizeText(btn.textContent || '');
            if (COMPARE_BUTTON_RE.test(text)) return false;

            const html = btn.innerHTML || '';
            return (
                html.includes('M3.8 12a8.2') ||
                html.includes('M3.8 12') ||
                html.includes('A9.8 9.8') ||
                html.includes('A8.21 8.21') ||
                /viewBox="0 0 24 24"[\s\S]*?M3\.8\s+12/.test(html)
            );
        }) || null;
    }

    function findSmartAnchor(group) {
        // AI 답변: 답변 비교 버튼 왼쪽 → 리롤 버튼 왼쪽 → ... 메뉴 왼쪽
        // 유저 메시지/지나간 메시지: ... 메뉴 왼쪽
        const compareButton = findCompareButtonInGroup(group);
        if (compareButton) {
            return {
                anchor: compareButton,
                placement: 'compare-left'
            };
        }

        const rerollButton = findRerollButtonAnchor(group);
        if (rerollButton) {
            return {
                anchor: rerollButton,
                placement: 'reroll-left'
            };
        }

        const optionAnchor = findMessageOptionAnchor(group);
        if (optionAnchor) {
            return {
                anchor: optionAnchor,
                placement: 'option-left'
            };
        }

        return {
            anchor: null,
            placement: 'fallback'
        };
    }

    function getVisibleRect(el) {
        if (!el || typeof el.getBoundingClientRect !== 'function') return null;
        const rect = el.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        return rect;
    }

    function findUserPadAbsContainer(group) {
        if (!group) return null;

        // UI 2 기준 유저 말풍선 바깥 wrapper:
        // div.flex.flex-col.gap-2.relative.mb-5.w-full.items-end
        // 이미 relative + mb-5를 가진 이 컨테이너의 기존 아래 여백을 배지 자리로 재활용합니다.
        const selectors = [
            ':scope > div.relative.mb-5.w-full.items-end',
            ':scope > div.relative.mb-5.items-end',
            'div.relative.mb-5.w-full.items-end',
            'div.relative.mb-5.items-end'
        ];

        for (const selector of selectors) {
            try {
                const found = group.querySelector(selector);
                if (found && getVisibleRect(found)) return found;
            } catch (e) {}
        }

        return null;
    }

    function ensurePositionAnchor(el) {
        if (!el) return;

        try {
            const position = getComputedStyle(el).position;
            if (!position || position === 'static') {
                el.style.position = 'relative';
            }
        } catch (e) {
            el.style.position = 'relative';
        }
    }

    function findUserNovelPadAbsContainer(group) {
        if (!group) return null;

        // UI 2 소설형 유저 메시지 기준 박스:
        // div.flex.flex-row.gap-4.w-full.items-end.justify-between.border-y.border-outline_tertiary.py-5
        // 이 박스의 아래쪽 py-5 패딩 영역을 배지 자리로 재활용합니다.
        // 말풍선형은 mb-5 + bg-surface_chat_secondary 쪽을 쓰므로 여기와 분리됩니다.
        const selectors = [
            ':scope div.flex.flex-row.gap-4.w-full.items-end.justify-between.border-y.border-outline_tertiary.py-5',
            ':scope div.border-y.border-outline_tertiary.py-5',
            ':scope div[class*="border-y"][class*="border-outline_tertiary"][class*="py-5"]',
            ':scope div[class*="border-y"][class*="py-5"]'
        ];

        for (const selector of selectors) {
            try {
                const found = group.querySelector(selector);
                if (found && getVisibleRect(found)) return found;
            } catch (e) {}
        }

        return null;
    }

    function ensureUserFlowRowAfter(box) {
        const parent = box?.parentElement;
        if (!parent) return null;

        let row = box.nextElementSibling;
        if (!row || !row.classList?.contains(USER_FLOW_ROW_CLASS)) {
            row = document.createElement('div');
            row.className = USER_FLOW_ROW_CLASS;
            parent.insertBefore(row, box.nextSibling);
        }
        return row;
    }

    function ensureUserFlowRowInside(wrap) {
        if (!wrap) return null;

        let row = wrap.querySelector(`:scope > .${USER_FLOW_ROW_CLASS}`);
        if (!row) {
            row = document.createElement('div');
            row.className = USER_FLOW_ROW_CLASS;
            wrap.appendChild(row);
        } else if (row !== wrap.lastElementChild) {
            wrap.appendChild(row);
        }
        return row;
    }

    function ensureUserPadAbs(group, badge) {
        if (!group || !badge) return false;

        // 소설형 UI 2: border-y + py-5 박스는 flex-row라 박스 안에 넣으면 옆으로 붙습니다.
        // 박스 바로 아래에 normal-flow 줄을 만들어 그 안에 배지를 넣습니다. (absolute 제거)
        const novelBox = findUserNovelPadAbsContainer(group);
        if (novelBox) {
            const row = ensureUserFlowRowAfter(novelBox);
            if (row) {
                if (badge.parentElement !== row) row.appendChild(badge);
                badge.dataset.placement = USER_NOVEL_FLOW_PLACEMENT;
                return true;
            }
        }

        // 말풍선형 UI: flex-col items-end wrapper의 마지막 자식 줄로 넣으면
        // 말풍선 아래에 우측 정렬로 자연스럽게 쌓입니다. (absolute 제거)
        const bubbleWrap = findUserPadAbsContainer(group);
        if (bubbleWrap) {
            const row = ensureUserFlowRowInside(bubbleWrap);
            if (row) {
                if (badge.parentElement !== row) row.appendChild(badge);
                badge.dataset.placement = USER_BUBBLE_FLOW_PLACEMENT;
                return true;
            }
        }

        return false;
    }

    function ensureBadge(group, resolved) {
        let badge = group.querySelector(`.${BADGE_CLASS}`);

        if (!badge) {
            badge = document.createElement('span');
            badge.className = `${BADGE_CLASS} relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap font-medium transition-colors duration-200 h-6 rounded px-2 py-1 text-xs bg-transparent text-line-gray-2`;
            badge.setAttribute('aria-label', '메시지 정보');
        }

        // 유저 메시지는 UI 유형별 기존 여백에 absolute로 얹습니다.
        // 새 줄을 만들지 않고, 말풍선 옆 flex 공간도 먹지 않고, 본문 끝에 섞이지도 않게 합니다.
        if (isUserResolvedMessage(resolved) && ensureUserPadAbs(group, badge)) {
            return badge;
        }

        const { anchor, placement } = findSmartAnchor(group);

        if (anchor?.parentElement) {
            if (badge.parentElement !== anchor.parentElement || badge.nextElementSibling !== anchor) {
                anchor.parentElement.insertBefore(badge, anchor);
            }
            badge.dataset.placement = placement;
        } else if (badge.parentElement !== group) {
            group.appendChild(badge);
            badge.dataset.placement = 'fallback';
        }

        return badge;
    }

    function removeBadge(group) {
        group?.querySelector?.(`.${BADGE_CLASS}`)?.remove();
    }

    function removeAllBadges() {
        document.querySelectorAll(`.${BADGE_CLASS}`).forEach(el => el.remove());
    }

    function setBadge(group, resolved) {
        const parts = buildBadgeParts(resolved);

        if (!parts.length) {
            removeBadge(group);
            return;
        }

        const badge = ensureBadge(group, resolved);

        // 다운그레이드 방지:
        // 글자수가 이미 붙어있는데, API 실패/미스 fallback 결과가 뒤늦게 와서
        // 시간-only 배지로 덮어쓰는 것을 막습니다.
        const wantChars = getSetting('showChars');
        const hasCharsNow = /\d[\d,]*자/.test(badge.textContent || '');
        const hasCharsNew = hasResolvedChars(resolved);
        if (wantChars && hasCharsNow && !hasCharsNew) return;

        const label = parts.join(' · ');
        const full = formatFullDate(resolved.date);

        const titleLines = [
            label,
            full ? `생성 시각: ${full}` : '',
            hasResolvedChars(resolved) ? `글자수: ${formatNumber(resolved.charCount)}자 (API content 기준)` : '',
            resolved.note || '',
            resolved.messageId ? `messageId: ${resolved.messageId}` : ''
        ].filter(Boolean);

        const title = titleLines.join('\n');
        const source = resolved.source || 'dom';

        // 값이 실제로 바뀐 경우에만 DOM 갱신합니다.
        // textContent를 같은 값으로 다시 써도 childList mutation이 발생할 수 있어서,
        // 자기 MutationObserver를 계속 깨우는 무한 루프를 차단합니다.
        if (badge.textContent !== label) badge.textContent = label;
        if (badge.title !== title) badge.title = title;
        if (badge.dataset.source !== source) badge.dataset.source = source;

        const role = resolved.role || '';
        if (role && badge.dataset.role !== role) badge.dataset.role = role;
        if (!role && 'role' in badge.dataset) delete badge.dataset.role;

        if (resolved.source === 'api-current-reroll') {
            if (badge.dataset.rerollResolved !== 'true') badge.dataset.rerollResolved = 'true';
        } else if ('rerollResolved' in badge.dataset) {
            delete badge.dataset.rerollResolved;
        }
    }

    function isUserGroupByDom(group) {
        // messages API role 응답 전에도, 유저 말풍선/소설형 박스 구조만 보고 유저 메시지를 판정합니다.
        // ensureUserPadAbs가 실제로 노리는 컨테이너와 동일 기준이라, 최종 배치와 어긋나지 않습니다.
        if (!group) return false;
        return !!(findUserNovelPadAbsContainer(group) || findUserPadAbsContainer(group));
    }

    function applyDomUserRole(group, resolved) {
        if (!resolved || resolved.role || !isUserGroupByDom(group)) return resolved;
        return { ...resolved, role: 'user' };
    }

    function cacheResolvedIfReady(key, resolved) {
        if (!getSetting('showChars') || hasResolvedChars(resolved)) {
            resultCache.set(key, resolved);
        }
    }

    function processGroup(group) {
        if (!group?.isConnected || !group.matches?.(MESSAGE_SELECTOR)) return;

        if (!anyInfoEnabled()) {
            removeBadge(group);
            return;
        }

        const key = makeCacheKey(group);
        if (!key) return;

        const cached = resultCache.get(key);

        if (cached) {
            retryGroups.delete(group);
            setBadge(group, cached);
            return;
        }

        retryGroups.add(group);
        const fallback = applyDomUserRole(group, resolveByDomId(group));

        if (fallback.date && getSetting('showTime')) {
            // API 보정 전에도 바로 보이게 가볍게 붙입니다.
            setBadge(group, fallback);
        }

        resolveCurrentMessageInfo(group).then(resolved => {
            resolved = applyDomUserRole(group, resolved);

            // 글자수가 필요한데 못 구한 결과(fallback/API 미스)는 캐시에 박지 않습니다.
            // 한 번 실패한 time-only 결과가 영구 캐시되어 글자수 재시도를 막는 문제를 방지합니다.
            const needChars = getSetting('showChars');
            const gotChars = hasResolvedChars(resolved);

            cacheResolvedIfReady(key, resolved);
            setBadge(group, resolved);

            // 새 답변은 기존 messages API 캐시에 아직 없을 수 있습니다.
            // 글자수가 필요하지만 못 구한 경우에만 API 캐시를 한 번 새로고침한 뒤 재확인합니다.
            if (needChars && !gotChars && group.isConnected) {
                refreshApiCacheThrottled()
                    .then(() => {
                        if (!group.isConnected || resultCache.has(key)) return null;
                        return resolveCurrentMessageInfo(group, { force: false });
                    })
                    .then(retryResolved => {
                        if (!retryResolved) return;

                        retryResolved = applyDomUserRole(group, retryResolved);
                        cacheResolvedIfReady(key, retryResolved);
                        setBadge(group, retryResolved);
                    })
                    .catch(err => {
                        console.warn(`${LOG_PREFIX} API refresh retry failed:`, err);
                    });
            }
        });
    }

    function collectGroupsFromNode(node) {
        if (!node) return [];
        const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
        if (!el) return [];
        const owner = el.closest?.(MESSAGE_SELECTOR);
        if (owner) return [owner];
        return Array.from(el.querySelectorAll?.(MESSAGE_SELECTOR) || []);
    }

    function scanAllVisibleGroups() {
        resetPageCacheIfNeeded();

        if (!anyInfoEnabled()) {
            removeAllBadges();
            return;
        }

        document.querySelectorAll(MESSAGE_SELECTOR).forEach(processGroup);
    }

    function scheduleScan(nodes = null) {
        if (nodes === null) fullScanPending = true;
        else for (const node of nodes) {
            for (const group of collectGroupsFromNode(node)) if (group.isConnected) queuedGroups.add(group);
        }
        if (!fullScanPending && !queuedGroups.size) return;
        // Coalesce a burst without discarding earlier groups or starving under streaming.
        if (scanTimer !== null) return;
        scanTimer = setTimeout(() => {
            scanTimer = null;
            const full = fullScanPending || getUrlKey() !== lastUrlKey;
            fullScanPending = false;
            const groups = Array.from(queuedGroups);
            queuedGroups.clear();
            resetPageCacheIfNeeded();
            if (!anyInfoEnabled()) {
                retryGroups.clear();
                removeAllBadges();
                return;
            }
            if (full) scanAllVisibleGroups();
            else groups.forEach(group => { if (group.isConnected) processGroup(group); });
        }, 120);
    }

    function injectStyles() {
        GM_addStyle(`
            .${BADGE_CLASS} {
                flex: 0 0 auto;
                width: fit-content;
                max-width: 100%;
                height: 1.5rem;
                min-height: 1.5rem;
                margin: 0;
                padding: .25rem .5rem;
                border: 0 !important;
                border-radius: 4px;
                background-color: var(--transparent) !important;
                background-image: none !important;
                color: hsl(var(--line-gray-2)) !important;
                font-size: 12px;
                font-weight: 500;
                line-height: inherit;
                letter-spacing: inherit;
                white-space: nowrap;
                user-select: none;
                pointer-events: none;
                opacity: 1;
                box-sizing: border-box;
                vertical-align: middle;
                -webkit-font-smoothing: antialiased;
                transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
                transition-timing-function: cubic-bezier(.4,0,.2,1);
                transition-duration: .2s;
            }

            .${BADGE_CLASS}[data-placement="fallback"] {
                margin: 4px 10px 0 auto;
            }

            .${BADGE_CLASS}[data-placement="compare-left"],
            .${BADGE_CLASS}[data-placement="reroll-left"],
            .${BADGE_CLASS}[data-placement="option-left"] {
                align-self: center;
            }

            /* 유저 배지: absolute 대신 normal-flow 줄에 배치 (입력창 위로 떠오름 방지) */
            .${USER_FLOW_ROW_CLASS} {
                width: 100%;
                flex-basis: 100%;
                text-align: right;
                pointer-events: none;
            }

            .${BADGE_CLASS}[data-placement="user-bubble-flow"],
            .${BADGE_CLASS}[data-placement="user-novel-flow"] {
                position: static;
                display: inline-flex;
                align-items: center;
                justify-content: flex-end;
                flex: 0 0 auto;
                width: fit-content;
                max-width: 100%;
                height: 18px;
                min-height: 18px;
                max-height: 18px;
                margin: 0;
                padding: 0;
                border: 0 !important;
                border-radius: 0;
                background-color: transparent !important;
                background-image: none !important;
                color: hsl(var(--line-gray-2)) !important;
                font-size: 12px;
                font-weight: 500;
                line-height: 18px;
                white-space: nowrap;
                overflow: visible;
                opacity: .76;
                pointer-events: none;
                user-select: none;
            }

            .${BADGE_CLASS}[data-placement="user-novel-flow"] {
                margin-top: 2px;
            }

            .${BADGE_CLASS}[data-reroll-resolved="true"] {
                color: hsl(var(--line-gray-2)) !important;
                background-color: var(--transparent) !important;
            }

            body[data-theme="dark"] .${BADGE_CLASS},
            [data-theme="dark"] .${BADGE_CLASS} {
                color: hsl(var(--line-gray-2)) !important;
            }

            @media (prefers-color-scheme: dark) {
                body:not([data-theme="light"]) .${BADGE_CLASS} {
                    color: hsl(var(--line-gray-2)) !important;
                }
            }

            @media (max-width: 720px) {
                .${BADGE_CLASS} {
                    font-size: 12px;
                    opacity: 1;
                }

                .${BADGE_CLASS}[data-placement="fallback"] {
                    margin: 4px 8px 0 auto;
                }

                .${BADGE_CLASS}[data-placement="user-bubble-flow"],
                .${BADGE_CLASS}[data-placement="user-novel-flow"] {
                    font-size: 12px;
                    opacity: 1;
                }
            }
        `);
    }

    function init() {
        injectStyles();
        // 메뉴 대신 설정 창 스위치로 켜고 끕니다.
        clockApi.get = getSetting;
        clockApi.set = (name, on) => { if (getSetting(name) !== !!on) toggleSetting(name, name); };

        const ready = () => {
            if (!document.body) return;

            scanAllVisibleGroups();

            const observer = new MutationObserver(mutations => {
                const nodes = [];
                for (const mutation of mutations) {
                    const target = mutation.target?.nodeType === Node.ELEMENT_NODE
                        ? mutation.target : mutation.target?.parentElement;
                    if (target?.closest?.(`.${BADGE_CLASS}`)) continue;
                    const onlyOwnAddition = mutation.type === 'childList' && !mutation.removedNodes.length &&
                        mutation.addedNodes.length && Array.from(mutation.addedNodes).every(node =>
                            node.nodeType === Node.ELEMENT_NODE && node.matches?.(`.${BADGE_CLASS}, .${USER_FLOW_ROW_CLASS}`));
                    if (onlyOwnAddition) continue;
                    const owner = target?.closest?.(MESSAGE_SELECTOR);
                    if (owner) nodes.push(owner);
                    mutation.addedNodes?.forEach(node => nodes.push(node));
                }
                scheduleScan(nodes);
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true,
                characterData: true
            });

            // Placement may change through root theme classes or responsive layout,
            // without replacing messages. Recover on these actual changes, not every 3.5s.
            const rootThemeSignature = () => [document.documentElement, document.body]
                .map(el => `${el?.className || ''}|${el?.getAttribute('data-theme') || ''}`).join('\n');
            let lastRootTheme = rootThemeSignature();
            const rootThemeObserver = new MutationObserver(() => {
                const next = rootThemeSignature();
                if (next === lastRootTheme) return;
                lastRootTheme = next;
                scheduleScan();
            });
            for (const root of [document.documentElement, document.body]) {
                rootThemeObserver.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] });
            }
            window.addEventListener('resize', () => scheduleScan(), { passive: true });
            document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleScan(); });

            // DOM remounts are handled above. Keep API-miss recovery without scanning history.
            setInterval(() => {
                if (document.hidden) return;
                if (getUrlKey() !== lastUrlKey) { scheduleScan(); return; }
                if (!anyInfoEnabled()) { retryGroups.clear(); return; }
                for (const group of retryGroups) {
                    if (!group.isConnected || resultCache.has(makeCacheKey(group))) retryGroups.delete(group);
                    else processGroup(group);
                }
            }, 3500);
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', ready, { once: true });
        } else {
            ready();
        }
    }

    init();
})();
  }

  // =====================================================================
  // 6) 수정창 붙여넣기 줄바꿈 보존 (Edit Paste Linebreak Fix 0.2.0)
  // 메시지 수정창에 여러 줄을 붙여 넣으면 크랙이 줄마다 빈 줄을 끼워 넣는 문제를 막습니다.
  // =====================================================================
  function startLinefix() {
(() => {
  'use strict';

  const PREFIX = '[Crack Edit Paste Fix]';

  function normalizeText(value) {
    return String(value ?? '')
      .replace(/\r\n?/g, '\n')
      .replace(/\u0000/g, '');
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function isVisible(el) {
    if (!(el instanceof HTMLElement) || !el.isConnected) return false;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function buttonText(el) {
    return String(el?.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function hasEditDoneButton(root) {
    if (!(root instanceof Element)) return false;
    return Array.from(root.querySelectorAll('button, [role="button"]'))
      .some(el => isVisible(el) && buttonText(el) === '수정 완료');
  }

  function findEditorFromEventTarget(target) {
    if (!(target instanceof Element)) return null;

    const direct = target.closest?.(
      '.tiptap.ProseMirror[contenteditable="true"], .ProseMirror[contenteditable="true"]'
    );
    if (direct) return direct;

    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      active.matches?.('.tiptap.ProseMirror[contenteditable="true"], .ProseMirror[contenteditable="true"]')
    ) {
      return active;
    }

    return null;
  }

  function isCrackEditEditor(editor) {
    if (!(editor instanceof HTMLElement)) return false;

    if (!editor.matches(
      '.tiptap.ProseMirror[contenteditable="true"], .ProseMirror[contenteditable="true"]'
    )) {
      return false;
    }

    const dialog = editor.closest('[role="dialog"]');
    if (dialog && hasEditDoneButton(dialog)) return true;

    let node = editor.parentElement;
    for (let depth = 0; node && depth < 10; depth++, node = node.parentElement) {
      if (hasEditDoneButton(node)) return true;
    }

    const visibleEditors = Array.from(
      document.querySelectorAll(
        '.tiptap.ProseMirror[contenteditable="true"], .ProseMirror[contenteditable="true"]'
      )
    ).filter(isVisible);

    const visibleDone = Array.from(
      document.querySelectorAll('button, [role="button"]')
    ).some(el => isVisible(el) && buttonText(el) === '수정 완료');

    return visibleDone && visibleEditors.length === 1 && visibleEditors[0] === editor;
  }

  /*
   * 핵심:
   * 절대로 줄마다 <p>를 만들지 않는다.
   *
   * Crack 저장기가 ProseMirror의 paragraph 경계를 빈 줄로 직렬화하는 것으로 보여,
   * 전문 전체를 하나의 <p> 안에 두고 원문의 모든 개행을 <br>로 표현한다.
   *
   * 원문:
   * A
   * B
   *
   * C
   *
   * DOM:
   * <p>A<br>B<br><br>C</p>
   */
  function plainTextToSingleParagraphHtml(text) {
    const value = normalizeText(text);

    if (value === '') {
      return '<p><br></p>';
    }

    return `<p>${value.split('\n').map(escapeHtml).join('<br>')}</p>`;
  }

  function insertHtmlAtSelection(editor, html, plainText) {
    editor.focus();

    try {
      if (document.queryCommandSupported?.('insertHTML')) {
        const ok = document.execCommand('insertHTML', false, html);
        if (ok) return true;
      }
    } catch (error) {
      console.warn(PREFIX, 'insertHTML 실패, fallback 사용', error);
    }

    try {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return false;

      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return false;

      range.deleteContents();

      const template = document.createElement('template');
      template.innerHTML = html;

      const fragment = template.content;
      const lastNode = fragment.lastChild;
      range.insertNode(fragment);

      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      try {
        editor.dispatchEvent(new InputEvent('input', {
          bubbles: true,
          composed: true,
          inputType: 'insertFromPaste',
          data: plainText,
        }));
      } catch (_) {
        editor.dispatchEvent(new Event('input', {
          bubbles: true,
          composed: true,
        }));
      }

      return true;
    } catch (error) {
      console.error(PREFIX, 'fallback 삽입 실패', error);
      return false;
    }
  }

  function handlePaste(event) {
    if (!settings.linefixOn) return;
    const editor = findEditorFromEventTarget(event.target);
    if (!editor || !isCrackEditEditor(editor)) return;

    const clipboard = event.clipboardData;
    if (!clipboard) return;

    const plain = normalizeText(clipboard.getData('text/plain'));

    // 이미지/파일 붙여넣기, 단일 한 줄 텍스트는 Crack 기본 동작 유지.
    if (!plain || !plain.includes('\n')) return;

    const html = plainTextToSingleParagraphHtml(plain);

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const ok = insertHtmlAtSelection(editor, html, plain);

    if (ok) {
      console.debug(PREFIX, 'v0.2.0 단일 문단 줄바꿈 보존 적용');
    } else {
      console.warn(PREFIX, '보정 붙여넣기 실패');
    }
  }

  // ProseMirror의 기본 paste 처리보다 먼저 가로챈다.
  document.addEventListener('paste', handlePaste, true);

  console.debug(PREFIX, 'loaded v0.2.0');
})();
  }

  // =====================================================================
  // 7) 대화 캡처 — 지금 크랙 화면에 보이는 그대로, 고른 메시지만 이미지로
  // 꾸미기·다시 조판하지 않습니다. 메시지 아래 버튼줄과 이 스크립트가 붙인 표시는 빼고 찍어요.
  // =====================================================================
  const captureApi = { start: null };
  function startCapture() {
    const GROUP = "div[data-message-group-id]";
    // 찍을 때 빼는 것: 답변 아래 버튼줄, 버튼, 크래커/글자수 표시, 상태바 같은 덧붙인 UI
    const SKIP = [
      "button", "[role=button]", ".dropdown-button",
      ".ccu-answer-cost", ".cac-answer-cost",
      ".crack-char-clock-badge-badge", ".crack-char-clock-badge-flow-row",
      "#igx-live-popup", "#igx-live-settings", "#ccu-capbar",
    ].join(",");
    const isFooterRow = (el) => el.matches("div.flex.items-center.justify-between.mt-2") && !!el.querySelector("button");

    const style = document.createElement("style");
    style.dataset.ccu = "1";
    style.textContent = `
      html.ccu-picking ${GROUP} { cursor: pointer; -webkit-user-select: none; user-select: none; }
      html.ccu-picking ${GROUP}:hover { outline: 2px dashed rgba(10,132,255,.55); outline-offset: 6px; border-radius: 8px; }
      html.ccu-picking ${GROUP}.ccu-picked { outline: 2px solid #0A84FF; outline-offset: 6px; border-radius: 8px;
        background: rgba(10,132,255,.07); }
      #ccu-capbar { position: fixed; left: 50%; top: 68px; transform: translateX(-50%); z-index: 2147483000;
        display: flex; align-items: center; gap: 8px; max-width: calc(100vw - 24px); padding: 8px 8px 8px 14px; border-radius: 10px;
        background: var(--pop); color: var(--fg); font: 13px/1.4 var(--f); letter-spacing: -.005em; -webkit-font-smoothing: antialiased;
        -webkit-backdrop-filter: blur(24px) saturate(1.6); backdrop-filter: blur(24px) saturate(1.6);
        box-shadow: 0 0 0 .5px var(--edge), 0 14px 34px -8px rgba(0,0,0,.35); }
      #ccu-capbar * { box-sizing: border-box; font-family: var(--f) !important; }
      #ccu-capbar .msg { min-width: 0; margin-right: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      #ccu-capbar .msg b { font-weight: 700; }
      #ccu-capbar .msg small { display: block; font-size: 11.5px; color: var(--muted); }
      #ccu-capbar .push { flex: none; height: 24px; padding: 3px 12px; border: 0; border-radius: 6px; background: var(--push); color: var(--fg);
        font-size: 13px; cursor: pointer; box-shadow: 0 0 0 .5px var(--pushedge), 0 .5px 1.5px rgba(0,0,0,.14); }
      #ccu-capbar .push.key { background: var(--accent); color: #fff; box-shadow: 0 0 0 .5px rgba(0,0,0,.12), 0 .5px 1.5px rgba(0,0,0,.2); }
      #ccu-capbar .push:disabled { opacity: .45; cursor: default; }
      #ccu-capbar .sep { width: .5px; align-self: stretch; margin: 2px 2px; background: var(--line); }
    `;
    (document.head || document.documentElement).appendChild(style);

    let bar = null, last = null, busy = false;
    const picked = new Set();

    const groups = () => Array.from(document.querySelectorAll(GROUP));
    const inOrder = (list) => list.filter((g) => g.isConnected).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

    function setMsg(main, sub) {
      if (!bar) return;
      bar.querySelector(".msg").innerHTML = `${main}${sub ? `<small>${sub}</small>` : ""}`;
    }
    function render() {
      if (!bar) return;
      const n = Array.from(picked).filter((g) => g.isConnected).length;
      if (!busy) setMsg(n ? `<b>${n}개</b> 골랐어요` : "찍을 메시지를 누르세요", "Shift를 누른 채 누르면 사이를 한 번에 골라요");
      bar.querySelectorAll("[data-need]").forEach((b) => { b.disabled = busy || !n; });
      bar.querySelectorAll("[data-a=visible]").forEach((b) => { b.disabled = busy; });
    }

    function toggle(g, range) {
      if (range && last && last !== g && last.isConnected) {
        const all = inOrder(groups());
        const i = all.indexOf(last), j = all.indexOf(g);
        if (i >= 0 && j >= 0) {
          for (let k = Math.min(i, j); k <= Math.max(i, j); k++) { picked.add(all[k]); all[k].classList.add("ccu-picked"); }
          last = g;
          render();
          return;
        }
      }
      if (picked.has(g)) { picked.delete(g); g.classList.remove("ccu-picked"); }
      else { picked.add(g); g.classList.add("ccu-picked"); }
      last = g;
      render();
    }

    function onClick(e) {
      if (busy || !bar) return;
      if (e.target.closest("#ccu-capbar")) return;
      const g = e.target.closest(GROUP);
      if (!g) return;
      // 고르는 동안에는 메시지 안의 버튼·링크가 눌리지 않게 합니다.
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      toggle(g, e.shiftKey);
    }
    // Shift+클릭이 글자를 긁어 선택하지 않게 합니다.
    function onDown(e) { if (bar && !busy && e.shiftKey && e.target.closest(GROUP)) e.preventDefault(); }
    function onKey(e) { if (e.key === "Escape" && bar && !busy) stop(); }

    function start() {
      if (bar) return;
      if (!/\/episodes\//.test(location.pathname) || !document.querySelector(GROUP)) {
        alert(`${APP_NAME}: 채팅방 안에서 눌러 주세요.`);
        return;
      }
      bar = document.createElement("div");
      bar.id = "ccu-capbar";
      bar.className = "ccu-mac";
      bar.innerHTML = `<div class="msg"></div>
        <button type="button" class="push" data-a="visible">보이는 것 모두</button>
        <span class="sep"></span>
        <button type="button" class="push" data-a="cancel">닫기</button>
        <button type="button" class="push" data-a="copy" data-need>복사</button>
        <button type="button" class="push key" data-a="save" data-need>이미지 저장</button>`;
      bar.addEventListener("click", (e) => {
        const a = e.target.closest("[data-a]")?.dataset.a;
        if (a === "cancel") stop();
        else if (a === "visible") pickVisible();
        else if (a === "save") shoot("save");
        else if (a === "copy") shoot("copy");
      });
      document.body.appendChild(bar);
      document.documentElement.classList.add("ccu-picking");
      document.addEventListener("click", onClick, true);
      document.addEventListener("mousedown", onDown, true);
      document.addEventListener("keydown", onKey);
      render();
    }
    function stop() {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("mousedown", onDown, true);
      document.removeEventListener("keydown", onKey);
      getSelection()?.removeAllRanges();
      document.documentElement.classList.remove("ccu-picking");
      picked.forEach((g) => g.classList.remove("ccu-picked"));
      picked.clear();
      last = null;
      bar?.remove();
      bar = null;
    }
    function pickVisible() {
      const h = window.innerHeight;
      for (const g of groups()) {
        const r = g.getBoundingClientRect();
        if (r.bottom > 0 && r.top < h && r.height > 0) { picked.add(g); g.classList.add("ccu-picked"); }
      }
      render();
    }

    // 다른 사이트 이미지(CORS 없음)는 캔버스를 더럽혀 저장이 막히므로, 미리 받아서 data: 주소로 바꿔 둡니다.
    function toDataUrl(url) {
      return new Promise((resolve) => {
        if (!url || url.startsWith("data:")) return resolve(url);
        try {
          GM_xmlhttpRequest({
            method: "GET", url, responseType: "blob", timeout: 15000,
            onload: (r) => {
              if (r.status < 200 || r.status >= 300 || !r.response) return resolve(null);
              const fr = new FileReader();
              fr.onload = () => resolve(fr.result);
              fr.onerror = () => resolve(null);
              fr.readAsDataURL(r.response);
            },
            onerror: () => resolve(null), ontimeout: () => resolve(null),
          });
        } catch (_) { resolve(null); }
      });
    }
    async function inlineImages(list) {
      const map = new Map();
      const urls = new Set();
      list.forEach((g) => g.querySelectorAll("img").forEach((img) => { if (img.currentSrc || img.src) urls.add(img.currentSrc || img.src); }));
      await Promise.all(Array.from(urls).map(async (u) => map.set(u, await toDataUrl(u))));
      return map;
    }

    function pageBackground() {
      for (let el = picked.values().next().value; el; el = el.parentElement) {
        const c = getComputedStyle(el).backgroundColor;
        if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c;
      }
      return document.body.getAttribute("data-theme") === "dark" ? "#141413" : "#ffffff";
    }

    // "대사" 강조는 브라우저 하이라이트 기능이라 캡처 도구가 못 그립니다. 복제본에서만 같은 색 배경으로 감싸 줍니다.
    function paintQuotes(root) {
      if (!settings.readerOn || !settings.highlight) return;
      const tint = quoteTint();
      root.querySelectorAll(".wrtn-markdown p, .wrtn-markdown li").forEach((block) => {
        const doc = block.ownerDocument;
        const walker = doc.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let text = "", n;
        while ((n = walker.nextNode())) { nodes.push([n, text.length]); text += n.nodeValue; }
        if (!/["“]/.test(text)) return;
        const spans = [];
        QUOTE_RE.lastIndex = 0;
        let m;
        while ((m = QUOTE_RE.exec(text))) spans.push([m.index, m.index + m[0].length]);
        // 뒤에서부터 감싸야 앞쪽 위치가 흐트러지지 않습니다.
        for (let s = spans.length - 1; s >= 0; s--) {
          const [a, b] = spans[s];
          for (let k = nodes.length - 1; k >= 0; k--) {
            const [node, off] = nodes[k];
            const from = Math.max(a, off), to = Math.min(b, off + node.nodeValue.length);
            if (from >= to) continue;
            const r = doc.createRange();
            r.setStart(node, from - off);
            r.setEnd(node, to - off);
            const span = doc.createElement("span");
            span.style.backgroundColor = tint;
            try { r.surroundContents(span); } catch (_) {}
          }
        }
      });
    }

    const h2c = () => (typeof html2canvas === "function" ? html2canvas
      : typeof html2canvas === "object" && html2canvas ? (html2canvas.default || html2canvas.html2canvas) : null);

    async function drawOne(g, scale, bg, images) {
      const id = "ccu-cap-" + Math.random().toString(36).slice(2);
      g.setAttribute("data-ccu-cap", id);
      try {
        return await h2c()(g, {
          backgroundColor: bg, scale, useCORS: true, logging: false,
          ignoreElements: (el) => el.nodeType === 1 && (el.matches(SKIP) || isFooterRow(el)),
          onclone: (doc) => {
            doc.documentElement.classList.remove("ccu-picking");
            doc.querySelectorAll(".ccu-picked").forEach((x) => x.classList.remove("ccu-picked"));
            const root = doc.querySelector(`[data-ccu-cap="${id}"]`);
            if (root) { try { paintQuotes(root); } catch (_) {} }
            root?.querySelectorAll("img").forEach((img) => {
              const d = images.get(img.currentSrc || img.src);
              if (d) { img.removeAttribute("srcset"); img.src = d; }
            });
          },
        });
      } finally {
        g.removeAttribute("data-ccu-cap");
      }
    }

    // 한 장에 너무 길면(브라우저 캔버스 한계) 여러 장으로 나눕니다.
    const MAX_CSS_HEIGHT = 15000;
    function chunk(list) {
      const out = [];
      let cur = [], h = 0;
      for (const g of list) {
        const gh = g.getBoundingClientRect().height;
        if (cur.length && h + gh > MAX_CSS_HEIGHT) { out.push(cur); cur = []; h = 0; }
        cur.push(g); h += gh;
      }
      if (cur.length) out.push(cur);
      return out;
    }

    async function shoot(mode) {
      if (busy) return;
      if (!h2c()) { setMsg("이미지 도구를 불러오지 못했어요", "Tampermonkey에서 스크립트를 다시 설치해 보세요"); return; }
      const list = inOrder(Array.from(picked));
      if (!list.length) return;
      busy = true;
      render();
      // 고른 표시(파란 테두리)가 사진에 찍히지 않게 그리는 동안만 뗍니다.
      document.documentElement.classList.remove("ccu-picking");
      try {
        const bg = pageBackground();
        const scale = Math.min(2, Math.max(1, window.devicePixelRatio || 1) * 1.5);
        const PAD = 28, GAP = 28;
        setMsg("이미지 준비 중…");
        const images = await inlineImages(list);
        const parts = chunk(list);
        if (mode === "copy" && parts.length > 1) {
          setMsg("너무 길어서 한 장으로 복사할 수 없어요", "「이미지 저장」을 누르면 여러 장으로 나눠 저장해요");
          return;
        }
        const blobs = [];
        let done = 0;
        for (const part of parts) {
          const canvases = [];
          for (const g of part) {
            setMsg(`그리는 중 ${++done}/${list.length}`);
            canvases.push(await drawOne(g, scale, bg, images));
          }
          const w = Math.max(...canvases.map((c) => c.width)) + PAD * 2 * scale;
          const h = canvases.reduce((s, c) => s + c.height, 0) + (PAD * 2 + GAP * (canvases.length - 1)) * scale;
          const out = document.createElement("canvas");
          out.width = Math.round(w);
          out.height = Math.round(h);
          const ctx = out.getContext("2d");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, out.width, out.height);
          let y = PAD * scale;
          for (const c of canvases) { ctx.drawImage(c, PAD * scale, y); y += c.height + GAP * scale; }
          blobs.push(await new Promise((res, rej) => out.toBlob((b) => (b ? res(b) : rej(new Error("이미지를 만들지 못했어요"))), "image/png")));
        }
        if (mode === "copy") {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blobs[0] })]);
          setMsg("<b>복사했어요</b>", "붙여 넣을 곳에서 Ctrl+V");
        } else {
          const title = (document.title || "크랙").replace(/\s*\|\s*크랙\s*$/, "").replace(/[\\/:*?"<>|]/g, " ").trim() || "크랙";
          const d = new Date(), p = (n) => String(n).padStart(2, "0");
          const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
          for (const [i, b] of blobs.entries()) {
            if (i) await new Promise((r) => setTimeout(r, 400)); // 너무 붙여서 내려받으면 브라우저가 막아요
            const a = document.createElement("a");
            a.href = URL.createObjectURL(b);
            a.download = `${title} ${stamp}${blobs.length > 1 ? ` (${i + 1})` : ""}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 120000);
          }
          setMsg(`<b>저장했어요</b>${blobs.length > 1 ? ` · ${blobs.length}장` : ""}`, "다운로드 폴더를 확인하세요");
        }
      } catch (err) {
        console.error("[" + APP_NAME + "] 대화 캡처 실패:", err);
        setMsg("캡처하지 못했어요", String((err && err.message) || err).slice(0, 80));
      } finally {
        busy = false;
        if (bar) document.documentElement.classList.add("ccu-picking");
        if (bar) bar.querySelectorAll("[data-need],[data-a=visible]").forEach((b) => { b.disabled = false; });
      }
    }

    captureApi.start = start;
    // 채팅방을 옮기면 고르던 것을 정리합니다.
    let path = location.pathname;
    setInterval(() => { if (location.pathname !== path) { path = location.pathname; if (bar && !busy) stop(); } }, 700);
  }

  // =====================================================================
  // 3) 모델 상태바 — 예전 "라디오존데"(IGX rs.igx.kr) 4.4.0을 그대로 옮겼습니다.
  //    입력창 글자와 겹치던 문제는 아래 "시작" 부분의 CSS(입력창 윗쪽 여백)로 고쳤습니다.
  //    표시 설정 팝업은 아래 MAC_CSS에서 맥 팝오버 모양으로 덮어씁니다.
  // =====================================================================
  function startRadiosonde() {
  "use strict";

  /**
   * 4.4.0 - 모바일 합본(Radiosonde 4.5.3) 데이터 취득부 이식
   * - rs.igx.kr/api/v2/*가 CORS 없는 CDN으로 307 리다이렉트되어 수치가 비던 문제 수정
   * - CDN(igx-radiosonde-api-striker.b-cdn.net/v2/)을 직접 호출하고 rs.igx.kr은 확장 전송 폴백으로만 사용
   * - 모델 목록: 대시보드 + /v2/models 병합, 6시간 localStorage 캐시, 실패 시 다음 갱신에서 재시도
   * - deepseek-v4.1-flash 같은 v접두 버전 파싱, Fable 약자, 상태 별칭 보강, 기본 모델 목록 갱신
   *
   * 4.3.4 - 공식 v2 simple API 우선 사용, 통계 모델 ID 전달 및 최신 기록 선택 수정
   * - 대시보드 한국어 초 파싱 수정, 내부 지연시간 단위 ms로 통일
   *
   * 4.3.3 - 신규 API 응답시간 보충 병합
   * - 새 current/status API가 점수만 반환해도 응답시간이 사라지지 않도록 통계 계열 데이터를 보충 병합
   * - 응답시간/TPS가 비어 있을 때만 보충 조회하며 5분 캐시로 불필요한 호출 방지
   * - OpenAPI에서 statistics/history/metrics 계열 경로를 자동 탐색해 신규 API 변경에도 대응
   * - latency/ttft/response_time의 sec/ms/value/avg 변형 필드 추가 지원
   * - 기본 점수/상태는 새 API 값을 유지하고 보충 데이터는 빈 metric만 채움
   *

   * 4.3.2 - 초기화 순서 치명 오류 수정
   * - looksLikeModelSlug/NON_MODEL_SLUGS를 초기 모델 로딩보다 먼저 정의하도록 이동
   * - v4.3.1에서 시작 직후 ReferenceError로 전체 스크립트가 중단되던 문제 수정
   * - 모델 오인식 방지 로직은 그대로 유지
   *
   * 4.3.1 - 모델 자동탐색 오인식 수정
   * - API 응답의 statistics/status/data/summary 같은 메타 키를 모델 slug로 오인하던 문제 수정
   * - 실제 모델처럼 보이는 slug만 자동탐색 대상으로 허용
   * - bulk API에서 정상 모델이 2개 이상 확인되지 않으면 탐색 성공으로 처리하지 않음
   * - 비정상 탐색 결과로 기존 모델 목록 전체가 사라지지 않도록 fallback 보호
   * - v4.3.0에서 오염된 모델 캐시를 자동 무효화
   *
   * 4.3.0 - IGX 신규 API 대응 + 자동 복구
   * - /docs(OpenAPI) 기준으로 현재 GET 엔드포인트를 런타임 탐색하여 API 경로 변경에 대응
   * - 신규 bulk/current/status 계열 응답을 우선 사용하고 응답 필드명 차이를 자동 정규화
   * - OpenAPI/API가 다시 변경되거나 일시 실패하면 공식 대시보드 HTML에서 현재 수치를 복구
   * - 기존 /api/simple/{model}, /api/statistics는 최후 폴백으로만 유지
   * - 공식 라디오존데 현재 모델 목록에 맞춰 fallback 갱신
   * - GPT 5.6 Sol/Terra/Luna가 설정창에서 모두 "GPT 5.6"으로 겹치던 표시 수정
   *
   * 4.2.1 - 모델 그룹 전체 ON/OFF 추가
   * - Fable/Opus/GPT/Gemini/Sonnet/Haiku/기타 그룹 제목의 체크박스로 그룹 전체 표시 전환
   * - 일부 모델만 선택된 그룹은 그룹 체크박스를 중간 상태(indeterminate)로 표시
   * - 개별 모델 체크 변경 시 그룹 체크 상태를 즉시 동기화
   *
   * 4.2.0 - YAME 정리 + 모델 설정 그룹화
   * - YAME 라디오존데는 현재 제공되는 Fable 5만 유지
   * - 설정 메뉴를 Fable/Opus/GPT/Gemini/Sonnet/Haiku/기타 자동 분류 2열 구조로 변경
   * - IGX statistics 기반 자동 모델 탐색/추가는 그대로 유지
   *
   * 4.1.1 - YAME 상태불을 점수 구간색과 동기화
   * - YAME 모델의 상태 점과 점수 숫자가 같은 색을 사용
   *
   * 4.1.0 - 입력창 인라인 전용 구조로 정리
   * - 세로 카드/가로 팝업/드래그/고정 전환 제거
   * - 입력창 라디오존데의 ↗ 버튼을 설정 톱니바퀴로 교체
   * - 설정 팝업에서 모델 표시 여부와 응답시간 표시를 제어
   * - 화면에 보이는 YAME 접미사 제거
   *
   * 4.0.2 - init-order fix for YAME score bands
   * - initialize YAME_SCORE_BANDS before the first renderBarline call
   *
   * 4.0.1 - YAME 점수 구간 색상 수정
   * - YAME 상태색(normal/slow/error)과 점수색(excellent/good/fair/poor)을 분리
   * - 세로 카드와 가로/인라인 바의 점수 숫자에 YAME 원본 구간색 적용
   *
   * 4.0.0 - YAME 라디오존데 추가
   * - Fable 5 → Claude Opus 5 → Claude Opus 4.8 순서로 상단 표시
   * - YAME 공개 status API는 갱신당 1회만 호출하고 세 모델 데이터를 함께 반영
   * - 기존 IGX 자동 모델 탐색/표시와 병행
   * - 푸터에 YAME/IGX 원문 링크 분리
   *
   * 3.9.7 - 큰 입력창에서 라디오존데 인라인 위치 안정화
   * - 55vh를 넘었다는 이유로 정상 인라인 부모를 버리던 조건 제거
   * - 현재 부모가 입력창을 포함하면 높이와 관계없이 그대로 유지
   * - 채팅창 높이 조절 확프의 즉시 동기화 이벤트 지원
   *
   * 3.9.6 - PC에서 채팅창 고정 해제 후 팝업이 마우스를 따라다니는 문제 수정
   * - 드래그 종료 시 dragging 상태가 false로 돌아가지 않던 누락 보완
   *
   * 3.9.5 - 채팅방 외 화면에서 팝업/인라인/갱신 비활성화
   *
   * 3.9.4 - 전체 코드 정리 및 경량화
   * - 중복 드래그 이벤트 제거(Pointer 우선, 미지원 환경만 Touch/Mouse 폴백)
   * - 드래그 중 localStorage 연속 쓰기 제거, 드래그 종료 시 한 번만 위치 저장
   * - 인라인 재탐색 시 불필요한 전역 DOM 정리/클래스 재적용 최소화
   * - resize 이벤트 requestAnimationFrame 단위 제한
   * - 숨겨진 탭에서는 1분 상태 조회를 건너뛰고 복귀 시 즉시 갱신
   * - 모델 UI 생성 시 DocumentFragment 사용, 반복 querySelector 축소
   * - 모델 캐시 savedAt 및 단발 호출용 discoverBusy 등 죽은 코드 제거
   * - statistics 기록 시간이 없거나 72시간을 넘긴 모델 제외를 명확화
   *
   * 3.9.3 - 새로고침 버튼의 모델 목록 재확인 및 10분 쿨타임 제거
   * - ↻ 버튼은 현재 모델의 실시간 신호만 즉시 갱신
   * - 모델 목록은 페이지 시작 시 1회만 확인
   *
   * 3.9.2 - 모델 목록 확인을 페이지 시작 시 1회로 변경
   * - 장시간 열린 탭의 6시간 주기 statistics 재확인 제거
   * - 마지막 측정 기록이 72시간 이내인 모델만 현재 목록으로 채택
   * - 과거 측정 데이터는 저장하지 않고 모델 메타 목록만 실패 대비용으로 캐시
   *
   * 3.9.1 - 인라인 재탐색/화면 갱신 시 설정창이 자동으로 닫히는 문제 수정
   *
   * 3.9.0 - IGX statistics 기반 모델 자동 추가/제거
   * - 새 모델 slug를 자동으로 이름/약자로 변환
   * - Gemini 3 Pro / 2.5 Flash / 2.5 Flash Lite 제외
   * - 모델 목록은 6시간 캐시, 수동 갱신 시 최대 10분에 한 번 재확인
   * - 목록 조회 실패 시 마지막 정상 목록 또는 기존 5개 모델 사용
   *
   * 3.8.2 - 모바일 네트워크 대응: 타임아웃 완화/실패 재시도/직전 값 유지/복귀 시 즉시 갱신
   *
   * 3.8.1
   * - 3.8.0의 과한 MutationObserver 제거
   * - 모바일 부담 줄이기 위해 전체 DOM 상시 감시 금지
   * - 채팅창 고정 시 textarea뿐 아니라 ProseMirror/contenteditable 입력창도 탐색
   * - 고정 위치를 못 찾으면 화면 맨 위로 튀지 않고 팝업 모드 유지
   * - inline 재탐색은 고정 모드 요청 상태에서만 낮은 빈도로 수행
   */

  const YAME_MODELS = [
    { slug: "yame-fable5", apiId: "fable5", source: "yame", label: "Fable 5.0", short: "F5" },
  ];

  // rs.igx.kr 대시보드 기준(2026-10-01) 내장 목록. 실시간 탐색이 새 모델을 추가한다.
  const FALLBACK_MODELS = [
    ["claude-fable-5.1", "Claude Fable 5.1", "F5.1"], ["claude-opus-5.5", "Claude Opus 5.5", "O5.5"],
    ["claude-opus-5", "Claude Opus 5", "O5"], ["claude-opus-4.8", "Claude Opus 4.8", "O4.8"],
    ["claude-opus-4.7", "Claude Opus 4.7", "O4.7"], ["claude-opus-4.6", "Claude Opus 4.6", "O4.6"],
    ["claude-sonnet-5.5", "Claude Sonnet 5.5", "S5.5"], ["claude-sonnet-5", "Claude Sonnet 5", "S5"],
    ["gemini-3.1-pro-preview", "Gemini 3.1 Pro (Preview)", "G3.1P"], ["gemini-2.5-pro", "Gemini 2.5 Pro", "G2.5P"],
    ["gemini-3.8-flash", "Gemini 3.8 Flash", "G3.8F"], ["gemini-3.7-flash", "Gemini 3.7 Flash", "G3.7F"],
    ["gemini-3.6-flash", "Gemini 3.6 Flash", "G3.6F"], ["gemini-3.5-flash", "Gemini 3.5 Flash", "G3.5F"],
    ["gemini-3.5-flash-lite", "Gemini 3.5 Flash Lite", "G3.5FL"], ["gpt-6-sol", "ChatGPT 6 Sol", "G6S"],
    ["gpt-6-luna", "ChatGPT 6 Luna", "G6L"], ["gpt-5.6-sol", "ChatGPT 5.6 Sol", "G5.6S"],
    ["gpt-5.6-terra", "ChatGPT 5.6 Terra", "G5.6T"], ["gpt-5.6-luna", "ChatGPT 5.6 Luna", "G5.6L"],
    ["deepseek-v4.1-flash", "DeepSeek V4.1 Flash", "D4.1F"], ["deepseek-v4-pro", "DeepSeek V4 Pro", "D4P"],
  ].map(([slug, label, short]) => ({ slug, source: "igx", label, short }));

  const EXCLUDED_MODELS = new Set([
    "gemini-3-pro",
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
  ]);

  const NON_MODEL_SLUGS = new Set([
    "statistics", "statistic", "stats",
    "status", "state", "health",
    "summary", "overview",
    "data", "result", "results",
    "models", "model",
    "metrics", "metric",
    "history", "latest", "current",
    "latency", "score", "tps",
    "api", "meta", "metadata",
  ]);

  function slugLooksValid(value) {
    return /^[a-z0-9][a-z0-9._-]*$/i.test(String(value || "").trim());
  }

  function looksLikeModelSlug(value) {
    if (Array.isArray(igxV2Models) && igxV2Models.includes(value)) return true;
    const slug = String(value || "").trim().toLowerCase();
    if (!slugLooksValid(slug)) return false;
    if (EXCLUDED_MODELS.has(slug) || NON_MODEL_SLUGS.has(slug)) return false;
    if (!slug.includes("-") || !/\d/.test(slug)) return false;
    if (/^(?:api|stats?|statistics|status|summary|metrics?|history|latest|current|health|data|results?)-/i.test(slug)) return false;
    return true;
  }

  const MODEL_OVERRIDES = new Map(
    FALLBACK_MODELS.map(model => [model.slug, model])
  );

  let MODELS = [];

  const IGX_BASE_URL = "https://rs.igx.kr";
  const IGX_DOCS_URL = `${IGX_BASE_URL}/docs`;
  const IGX_OPENAPI_URL = `${IGX_BASE_URL}/openapi.json`;
  const IGX_DASHBOARD_URL = `${IGX_BASE_URL}/`;
  const LEGACY_API_BASE = `${IGX_BASE_URL}/api/simple/`;
  const LEGACY_STATISTICS_URL = `${IGX_BASE_URL}/api/statistics`;
  const YAME_STATUS_URL = "https://claude-radiosonde.chyoyam.chatgpt.site/api/v1/status";
  const POLL_MS = 60 * 1000;
  const ACTIVE_MODEL_WINDOW_MS = 72 * 60 * 60 * 1000;
  const VALID_STATUSES = new Set(["active", "degraded", "impacted"]);

  const STORE_KEY_VISIBILITY = "igx_rs_popup_vis_v3";
  const STORE_KEY_MODELS = "igx_rs_models_v3";
  const STORE_KEY_LATENCY = "igx_rs_show_latency_v1";
  const INLINE_RETRY_MS = 1800;

  const COMPOSER_SELECTORS = [
    ".tiptap.ProseMirror",
    "[contenteditable='true'].ProseMirror",
    "[contenteditable='true'][data-placeholder]",
    "textarea[placeholder='메시지 보내기']",
    "textarea[placeholder*='메시지']"
  ];

  function isIgxChatRoomPage() {
    const path = location.pathname || "";
    return /\/stories\/[^/?#]+\/episodes\/[^/?#]+/.test(path) ||
      /\/episodes\/[^/?#]+/.test(path) ||
      /\/chats?\/[^/?#]+/.test(path);
  }

  GM_addStyle(`
    #igx-live-popup,
    #igx-live-settings {
      --text-title: rgba(255, 255, 255, .85);
      --text-name: rgba(255, 255, 255, .88);
      --text-unknown: rgba(255, 255, 255, .72);
      --btn-border: rgba(255, 255, 255, .14);
      --btn-bg: rgba(255, 255, 255, .06);
      --btn-bg-hover: rgba(255, 255, 255, .12);
      --panel-bg: rgba(20, 20, 20, .96);
      --panel-border: rgba(255, 255, 255, .14);
      --row-border: rgba(255, 255, 255, .09);
      --c-active: #3ddc84;
      --c-degraded: #ffd54a;
      --c-impacted: #ff5c5c;
      --c-unknown: #9aa0a6;
      --y-score-excellent: #74c78f;
      --y-score-good: #74c78f;
      --y-score-fair: #aaa06b;
      --y-score-poor: #ce875f;
      --y-score-error: #ef655c;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, "Noto Sans KR", Arial;
      color: var(--text-title);
      box-sizing: border-box;
    }

    #igx-live-popup.igx-light,
    #igx-live-settings.igx-light {
      --text-title: rgba(0, 0, 0, .85);
      --text-name: rgba(0, 0, 0, .82);
      --text-unknown: rgba(0, 0, 0, .62);
      --btn-border: rgba(0, 0, 0, .13);
      --btn-bg: rgba(0, 0, 0, .05);
      --btn-bg-hover: rgba(0, 0, 0, .10);
      --panel-bg: rgba(250, 250, 250, .97);
      --panel-border: rgba(0, 0, 0, .14);
      --row-border: rgba(0, 0, 0, .09);
      --c-active: #1da851;
      --c-degraded: #d49500;
      --c-impacted: #e03535;
      --c-unknown: #7b8086;
      --y-score-excellent: #2f8f50;
      --y-score-good: #2f8f50;
      --y-score-fair: #897d35;
      --y-score-poor: #b85e2d;
      --y-score-error: #d9433b;
    }

    .igx-inline-overlay-host {
      position: relative !important;
    }

    #igx-live-popup {
      position: absolute !important;
      top: 6px !important;
      left: 0 !important;
      right: 0 !important;
      width: auto !important;
      max-width: none !important;
      margin: 0 !important;
      padding: 0 !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      transform: none !important;
      z-index: 3 !important;
      overflow: visible !important;
      pointer-events: none !important;
      user-select: none;
    }

    #igx-live-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 18px;
      padding: 0 4px;
      gap: 4px;
      pointer-events: auto;
      box-sizing: border-box;
    }

    #igx-live-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      flex: 1;
      overflow: hidden;
    }

    #igx-live-actions {
      display: flex;
      align-items: center;
      gap: 2px;
      flex: 0 0 auto;
    }

    .inline-icon {
      display: block;
      width: 14px;
      height: 14px;
      opacity: .6;
      margin-right: 2px;
      color: var(--text-title);
      flex: 0 0 auto;
    }

    .igx-btn {
      width: 18px;
      height: 18px;
      min-width: 18px;
      padding: 0;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-title);
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 13px;
      line-height: 1;
      opacity: .65;
      box-sizing: border-box;
    }

    .igx-btn:hover,
    .igx-btn:focus-visible {
      background: var(--btn-bg-hover);
      border-color: var(--btn-border);
      opacity: 1;
      outline: none;
    }

    #igx-live-barline {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex: 1;
      white-space: nowrap;
      color: var(--text-unknown);
      font-size: 11px;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    #igx-live-barline::-webkit-scrollbar { display: none; }

    .bitem {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 1px 2px;
      min-height: 0;
      flex: 0 0 auto;
    }

    .bname {
      opacity: 1;
      font-weight: 700;
      color: var(--text-title);
      line-height: 1;
    }

    .bscore {
      font-weight: 900;
      line-height: 1;
    }

    .blat {
      opacity: .75;
      color: var(--text-name);
      line-height: 1;
    }

    .bdot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      display: inline-block;
      flex: 0 0 auto;
    }

    .b-active .bdot { background: var(--c-active); }
    .b-active .bscore { color: var(--c-active); }
    .b-degraded .bdot { background: var(--c-degraded); }
    .b-degraded .bscore { color: var(--c-degraded); }
    .b-impacted .bdot { background: var(--c-impacted); }
    .b-impacted .bscore { color: var(--c-impacted); }
    .b-unknown .bdot { background: var(--c-unknown); }
    .b-unknown .bscore { color: var(--text-unknown); }

    .y-score-excellent .bscore { color: var(--y-score-excellent) !important; }
    .y-score-excellent .bdot { background: var(--y-score-excellent) !important; }
    .y-score-good .bscore { color: var(--y-score-good) !important; }
    .y-score-good .bdot { background: var(--y-score-good) !important; }
    .y-score-fair .bscore { color: var(--y-score-fair) !important; }
    .y-score-fair .bdot { background: var(--y-score-fair) !important; }
    .y-score-poor .bscore { color: var(--y-score-poor) !important; }
    .y-score-poor .bdot { background: var(--y-score-poor) !important; }
    .y-score-error .bscore { color: var(--y-score-error) !important; }
    .y-score-error .bdot { background: var(--y-score-error) !important; }

    #igx-live-settings {
      display: none;
      position: fixed;
      z-index: 2147483000;
      width: min(390px, calc(100vw - 16px));
      max-height: min(480px, 72vh);
      overflow-y: auto;
      padding: 10px;
      border: 1px solid var(--panel-border);
      border-radius: 12px;
      background: var(--panel-bg);
      box-shadow: 0 12px 34px rgba(0, 0, 0, .34);
      backdrop-filter: blur(10px);
      pointer-events: auto;
      user-select: none;
      box-sizing: border-box;
    }

    #igx-live-settings.open { display: block; }

    .igx-settings-title {
      margin: 0 0 6px;
      font-size: 12px;
      font-weight: 800;
      color: var(--text-title);
    }

    .igx-settings-desc {
      margin: 0 0 8px;
      font-size: 10px;
      color: var(--text-unknown);
    }

    .igx-settings-divider {
      height: 1px;
      margin: 6px 0 8px;
      background: var(--row-border);
    }

    .igx-set-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 28px;
      padding: 3px 2px;
      border-bottom: 1px solid var(--row-border);
      font-size: 11px;
      color: var(--text-name);
      box-sizing: border-box;
    }

    .igx-set-row:last-child { border-bottom: none; }

    .igx-set-label {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      flex: 1;
      cursor: pointer;
    }

    .igx-set-text {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .igx-set-chk {
      width: 15px;
      height: 15px;
      margin: 0;
      accent-color: #3ddc84;
      cursor: pointer;
      flex: 0 0 auto;
    }

    .igx-model-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 10px;
      align-items: start;
    }

    .igx-model-group {
      min-width: 0;
      padding: 6px 7px 4px;
      border: 1px solid var(--row-border);
      border-radius: 9px;
      background: var(--btn-bg);
      box-sizing: border-box;
    }

    .igx-model-group-title {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0 0 2px;
      padding: 0 1px 4px;
      border-bottom: 1px solid var(--row-border);
      color: var(--text-title);
      font-size: 10px;
      font-weight: 900;
      letter-spacing: .1px;
      cursor: pointer;
    }

    .igx-group-chk {
      width: 13px;
      height: 13px;
      margin: 0;
      accent-color: #3ddc84;
      cursor: pointer;
      flex: 0 0 auto;
    }

    .igx-model-group .igx-set-row {
      min-height: 25px;
      padding: 3px 1px;
      border-bottom: none;
    }

    .igx-model-group .igx-set-label {
      gap: 6px;
    }

    @media (max-width: 600px) {
      #igx-live-head { padding: 0 4px 2px; }
      #igx-live-barline { gap: 4px; }
      .bitem { gap: 5px; }
      .bname, .bscore, .blat { font-size: 11px; letter-spacing: -.3px; }
      #igx-live-settings { padding: 9px; }
      .igx-model-grid { gap: 7px 8px; }
      .igx-model-group { padding: 5px 6px 3px; }
      .igx-model-group .igx-set-row { font-size: 10.5px; }
    }
  `);

  const popup = document.createElement("div");
  popup.id = "igx-live-popup";
  popup.className = "inline";
  popup.dataset.igxStableInlineHost = "1";

  const head = document.createElement("div");
  head.id = "igx-live-head";

  const left = document.createElement("div");
  left.id = "igx-live-left";

  const inlineIcon = document.createElement("div");
  inlineIcon.className = "inline-icon";
  inlineIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%;"><path d="M2 12h4l2.25-11.25a.5.5 0 0 1 .98 0l4.54 22.5a.5.5 0 0 0 .98 0L17 12h5"/></svg>`;

  const barline = document.createElement("div");
  barline.id = "igx-live-barline";
  barline.textContent = "불러오는 중…";

  left.append(inlineIcon, barline);

  const actions = document.createElement("div");
  actions.id = "igx-live-actions";

  const btnRefresh = document.createElement("button");
  btnRefresh.className = "igx-btn";
  btnRefresh.type = "button";
  btnRefresh.title = "갱신";
  btnRefresh.setAttribute("aria-label", "라디오존데 갱신");
  btnRefresh.textContent = "↻";

  const btnSettings = document.createElement("button");
  btnSettings.className = "igx-btn";
  btnSettings.type = "button";
  btnSettings.title = "표시 설정";
  btnSettings.setAttribute("aria-label", "라디오존데 표시 설정");
  btnSettings.textContent = "⚙";

  actions.append(btnRefresh, btnSettings);
  head.append(left, actions);
  popup.appendChild(head);

  const settingsArea = document.createElement("div");
  settingsArea.id = "igx-live-settings";
  settingsArea.setAttribute("role", "dialog");
  settingsArea.setAttribute("aria-label", "라디오존데 표시 설정");

  let visibility = {};
  try {
    visibility = JSON.parse(localStorage.getItem(STORE_KEY_VISIBILITY)) || {};
  } catch {}

  // 4.2.0 이전 YAME Opus 항목은 더 이상 제공되지 않으므로 저장된 표시 설정에서도 정리한다.
  delete visibility["yame-opus5"];
  delete visibility["yame-opus48"];

  let showLatency = localStorage.getItem(STORE_KEY_LATENCY) !== "0";
  const last = new Map();

  const MODEL_GROUPS = [
    { id: "fable", label: "Fable" },
    { id: "opus", label: "Opus" },
    { id: "gpt", label: "GPT" },
    { id: "gemini", label: "Gemini" },
    { id: "sonnet", label: "Sonnet" },
    { id: "haiku", label: "Haiku" },
    { id: "other", label: "기타" },
  ];

  function modelGroupId(model) {
    const text = `${model?.slug || ""} ${model?.label || ""}`.toLowerCase();
    if (text.includes("fable")) return "fable";
    if (text.includes("opus")) return "opus";
    if (text.includes("gpt") || text.includes("openai")) return "gpt";
    if (text.includes("gemini")) return "gemini";
    if (text.includes("sonnet")) return "sonnet";
    if (text.includes("haiku")) return "haiku";
    return "other";
  }

  function settingsModelLabel(model, groupId) {
    if (model?.source === "yame" && model?.apiId === "fable5") return "Fable 5.0";

    const { version, descriptors } = parseSlug(model?.slug);
    const shownVersion = /^\d+$/.test(version) ? `${version}.0` : version;

    if (groupId === "fable" && shownVersion) return `Fable ${shownVersion}`;
    if (groupId === "opus" && shownVersion) return `Opus ${shownVersion}`;
    if (groupId === "sonnet" && shownVersion) return `Sonnet ${shownVersion}`;
    if (groupId === "haiku" && shownVersion) return `Haiku ${shownVersion}`;
    if (groupId === "gpt" && shownVersion) {
      const suffix = descriptors
        .filter(value => !["gpt", "openai"].includes(value))
        .map(titleWord)
        .join(" ");
      return `GPT ${shownVersion}${suffix ? ` ${suffix}` : ""}`;
    }

    if (groupId === "gemini" && shownVersion) {
      const suffix = descriptors
        .filter(value => !["gemini"].includes(value))
        .map(titleWord)
        .join(" ");
      return `Gemini ${shownVersion}${suffix ? ` ${suffix}` : ""}`;
    }

    return model?.label || model?.slug || "Model";
  }

  function syncGroupCheckbox(check, models) {
    const enabledCount = models.reduce((count, model) =>
      count + (visibility[model.slug] !== false ? 1 : 0), 0);

    check.checked = enabledCount === models.length;
    check.indeterminate = enabledCount > 0 && enabledCount < models.length;
    check.setAttribute("aria-checked", check.indeterminate ? "mixed" : String(check.checked));
  }

  function buildModelToggleRow(model, groupId, onVisibilityChanged) {
    if (visibility[model.slug] === undefined) visibility[model.slug] = true;

    const row = document.createElement("div");
    row.className = "igx-set-row";

    const label = document.createElement("label");
    label.className = "igx-set-label";
    label.title = `${model.label} (${model.slug})`;

    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "igx-set-chk";
    check.checked = visibility[model.slug];

    const labelText = document.createElement("span");
    labelText.className = "igx-set-text";
    labelText.textContent = settingsModelLabel(model, groupId);

    check.addEventListener("change", () => {
      visibility[model.slug] = check.checked;
      localStorage.setItem(STORE_KEY_VISIBILITY, JSON.stringify(visibility));
      if (typeof onVisibilityChanged === "function") onVisibilityChanged();
      renderBarline();
      if (check.checked) void refreshAll();
    });

    label.append(check, labelText);
    row.appendChild(label);
    return row;
  }

  function buildModelUI() {
    const fragment = document.createDocumentFragment();

    const title = document.createElement("div");
    title.className = "igx-settings-title";
    title.textContent = "라디오존데 표시 설정";

    const desc = document.createElement("div");
    desc.className = "igx-settings-desc";
    desc.textContent = "입력창에 표시할 항목을 선택하세요.";

    const latencyRow = document.createElement("div");
    latencyRow.className = "igx-set-row";
    const latencyLabel = document.createElement("label");
    latencyLabel.className = "igx-set-label";
    const latencyCheck = document.createElement("input");
    latencyCheck.type = "checkbox";
    latencyCheck.className = "igx-set-chk";
    latencyCheck.checked = showLatency;
    const latencyText = document.createElement("span");
    latencyText.className = "igx-set-text";
    latencyText.textContent = "응답시간 표시";
    latencyLabel.append(latencyCheck, latencyText);
    latencyRow.appendChild(latencyLabel);
    latencyCheck.addEventListener("change", () => {
      showLatency = latencyCheck.checked;
      localStorage.setItem(STORE_KEY_LATENCY, showLatency ? "1" : "0");
      renderBarline();
    });

    const divider = document.createElement("div");
    divider.className = "igx-settings-divider";

    const grouped = new Map(MODEL_GROUPS.map(group => [group.id, []]));
    for (const model of MODELS) {
      const groupId = modelGroupId(model);
      grouped.get(groupId).push(model);
    }

    const grid = document.createElement("div");
    grid.className = "igx-model-grid";

    for (const group of MODEL_GROUPS) {
      const models = grouped.get(group.id);
      if (!models?.length) continue;

      const section = document.createElement("section");
      section.className = "igx-model-group";

      for (const model of models) {
        if (visibility[model.slug] === undefined) visibility[model.slug] = true;
      }

      const heading = document.createElement("label");
      heading.className = "igx-model-group-title";
      heading.title = `${group.label} 그룹 전체 표시 전환`;

      const groupCheck = document.createElement("input");
      groupCheck.type = "checkbox";
      groupCheck.className = "igx-group-chk";
      groupCheck.setAttribute("aria-label", `${group.label} 그룹 전체 표시`);

      const groupText = document.createElement("span");
      groupText.textContent = group.label;

      const syncThisGroup = () => syncGroupCheckbox(groupCheck, models);
      syncThisGroup();

      groupCheck.addEventListener("change", () => {
        const enabled = groupCheck.checked;
        for (const model of models) visibility[model.slug] = enabled;
        localStorage.setItem(STORE_KEY_VISIBILITY, JSON.stringify(visibility));
        buildModelUI();
        renderBarline();
        if (enabled) void refreshAll();
      });

      heading.append(groupCheck, groupText);
      section.appendChild(heading);

      for (const model of models) {
        section.appendChild(buildModelToggleRow(model, group.id, syncThisGroup));
      }

      grid.appendChild(section);
    }

    fragment.append(title, desc, latencyRow, divider, grid);
    settingsArea.replaceChildren(fragment);
    localStorage.setItem(STORE_KEY_VISIBILITY, JSON.stringify(visibility));
  }

  function modelSignature(models) {
    return JSON.stringify(models.map(model => [
      model.slug,
      model.apiId || model.slug,
      model.source || "igx",
      model.label,
      model.short,
    ]));
  }

  function applyModels(nextModels) {
    if (!Array.isArray(nextModels) || nextModels.length === 0) return false;

    const clean = YAME_MODELS.map(model => ({ ...model }));
    const seen = new Set(clean.map(model => model.slug));

    for (const model of nextModels) {
      if (!model || typeof model.slug !== "string") continue;
      const slug = model.slug.trim();
      if (!slug || seen.has(slug) || !looksLikeModelSlug(slug)) continue;
      if (typeof model.label !== "string" || !model.label.trim()) continue;
      if (typeof model.short !== "string" || !model.short.trim()) continue;

      seen.add(slug);
      clean.push({
        slug,
        apiId: slug,
        source: "igx",
        label: model.label.trim(),
        short: model.short.trim(),
      });
    }

    if (clean.length === YAME_MODELS.length || modelSignature(clean) === modelSignature(MODELS)) return false;

    MODELS = clean;
    for (const slug of [...last.keys()]) {
      if (!seen.has(slug)) last.delete(slug);
    }

    buildModelUI();
    renderBarline();
    return true;
  }

  const YAME_SCORE_BANDS = new Set(["excellent", "good", "fair", "poor", "error"]);

  const initialCache = loadModelCache();
  applyModels(initialCache?.length ? initialCache : FALLBACK_MODELS);

  function normalizeStatus(status) {
    const value = String(status || "unknown").trim().toLowerCase();
    if (["active", "operational", "ok", "healthy", "online", "normal"].includes(value)) return "active";
    if (["degraded", "slow", "warning", "warn", "unstable"].includes(value)) return "degraded";
    if (["impacted", "down", "offline", "error", "failed", "failure", "unavailable", "critical", "inactive"].includes(value)) return "impacted";
    return VALID_STATUSES.has(value) ? value : "unknown";
  }

  function normalizeYameScoreBand(band, score, hasError = false) {
    if (hasError) return "error";
    const explicit = String(band || "").toLowerCase();
    if (YAME_SCORE_BANDS.has(explicit)) return explicit;

    const value = Number(score);
    if (!Number.isFinite(value)) return "";
    if (value >= 85) return "excellent";
    if (value >= 70) return "good";
    if (value >= 50) return "fair";
    return "poor";
  }

  function gmGetJson(url, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        timeout: timeoutMs,
        headers: { Accept: "application/json" },
        onload: (res) => {
          const status = Number(res.status) || 0;
          if (status && (status < 200 || status >= 300)) {
            reject(new Error(`HTTP ${status}`));
            return;
          }

          try {
            resolve(JSON.parse(res.responseText));
          } catch (error) {
            reject(error);
          }
        },
        onerror: () => reject(new Error("network error")),
        ontimeout: () => reject(new Error("timeout")),
      });
    });
  }

  function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
  }

  function gmGetText(url, timeoutMs = 15000, accept = "text/plain,*/*") {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        timeout: timeoutMs,
        headers: { Accept: accept },
        onload: (res) => {
          const status = Number(res.status) || 0;
          if (status && (status < 200 || status >= 300)) {
            reject(new Error(`HTTP ${status}`));
            return;
          }
          resolve(String(res.responseText || ""));
        },
        onerror: () => reject(new Error("network error")),
        ontimeout: () => reject(new Error("timeout")),
      });
    });
  }

  function absoluteIgxUrl(value) {
    try {
      return new URL(String(value || ""), IGX_BASE_URL).href;
    } catch {
      return "";
    }
  }

  async function loadIgxOpenApiSpec() {
    const directCandidates = [
      IGX_OPENAPI_URL,
      `${IGX_BASE_URL}/api/openapi.json`,
      `${IGX_BASE_URL}/docs/openapi.json`,
    ];

    for (const url of directCandidates) {
      try {
        const spec = await gmGetJson(url, 16000);
        if (spec?.paths && typeof spec.paths === "object") return spec;
      } catch (_) {}
    }

    // /docs가 Swagger/Scalar/ReDoc 어느 쪽으로 바뀌어도 HTML 안의 OpenAPI JSON 경로를 한 번 찾는다.
    try {
      const html = await gmGetText(IGX_DOCS_URL, 16000, "text/html,application/xhtml+xml");
      const candidates = new Set();
      const patterns = [
        /https?:\/\/[^"'\s<>]+openapi[^"'\s<>]*\.json[^"'\s<>]*/gi,
        /(?:url|spec-url|specUrl|data-url)\s*[:=]\s*["']([^"']+\.json[^"']*)["']/gi,
        /["']([^"']*openapi[^"']*\.json[^"']*)["']/gi,
      ];

      for (const pattern of patterns) {
        let match;
        while ((match = pattern.exec(html))) {
          const raw = match[1] || match[0];
          const url = absoluteIgxUrl(raw);
          if (url && url.startsWith(IGX_BASE_URL)) candidates.add(url);
        }
      }

      for (const url of candidates) {
        try {
          const spec = await gmGetJson(url, 16000);
          if (spec?.paths && typeof spec.paths === "object") return spec;
        } catch (_) {}
      }
    } catch (_) {}

    throw new Error("IGX OpenAPI spec not found");
  }


  function titleWord(word) {
    const known = {
      api: "API",
      ai: "AI",
      gpt: "GPT",
      claude: "Claude",
      gemini: "Gemini",
      deepseek: "DeepSeek",
      qwen: "Qwen",
      grok: "Grok",
      llama: "Llama",
      mistral: "Mistral",
      kimi: "Kimi",
      glm: "GLM",
      fable: "Fable",
      opus: "Opus",
      sonnet: "Sonnet",
      haiku: "Haiku",
      pro: "Pro",
      flash: "Flash",
      lite: "Lite",
      mini: "Mini",
      max: "Max",
      turbo: "Turbo",
      preview: "Preview",
      thinking: "Thinking",
      sol: "Sol",
      terra: "Terra",
      luna: "Luna",
      experimental: "Experimental",
      exp: "Exp",
    };
    return known[word] || (word ? word.charAt(0).toUpperCase() + word.slice(1) : "");
  }

  function parseSlug(slug) {
    // deepseek-v4.1-flash 같은 "v4.1" 토큰도 버전으로 취급한다.
    const tokens = String(slug || "")
      .toLowerCase()
      .split("-")
      .map(value => value.trim())
      .filter(Boolean)
      .map((token, index) => index > 0 && /^v\d+(?:\.\d+)*$/.test(token) ? token.slice(1) : token);

    const brand = tokens[0] || "model";
    const isNumberToken = token => /^\d+(?:\.\d+)*$/.test(token);
    const firstNumberIndex = tokens.findIndex((token, index) => index > 0 && isNumberToken(token));

    let version = "";
    if (firstNumberIndex !== -1) {
      const parts = [];
      for (let i = firstNumberIndex; i < tokens.length && isNumberToken(tokens[i]); i++) {
        parts.push(tokens[i]);
      }
      version = parts.join(".");
    }

    const descriptors = tokens.slice(1).filter(token => !isNumberToken(token));
    return { brand, version, descriptors };
  }

  function autoLabel(slug) {
    const override = MODEL_OVERRIDES.get(slug);
    if (override) return override.label;

    const { brand, version, descriptors } = parseSlug(slug);
    const brandName = titleWord(brand);
    const descriptorText = descriptors.map(titleWord).join(" ");

    if (version && descriptorText) return `${brandName} ${version} ${descriptorText}`;
    if (version) return `${brandName} ${version}`;
    if (descriptorText) return `${brandName} ${descriptorText}`;
    return brandName;
  }

  function autoShort(slug) {
    const override = MODEL_OVERRIDES.get(slug);
    if (override) return override.short;

    const { brand, version, descriptors } = parseSlug(slug);
    const descriptorInitials = descriptors
      .filter(v => !["preview", "experimental", "exp"].includes(v))
      .map(v => v.charAt(0).toUpperCase())
      .join("");

    if (brand === "claude") {
      const family = descriptors.find(v => ["fable", "opus", "sonnet", "haiku"].includes(v));
      const familyInitial = family ? family.charAt(0).toUpperCase() : "C";
      return `${familyInitial}${version || ""}`;
    }

    if (brand === "gemini") {
      const tier = descriptors.filter(v => v !== "pro").map(v => v.charAt(0).toUpperCase()).join("");
      return `G${version || ""}${tier}`;
    }

    if (version) {
      return `${brand.charAt(0).toUpperCase()}${version}${descriptorInitials}`.slice(0, 8);
    }

    if (descriptors.length) {
      return `${brand.charAt(0).toUpperCase()}${descriptorInitials}`.slice(0, 6);
    }

    return brand.slice(0, 3).toUpperCase();
  }

  function makeModelMeta(slug) {
    return {
      slug,
      apiId: slug,
      source: "igx",
      label: autoLabel(slug),
      short: autoShort(slug),
    };
  }

  function ensureUniqueShorts(models) {
    const used = new Set();

    return models.map((model) => {
      const original = String(model.short || "M").slice(0, 8) || "M";
      let candidate = original;

      if (used.has(candidate)) {
        const brandPrefix = model.slug.split("-")[0].slice(0, 2).toUpperCase() || "M";
        candidate = `${brandPrefix}${original}`.slice(0, 8);
      }

      let suffix = 2;
      while (used.has(candidate)) {
        const suffixText = String(suffix++);
        const baseLength = Math.max(1, 8 - suffixText.length);
        candidate = `${original.slice(0, baseLength)}${suffixText}`;
      }

      used.add(candidate);
      return { ...model, short: candidate };
    });
  }

  function latestRecordMs(records) {
    if (!Array.isArray(records) || !records.length) return null;
    for (let i = records.length - 1; i >= 0; i--) {
      const ms = Date.parse(records[i]?.time);
      if (Number.isFinite(ms)) return ms;
    }
    return null;
  }

  function modelsFromStatistics(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return [];

    const now = Date.now();
    const models = [];

    for (const [slug, records] of Object.entries(payload)) {
      if (!/^[a-z0-9][a-z0-9._-]*$/i.test(slug)) continue;
      if (EXCLUDED_MODELS.has(slug)) continue;
      if (!Array.isArray(records) || !records.length) continue;

      const latestMs = latestRecordMs(records);
      if (latestMs == null || now - latestMs > ACTIVE_MODEL_WINDOW_MS) continue;

      models.push(makeModelMeta(slug));
    }

    return ensureUniqueShorts(models);
  }

  function loadModelCache() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY_MODELS));
      const source = Array.isArray(parsed) ? parsed : parsed?.models;
      if (!Array.isArray(source)) return null;

      const models = source.filter(model =>
        model && typeof model.slug === "string" && looksLikeModelSlug(model.slug) &&
        typeof model.label === "string" && typeof model.short === "string"
      );

      return models.length ? models : null;
    } catch {
      return null;
    }
  }

  function saveModelCache(models) {
    try {
      localStorage.setItem(STORE_KEY_MODELS, JSON.stringify(models));
    } catch {}
  }

  let igxRouteCatalog = null;
  let igxRouteCatalogTried = false;
  let igxWorkingBulkRoute = null;
  let igxWorkingModelRoute = null;
  let igxSnapshotCache = null;
  let igxSnapshotCacheAt = 0;
  let igxSupplementCache = null;
  let igxSupplementCacheAt = 0;
  let igxWorkingSupplementRoute = null;
  const IGX_SUPPLEMENT_CACHE_MS = 5 * 60 * 1000;


  function firstFinite(...values) {
    for (const value of values) {
      if (value === null || value === undefined || value === "") continue;
      const number = Number(value);
      if (Number.isFinite(number)) return number;
    }
    return null;
  }

  function secondsToMs(value) {
    const number = firstFinite(value);
    return number === null ? null : number * 1000;
  }

  function firstText(...values) {
    for (const value of values) {
      if (typeof value === "string" && value.trim()) return value.trim();
    }
    return "";
  }

  function metricRecordFromObject(source, impliedSlug = "") {
    if (!source || typeof source !== "object" || Array.isArray(source)) return null;

    const nested = [
      source.data,
      source.metrics,
      source.metric,
      source.latest,
      source.current,
      source.result,
      source.health,
    ].filter(value => value && typeof value === "object" && !Array.isArray(value));

    const merged = Object.assign({}, source, ...nested);
    const slug = firstText(
      merged.slug,
      merged.model_slug,
      merged.modelSlug,
      merged.model_id,
      merged.modelId,
      typeof merged.model === "string" ? merged.model : "",
      typeof merged.id === "string" ? merged.id : "",
      impliedSlug,
    );

    if (!looksLikeModelSlug(slug)) return null;

    const score = firstFinite(
      merged.score,
      merged.health_score,
      merged.healthScore,
      merged.experience_score?.value,
      merged.experienceScore?.value,
      merged.rating,
    );

    const latency = firstFinite(
      merged.latency,
      merged.latency?.value,
      merged.latency?.ms,
      secondsToMs(merged.latency?.seconds),
      merged.latency_ms,
      merged.latencyMs,
      secondsToMs(merged.latency_sec),
      secondsToMs(merged.latencySec),
      secondsToMs(merged.latency_seconds),
      secondsToMs(merged.latencySeconds),
      merged.avg_latency,
      merged.avgLatency,
      merged.average_latency,
      merged.averageLatency,
      merged.ttft,
      merged.ttft?.value,
      merged.ttft?.ms,
      secondsToMs(merged.ttft?.seconds),
      merged.ttft_ms,
      merged.ttftMs,
      secondsToMs(merged.ttft_sec),
      secondsToMs(merged.ttftSec),
      secondsToMs(merged.ttft_seconds),
      secondsToMs(merged.ttftSeconds),
      merged.avg_ttft,
      merged.avgTtft,
      merged.response_time,
      merged.responseTime,
      merged.response_time?.value,
      merged.response_time?.ms,
      secondsToMs(merged.response_time?.seconds),
      merged.response_time_ms,
      merged.responseTimeMs,
      secondsToMs(merged.response_time_sec),
      secondsToMs(merged.responseTimeSec),
      secondsToMs(merged.response_time_seconds),
      secondsToMs(merged.responseTimeSeconds),
      merged.avg_response_time,
      merged.avgResponseTime,
      merged.average_response_time,
      merged.averageResponseTime,
      merged.first_token_ms,
      merged.firstTokenMs,
      merged.first_token_latency,
      merged.firstTokenLatency,
      merged.first_token_latency_ms,
      merged.firstTokenLatencyMs,
      merged.time_to_first_token,
      merged.timeToFirstToken,
      merged.time_to_first_token_ms,
      merged.timeToFirstTokenMs,
    );

    const tps = firstFinite(
      merged.tps,
      merged.tokens_per_second,
      merged.tokensPerSecond,
      merged.output_tps,
      merged.outputTps,
      merged.speed,
    );

    const rawStatus = firstText(
      merged.status,
      merged.state,
      merged.health_status,
      merged.healthStatus,
      merged.condition,
    );

    const failureCount = firstFinite(
      merged.failureCount,
      merged.failure_count,
      merged.failures,
      merged.failure,
      merged.error_count,
      merged.errorCount,
    ) ?? 0;

    if (score === null && latency === null && tps === null && !rawStatus && !merged.time && !merged.measuredAt) return null;

    return {
      slug,
      status: normalizeStatus(rawStatus),
      score,
      latency,
      tps,
      failureCount,
    };
  }

  function collectIgxMetricEntries(payload, impliedRootSlug = "") {
    const bySlug = new Map();
    const seen = new WeakSet();

    const add = (record) => {
      if (!record || EXCLUDED_MODELS.has(record.slug)) return;
      const previous = bySlug.get(record.slug);
      if (!previous) {
        bySlug.set(record.slug, record);
        return;
      }

      // 같은 모델이 여러 번 보이면 실제 수치가 더 많이 들어있는 쪽을 우선한다.
      const richness = value =>
        Number(value?.score !== null && value?.score !== undefined) +
        Number(value?.latency !== null && value?.latency !== undefined) +
        Number(value?.tps !== null && value?.tps !== undefined) +
        Number(value?.status && value.status !== "unknown");

      if (richness(record) >= richness(previous)) bySlug.set(record.slug, record);
    };

    const walk = (value, impliedSlug = "", depth = 0) => {
      if (depth > 7 || value === null || value === undefined) return;

      if (Array.isArray(value)) {
        // 응답 배열 순서에 의존하지 않고 측정 시각이 최신인 기록을 선택한다.
        const ordered = impliedSlug ? [...value].sort((a, b) =>
          (Date.parse(b?.time || b?.measuredAt || '') || 0) -
          (Date.parse(a?.time || a?.measuredAt || '') || 0)
        ) : value;
        for (const item of ordered) {
          const record = metricRecordFromObject(item, impliedSlug);
          if (record) {
            add(record);
            if (impliedSlug) break;
          }
          walk(item, impliedSlug, depth + 1);
        }
        return;
      }

      if (typeof value !== "object") return;
      if (seen.has(value)) return;
      seen.add(value);

      const direct = metricRecordFromObject(value, impliedSlug);
      if (direct) add(direct);

      const ownSlug = firstText(value.slug, value.model_slug, value.modelSlug,
        value.model_id, value.modelId, typeof value.model === 'string' ? value.model : '', value.id);
      const parentSlug = looksLikeModelSlug(ownSlug) ? ownSlug : impliedSlug;
      for (const [key, child] of Object.entries(value)) {
        if (child === null || child === undefined) continue;
        const nextImplied = looksLikeModelSlug(key) ? key : parentSlug;
        if (typeof child === "object") walk(child, nextImplied, depth + 1);
      }
    };

    walk(payload, impliedRootSlug);
    return bySlug;
  }

  function routeOperationText(path, operation) {
    const tags = Array.isArray(operation?.tags) ? operation.tags.join(" ") : "";
    return `${path} ${operation?.operationId || ""} ${operation?.summary || ""} ${operation?.description || ""} ${tags}`.toLowerCase();
  }

  function routeScore(path, operation, mode) {
    const text = routeOperationText(path, operation);
    let score = 0;

    if (text.includes("latest")) score += 10;
    if (text.includes("current")) score += 9;
    if (text.includes("status")) score += 8;
    if (text.includes("model")) score += 6;
    if (text.includes("metric")) score += 6;
    if (text.includes("health")) score += 5;
    if (text.includes("simple")) score += 4;
    if (text.includes("statistics")) score += 3;
    if (text.includes("history")) score -= 4;
    if (text.includes("badge")) score -= 10;
    if (text.includes("graph")) score -= 6;
    if (path.startsWith("/api/")) score += 4;
    if (mode === "bulk" && !path.includes("{")) score += 3;
    if (mode === "model" && path.includes("{")) score += 3;

    return score;
  }

  function requiredOperationParams(operation) {
    return [
      ...(Array.isArray(operation?.parameters) ? operation.parameters : []),
    ].filter(param => param && param.required);
  }

  function makeRoute(path, operation, mode) {
    const placeholders = [...String(path).matchAll(/\{([^}]+)\}/g)].map(match => match[1]);
    const required = requiredOperationParams(operation);
    let modelParam = "";

    if (mode === "model") {
      if (placeholders.length === 1) {
        modelParam = placeholders[0];
      } else if (placeholders.length === 0) {
        const queryModel = required.find(param =>
          param.in === "query" && /^(model|slug|model_id|modelId)$/i.test(String(param.name || "")));
        if (queryModel) modelParam = queryModel.name;
      }
      if (!modelParam) return null;
    } else if (placeholders.length) {
      return null;
    }

    const unrelatedRequired = required.filter(param => {
      if (mode !== "model") return true;
      if (param.in === "path" && param.name === modelParam) return false;
      if (param.in === "query" && param.name === modelParam) return false;
      return true;
    });
    if (unrelatedRequired.length) return null;

    return {
      path,
      modelParam,
      modelParamInPath: placeholders.includes(modelParam),
      score: routeScore(path, operation, mode),
    };
  }

  async function loadIgxRouteCatalog() {
    if (igxRouteCatalogTried) return igxRouteCatalog;
    igxRouteCatalogTried = true;

    try {
      const spec = await loadIgxOpenApiSpec();
      const bulk = [];
      const model = [];

      for (const [path, item] of Object.entries(spec?.paths || {})) {
        const operation = item?.get;
        if (!operation || typeof path !== "string") continue;

        const bulkRoute = makeRoute(path, operation, "bulk");
        if (bulkRoute && bulkRoute.score > 0) bulk.push(bulkRoute);

        const modelRoute = makeRoute(path, operation, "model");
        if (modelRoute && modelRoute.score > 0) model.push(modelRoute);
      }

      bulk.sort((a, b) => b.score - a.score);
      model.sort((a, b) => b.score - a.score);

      igxRouteCatalog = { bulk, model };
    } catch (_) {
      igxRouteCatalog = { bulk: [], model: [] };
    }

    return igxRouteCatalog;
  }

  function routeUrl(route, slug = "") {
    let path = route.path;

    if (slug && route.modelParam) {
      if (route.modelParamInPath) {
        path = path.replace(`{${route.modelParam}}`, encodeURIComponent(slug));
      } else {
        const joiner = path.includes("?") ? "&" : "?";
        path += `${joiner}${encodeURIComponent(route.modelParam)}=${encodeURIComponent(slug)}`;
      }
    }

    return `${IGX_BASE_URL}${path}`;
  }

  async function fetchRouteJson(route, slug = "", timeoutMs = 18000) {
    return gmGetJson(routeUrl(route, slug), timeoutMs);
  }

  async function tryBulkRoute(route) {
    const payload = await fetchRouteJson(route);
    const rawEntries = collectIgxMetricEntries(payload);
    const entries = new Map(
      [...rawEntries].filter(([slug]) => looksLikeModelSlug(slug))
    );

    const hasLiveMetrics = [...entries.values()].some(record =>
      record?.score !== null && record?.score !== undefined ||
      record?.latency !== null && record?.latency !== undefined ||
      record?.tps !== null && record?.tps !== undefined
    );

    // bulk/current 계열에서 한 개짜리 가짜 메타 레코드가 잡혀
    // 전체 모델 목록을 덮어쓰는 사고를 막는다.
    if (entries.size < 2 || !hasLiveMetrics || ![...entries.values()].some(record => record.score !== null)) {
      throw new Error("bulk route returned insufficient real model metrics");
    }
    return entries;
  }

  async function fetchDashboardHtml() {
    return gmGetText(
      `${IGX_DASHBOARD_URL}?t=${Date.now()}`,
      20000,
      "text/html,application/xhtml+xml",
    );
  }

  function dashboardEntriesFromHtml(html) {
    const parsed = new DOMParser().parseFromString(String(html || ""), "text/html");
    const bySlug = new Map();
    const slugRe = /^[a-z0-9][a-z0-9._-]*$/i;
    const statusRe = /\b(Operational|Active|Degraded|Impacted|Down|Offline|Unknown)\b/i;
    const scoreRe = /(\d+(?:\.\d+)?)\s*\/\s*100\b/i;
    const latencyRe = /(\d+(?:\.\d+)?)\s*(?:초|s\b)/i;
    const tpsRe = /(\d+(?:\.\d+)?)\s*(?:tok\/s|tokens?\/s)\b/i;

    const leaves = parsed.querySelectorAll("body *");
    for (const node of leaves) {
      if (node.children.length) continue;
      const slug = String(node.textContent || "").trim();
      if (!slugRe.test(slug) || !looksLikeModelSlug(slug)) continue;

      let row = node.parentElement;
      let parsedRecord = null;

      for (let depth = 0; row && depth < 8; depth += 1, row = row.parentElement) {
        const rowText = String(row.textContent || "").replace(/\s+/g, " ").trim();
        const statusMatch = rowText.match(statusRe);
        const scoreMatch = rowText.match(scoreRe);
        const latencyMatch = rowText.match(latencyRe);
        const tpsMatch = rowText.match(tpsRe);

        if (!statusMatch || !scoreMatch) continue;

        parsedRecord = {
          slug,
          status: normalizeStatus(statusMatch[1]),
          score: Number(scoreMatch[1]),
          latency: latencyMatch ? Number(latencyMatch[1]) * 1000 : null,
          tps: tpsMatch ? Number(tpsMatch[1]) : null,
          failureCount: 0,
        };
        break;
      }

      if (parsedRecord) bySlug.set(slug, parsedRecord);
    }

    return bySlug;
  }

  async function fetchDashboardSnapshot() {
    const html = await fetchDashboardHtml();
    const entries = dashboardEntriesFromHtml(html);
    if (!entries.size) throw new Error("dashboard parse returned no model metrics");
    return entries;
  }

  async function fetchLegacyStatisticsSnapshot() {
    const payload = await gmGetJson(LEGACY_STATISTICS_URL, 22000);
    const entries = collectIgxMetricEntries(payload);
    if (!entries.size) throw new Error("legacy statistics returned no model metrics");
    return entries;
  }


  function snapshotNeedsSupplement(entries) {
    if (!(entries instanceof Map) || !entries.size) return false;
    return [...entries.values()].some(record =>
      record && (
        record.latency === null || record.latency === undefined || record.latency === "" ||
        record.tps === null || record.tps === undefined || record.tps === ""
      )
    );
  }

  function hasSupplementMetrics(entries) {
    if (!(entries instanceof Map) || !entries.size) return false;
    return [...entries.values()].some(record =>
      record && (
        record.latency !== null && record.latency !== undefined && record.latency !== "" ||
        record.tps !== null && record.tps !== undefined && record.tps !== ""
      )
    );
  }

  function mergeSupplementMetrics(primary, supplement) {
    if (!(primary instanceof Map) || !(supplement instanceof Map) || !supplement.size) return primary;

    const merged = new Map();
    for (const [slug, record] of primary) {
      const extra = supplement.get(slug);
      if (!extra) {
        merged.set(slug, record);
        continue;
      }

      merged.set(slug, {
        ...record,
        // 새 API의 점수/상태는 그대로 유지하고 비어 있는 측정값만 채운다.
        latency:
          record?.latency !== null && record?.latency !== undefined && record?.latency !== ""
            ? record.latency
            : extra.latency,
        tps:
          record?.tps !== null && record?.tps !== undefined && record?.tps !== ""
            ? record.tps
            : extra.tps,
      });
    }
    return merged;
  }

  async function trySupplementRoute(route) {
    const payload = await fetchRouteJson(route);
    const entries = collectIgxMetricEntries(payload);
    if (!hasSupplementMetrics(entries)) throw new Error("route has no supplement metrics");
    return entries;
  }

  async function fetchIgxSupplementSnapshot({ force = false } = {}) {
    const now = Date.now();
    if (!force && igxSupplementCache?.size && now - igxSupplementCacheAt < IGX_SUPPLEMENT_CACHE_MS) {
      return igxSupplementCache;
    }

    if (igxWorkingSupplementRoute) {
      try {
        const entries = await trySupplementRoute(igxWorkingSupplementRoute);
        igxSupplementCache = entries;
        igxSupplementCacheAt = Date.now();
        return entries;
      } catch (_) {
        igxWorkingSupplementRoute = null;
      }
    }

    // 새 문서의 통계/history/metrics 계열 GET 중 추가 측정값을 실제로 주는 경로를 찾는다.
    try {
      const catalog = await loadIgxRouteCatalog();
      const candidates = catalog.bulk.filter(route => {
        const text = String(route?.path || "").toLowerCase();
        return /stat|history|metric|measurement|sample|record/.test(text) &&
          route !== igxWorkingBulkRoute;
      });

      for (const route of candidates.slice(0, 8)) {
        try {
          const entries = await trySupplementRoute(route);
          igxWorkingSupplementRoute = route;
          igxSupplementCache = entries;
          igxSupplementCacheAt = Date.now();
          return entries;
        } catch (_) {}
      }
    } catch (_) {}

    // 예전 statistics가 아직 호환되는 경우 가장 저렴한 보충 소스로 사용.
    try {
      const entries = await fetchLegacyStatisticsSnapshot();
      if (hasSupplementMetrics(entries)) {
        igxSupplementCache = entries;
        igxSupplementCacheAt = Date.now();
        return entries;
      }
    } catch (_) {}

    // 공식 대시보드 HTML에 응답시간이 노출되는 배포라면 마지막으로 여기서 보충.
    try {
      const entries = await fetchDashboardSnapshot();
      if (hasSupplementMetrics(entries)) {
        igxSupplementCache = entries;
        igxSupplementCacheAt = Date.now();
        return entries;
      }
    } catch (_) {}

    return new Map();
  }

  async function finalizeIgxSnapshot(entries) {
    if (!(entries instanceof Map) || !entries.size) return entries;
    if (!showLatency || !snapshotNeedsSupplement(entries)) return entries;

    try {
      const supplement = await fetchIgxSupplementSnapshot();
      return mergeSupplementMetrics(entries, supplement);
    } catch (_) {
      return entries;
    }
  }

  // Official IGX v2 contract, with cancellable userscript transport.
  // rs.igx.kr/api/v2/*는 CORS 헤더 없는 CDN으로 307 리다이렉트되므로 브라우저 fetch는 CDN을 직접 호출해야 한다.
  // CDN은 `Access-Control-Allow-Origin: *`를 보내고, igx 호스트는 확장 전송 폴백으로만 남긴다.
  const IGX_API_BASES = ['https://igx-radiosonde-api-striker.b-cdn.net/v2/', `${IGX_BASE_URL}/api/v2/`];
  // CDN은 /v2/models를 고정 캐시하므로(쿼리 무시) 새 모델은 대시보드에서만 확인된다.
  const IGX_MODEL_CACHE_KEY = 'igx_rs_v2_models_v1';
  const IGX_MODEL_CACHE_MS = 6 * 60 * 60 * 1000;
  var igxV2Models = null;
  let igxModelListPromise = null;
  let igxApiBaseIndex = 0;
  const igxMetricCache = new Map();
  const igxMetricInflight = new Map();
  const igxMetricFailures = new Map();
  const igxPendingRequests = [];
  const igxActiveAborts = new Set();
  let igxRunningRequests = 0;

  function igxAbortError() {
    const error = new Error('IGX request cancelled');
    error.name = 'AbortError';
    return error;
  }
  function igxCanRequest() {
    return !document.hidden && isIgxChatRoomPage();
  }
  function cancelIgxRequests() {
    for (const abort of [...igxActiveAborts]) abort();
    for (const job of igxPendingRequests.splice(0)) job.reject(igxAbortError());
  }
  function pumpIgxRequests() {
    if (!igxCanRequest()) {
      cancelIgxRequests();
      return;
    }
    while (igxRunningRequests < 4 && igxPendingRequests.length) {
      const job = igxPendingRequests.shift();
      igxRunningRequests++;
      Promise.resolve().then(() => {
        if (!igxCanRequest()) throw igxAbortError();
        return job.run();
      }).then(job.resolve, job.reject).finally(() => {
        igxRunningRequests--;
        pumpIgxRequests();
      });
    }
  }
  function igxRequestAttempts(endpoint, rawText, url) {
    if (url) return [{ target: url, useFetch: true }, { target: url, useFetch: false }];
    // The dashboard has no CORS headers; only the extension transport can read it.
    if (rawText) return [{ target: IGX_BASE_URL + '/', useFetch: false }];
    const order = [igxApiBaseIndex, ...IGX_API_BASES.keys()].filter((value, index, list) => list.indexOf(value) === index);
    return order.flatMap(base => [
      { target: IGX_API_BASES[base] + endpoint, useFetch: true, base },
      { target: IGX_API_BASES[base] + endpoint, useFetch: false, base },
    ]);
  }
  function igxRequestJson(endpoint, { rawText = false, url = '', envelope = true } = {}) {
    const attempts = igxRequestAttempts(endpoint, rawText, url)
      .filter(attempt => attempt.useFetch
        ? typeof fetch === 'function' && typeof AbortController === 'function'
        : typeof GM_xmlhttpRequest === 'function');
    return new Promise((resolve, reject) => {
      igxPendingRequests.push({ resolve, reject, run: () => new Promise((done, fail) => {
        let settled = false, stage = -1, phaseTimer, hardTimer, request, controller, lastError = null;
        const closeStage = () => {
          clearTimeout(phaseTimer);
          try { controller?.abort(); } catch (_) {}
          try { request?.abort?.(); } catch (_) {}
          controller = request = null;
        };
        const finish = (error, value) => {
          if (settled) return;
          settled = true;
          clearTimeout(hardTimer);
          igxActiveAborts.delete(abort);
          closeStage();
          if (error) fail(error); else done(value);
        };
        const abort = () => finish(igxAbortError());
        const parse = response => {
          const status = Number(response.status) || 0;
          if (status && (status < 200 || status >= 300)) throw new Error('HTTP ' + status);
          if (rawText) {
            if (!response.responseText) throw new Error('Empty response');
            return response.responseText;
          }
          const payload = JSON.parse(response.responseText);
          if (envelope && payload?.success !== true) throw new Error(payload?.message || 'IGX request failed');
          return envelope ? payload.data : payload;
        };
        // CDN fetch → CDN 확장 → rs.igx.kr fetch → rs.igx.kr 확장 순으로 다음 경로를 시도한다.
        const next = () => {
          if (settled) return;
          if (!igxCanRequest()) { abort(); return; }
          closeStage();
          stage++;
          const attempt = attempts[stage];
          if (!attempt) { finish(lastError || new Error('Network request failed')); return; }
          const token = stage;
          const current = () => !settled && token === stage;
          const failure = error => {
            if (!current()) return;
            lastError = error instanceof Error ? error : new Error('Network request failed');
            next();
          };
          const loaded = response => {
            if (!current()) return;
            try {
              const value = parse(response);
              if (attempt.base !== undefined) igxApiBaseIndex = attempt.base;
              finish(null, value);
            } catch (error) { failure(error); }
          };
          phaseTimer = setTimeout(() => failure(new Error('Request transport timeout')), 8000);
          try {
            if (attempt.useFetch) {
              controller = new AbortController();
              fetch(attempt.target, { method: 'GET', credentials: 'omit', cache: 'no-store', signal: controller.signal,
                headers: { Accept: rawText ? 'text/html' : 'application/json' } }).then(async response => {
                loaded({ status: response.status, responseText: await response.text() });
              }).catch(failure);
            } else {
              request = GM_xmlhttpRequest({ method: 'GET', url: attempt.target, timeout: 18000,
                headers: { Accept: rawText ? 'text/html' : 'application/json' }, onload: loaded,
                onerror: () => failure(new Error('Extension network error')),
                ontimeout: () => failure(new Error('Extension request timeout')),
                onabort: () => failure(new Error('Extension request aborted')),
              });
              // Support managers that additionally return a Promise; duplicate callbacks are ignored.
              if (request && typeof request.then === 'function') request.then(response => {
                if (response && typeof response.responseText === 'string') loaded(response);
              }, failure);
            }
          } catch (error) { failure(error); }
        };
        igxActiveAborts.add(abort);
        hardTimer = setTimeout(() => finish(new Error('Request timeout')), 20000);
        next();
      }) });
      pumpIgxRequests();
    });
  }
  let igxDashboardMetrics = null;
  let igxDashboardMetricsAt = 0;
  let igxDashboardMetricsPromise = null;
  let igxDashboardRetryAt = 0;
  function rememberIgxDashboardMetrics(html) {
    const entries = dashboardEntriesFromHtml(html);
    if (!entries.size) throw new Error('No dashboard statistics');
    igxDashboardMetrics = entries;
    igxDashboardMetricsAt = Date.now();
    return entries;
  }
  function recentIgxDashboardMetrics() {
    return igxDashboardMetrics && Date.now() - igxDashboardMetricsAt < 5 * 60 * 1000
      ? igxDashboardMetrics : new Map();
  }
  function recoverIgxDashboardMetrics() {
    const recent = recentIgxDashboardMetrics();
    if (recent.size) return Promise.resolve(recent);
    if (igxDashboardMetricsPromise) return igxDashboardMetricsPromise;
    if (Date.now() < igxDashboardRetryAt || !igxCanRequest()) return Promise.resolve(new Map());
    igxDashboardRetryAt = Date.now() + 5 * 60 * 1000;
    igxDashboardMetricsPromise = igxRequestJson(null, { rawText: true })
      .then(rememberIgxDashboardMetrics).catch(() => new Map())
      .finally(() => { igxDashboardMetricsPromise = null; });
    return igxDashboardMetricsPromise;
  }
  function igxModelSlugs(data) {
    if (!Array.isArray(data)) throw new Error('Invalid IGX model list');
    const slugs = [...new Set(data.filter(value => typeof value === 'string' &&
      /^[a-z0-9][a-z0-9._-]*$/i.test(value) && !EXCLUDED_MODELS.has(value.toLowerCase())))];
    if (!slugs.length) throw new Error('Empty IGX model list');
    return slugs;
  }
  function igxDashboardModelSlugs(html) {
    // Read only the serialized model IDs; never evaluate dashboard JavaScript.
    const match = /\bmodels["']?\s*:\s*(\[[a-z0-9._",\s-]{1,32768}\])/i.exec(html);
    if (!match) throw new Error('Missing IGX dashboard model list');
    return igxModelSlugs(JSON.parse(match[1]));
  }
  function igxLoadCachedModels() {
    try {
      const cached = JSON.parse(localStorage.getItem(IGX_MODEL_CACHE_KEY) || 'null');
      if (cached && Array.isArray(cached.slugs) && cached.slugs.length) return cached;
    } catch (_) {}
    return null;
  }
  async function getIgxOfficialModels() {
    if (igxV2Models) return igxV2Models;
    // One discovery per page at most, and the merged list is reused across pages for six hours.
    if (!igxModelListPromise) igxModelListPromise = (async () => {
      const cached = igxLoadCachedModels();
      if (cached && Date.now() - Number(cached.at || 0) < IGX_MODEL_CACHE_MS) return (igxV2Models = cached.slugs);
      let catalog = [];
      let dashboard = [];
      try { catalog = igxModelSlugs(await igxRequestJson('models')); }
      catch (error) { if (error.name === 'AbortError') throw error; }
      try {
        const html = await igxRequestJson(null, { rawText: true });
        dashboard = igxDashboardModelSlugs(html);
        try { rememberIgxDashboardMetrics(html); } catch (_) { /* Model list remains usable. */ }
      } catch (error) { if (error.name === 'AbortError') throw error; }
      // The dashboard lists the newest models; the catalog only adds ones the dashboard missed.
      const slugs = [...new Set([...dashboard, ...catalog])];
      if (dashboard.length) {
        try { localStorage.setItem(IGX_MODEL_CACHE_KEY, JSON.stringify({ at: Date.now(), slugs })); } catch (_) {}
        return (igxV2Models = slugs);
      }
      // Without the dashboard, keep models learned earlier and retry discovery on the next page.
      return (igxV2Models = [...new Set([...(cached?.slugs || []), ...FALLBACK_MODELS.map(model => model.slug), ...slugs])]);
    })().catch(error => {
      igxModelListPromise = null;
      throw error;
    });
    return igxModelListPromise;
  }
  function fetchIgxOfficialModel(slug, { force = false } = {}) {
    if (igxMetricInflight.has(slug)) return igxMetricInflight.get(slug);
    const cached = igxMetricCache.get(slug);
    if (!force && cached && Date.now() - cached.at < 15000) return Promise.resolve(cached.record);
    const failure = igxMetricFailures.get(slug);
    if (failure && Date.now() < failure.retryAt) return Promise.reject(new Error('IGX retry cooldown'));
    const task = igxRequestJson('simple/' + encodeURIComponent(slug)).then(data => {
      const record = metricRecordFromObject(data, slug);
      if (!record) throw new Error('Invalid IGX simple statistics');
      igxMetricCache.set(slug, { at: Date.now(), record });
      igxMetricFailures.delete(slug);
      return record;
    }).catch(error => {
      if (error.name !== 'AbortError') {
        const count = Math.min(4, (failure?.count || 0) + 1);
        igxMetricFailures.set(slug, { count, retryAt: Date.now() + Math.min(300000, 30000 * 2 ** (count - 1)) });
      }
      throw error;
    }).finally(() => igxMetricInflight.delete(slug));
    igxMetricInflight.set(slug, task);
    return task;
  }
  async function fetchIgxSnapshot({ force = false, slugs = [], onRecord } = {}) {
    const requested = [...new Set(slugs)];
    // Reuse statistics already downloaded for catalog recovery without another request.
    if (igxCanRequest() && onRecord) {
      const dashboard = recentIgxDashboardMetrics();
      for (const slug of requested) {
        const record = dashboard.get(slug);
        if (record && !igxMetricCache.has(slug)) onRecord(slug, record);
      }
    }
    const results = await Promise.allSettled(requested.map(async slug => {
      const record = await fetchIgxOfficialModel(slug, { force });
      if (igxCanRequest() && onRecord) onRecord(slug, record);
      return record;
    }));
    const entries = new Map();
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') entries.set(requested[index], result.value);
    });
    // A shared, bounded dashboard fallback also covers extension-specific API failures.
    if (entries.size < requested.length && igxCanRequest()) {
      const dashboard = await recoverIgxDashboardMetrics();
      for (const slug of requested) {
        if (entries.has(slug)) continue;
        const record = dashboard.get(slug);
        const latest = igxMetricCache.get(slug);
        if (record && (!latest || igxDashboardMetricsAt >= latest.at)) {
          entries.set(slug, record);
          if (igxCanRequest() && onRecord) onRecord(slug, record);
        }
      }
    }
    // Never rebuild the catalog or probe legacy routes during a statistics refresh.
    return entries;
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelIgxRequests(); });
  window.addEventListener('pagehide', cancelIgxRequests);

function modelsFromSnapshot(entries) {
    if (!(entries instanceof Map) || !entries.size) return [];
    return ensureUniqueShorts(
      [...new Set([...(igxV2Models || []), ...entries.keys()])]
        .filter(slug => looksLikeModelSlug(slug))
        .map(makeModelMeta)
    );
  }

  async function discoverModels(cache = null) {
    if (!isIgxChatRoomPage()) return false;

    try {
      const slugs = await getIgxOfficialModels();
      const discovered = ensureUniqueShorts(slugs.map(makeModelMeta));
      if (discovered.length < 1) throw new Error("insufficient model list");

      saveModelCache(discovered);
      return applyModels(discovered);
    } catch (_) {
      if (cache?.length) return applyModels(cache);
      return applyModels(FALLBACK_MODELS);
    }
  }

  async function fetchIgxModelFromDiscoveredRoute(slug) {
    if (igxWorkingModelRoute) {
      try {
        const payload = await fetchRouteJson(igxWorkingModelRoute, slug);
        const entries = collectIgxMetricEntries(payload, slug);
        const record = entries.get(slug) || [...entries.values()][0];
        if (record) return record;
      } catch (_) {
        igxWorkingModelRoute = null;
      }
    }

    const catalog = await loadIgxRouteCatalog();
    for (const route of catalog.model.slice(0, 8)) {
      try {
        const payload = await fetchRouteJson(route, slug);
        const entries = collectIgxMetricEntries(payload, slug);
        const record = entries.get(slug) || [...entries.values()][0];
        if (record) {
          igxWorkingModelRoute = route;
          return record;
        }
      } catch (_) {}
    }

    throw new Error("no working model route");
  }

  // bulk snapshot이 실패했을 때만 쓰는 모델별 최후 폴백.
  async function fetchIgxModelWithRetry(slug) {
    return fetchIgxOfficialModel(slug);
  }

  async function fetchYameStatusWithRetry() {
    return igxRequestJson(null, { url: YAME_STATUS_URL + '?t=' + Date.now(), envelope: false });
  }
  function normalizeYamePayload(payload) {
    const normalized = new Map();
    if (!payload || !Array.isArray(payload.models)) return normalized;

    for (const model of payload.models) {
      if (!model || typeof model.id !== "string") continue;
      const metrics = model.metrics || {};
      const scoreInfo = model.experience_score || {};
      const hasError = Boolean(model.error);
      const status = hasError
        ? "impacted"
        : model.state === "slow"
          ? "degraded"
          : "active";
      const scoreBand = normalizeYameScoreBand(scoreInfo.band, scoreInfo.value, hasError);

      normalized.set(model.id, {
        success: true,
        data: {
          status,
          latency: metrics.ttft_ms,
          tps: metrics.tps,
          score: scoreInfo.value,
          scoreBand,
          failureCount: hasError ? 1 : 0,
        },
      });
    }

    return normalized;
  }

  function fmt0(x) {
    if (x === null || x === undefined || x === "") return null;
    const n = Number(x);
    return Number.isFinite(n) ? Math.round(n).toString() : null;
  }

  function latencySeconds(latencyInt) {
    if (latencyInt === null || latencyInt === undefined || latencyInt === "") return null;
    const n = Number(latencyInt);
    if (!Number.isFinite(n)) return null;
    return n >= 0 ? (n / 1000).toFixed(2) : null;
  }

  let lastSuccessAt = 0;
  let refreshBusy = false;
  let refreshPending = false;

  function renderBarline() {
    const fragment = document.createDocumentFragment();
    let visibleCount = 0;

    for (const model of MODELS) {
      if (!visibility[model.slug]) continue;
      visibleCount++;

      const data = last.get(model.slug) || { status: "unknown", score: "—", lat: "—", scoreBand: "" };
      const item = document.createElement("span");
      item.className = `bitem b-${normalizeStatus(data.status)}`;
      if (YAME_SCORE_BANDS.has(data.scoreBand)) item.classList.add(`y-score-${data.scoreBand}`);

      const dot = document.createElement("span");
      dot.className = "bdot";

      const name = document.createElement("span");
      name.className = "bname";
      name.textContent = model.short;

      const score = document.createElement("span");
      score.className = "bscore";
      score.textContent = data.score ?? "—";

      item.append(dot, name, score);

      if (showLatency) {
        const latency = document.createElement("span");
        latency.className = "blat";
        latency.textContent = `${data.lat ?? "—"}s`;
        item.appendChild(latency);
      }

      fragment.appendChild(item);
    }

    if (!visibleCount) {
      const empty = document.createElement("span");
      empty.style.cssText = "opacity:.6;padding:0 4px";
      empty.textContent = "선택된 모델 없음";
      fragment.appendChild(empty);
    }

    barline.replaceChildren(fragment);
  }

  async function refreshAll({ manual = false } = {}) {
    if (!isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return;
    }
    if (refreshBusy) { refreshPending = true; return; }
    refreshBusy = true;
    btnRefresh.disabled = true;
    btnRefresh.style.opacity = ".35";

    // Apply the page-lifetime catalog; no periodic model-list requests.
    try {
      const slugs = await getIgxOfficialModels();
      const discovered = ensureUniqueShorts(slugs.map(makeModelMeta));
      if (applyModels(discovered)) saveModelCache(discovered);
    } catch (_) { /* Keep the current models during a catalog outage. */ }
    const modelsSnapshot = MODELS.filter(model => visibility[model.slug] !== false);
    const yameModels = modelsSnapshot.filter(model => model.source === "yame");
    const igxModels = modelsSnapshot.filter(model => model.source !== "yame");

    try {
      const yameTask = yameModels.length
        ? fetchYameStatusWithRetry().then(
            value => {
              if (igxCanRequest()) {
                const records = normalizeYamePayload(value);
                for (const model of yameModels) {
                  const data = records.get(model.apiId)?.data;
                  if (data) last.set(model.slug, { status: normalizeStatus(data.status), score: fmt0(data.score) ?? '—',
                    lat: latencySeconds(data.latency) ?? '—', scoreBand: normalizeYameScoreBand(data.scoreBand, data.score, data.failureCount > 0) });
                }
                renderBarline();
              }
              return { status: "fulfilled", value };
            },
            reason => ({ status: "rejected", reason }),
          )
        : Promise.resolve(null);
      const igxTask = igxModels.length
        ? fetchIgxSnapshot({ force: manual, slugs: igxModels.map(model => model.apiId || model.slug),
              onRecord: (slug, record) => {
                const model = igxModels.find(model => (model.apiId || model.slug) === slug);
                if (model) { last.set(model.slug, { status: normalizeStatus(record.status), score: fmt0(record.score) ?? '—',
                    lat: latencySeconds(record.latency) ?? '—', scoreBand: '' });
                  renderBarline(); }
              } }).then(
            value => ({ status: "fulfilled", value }),
            reason => ({ status: "rejected", reason }),
          )
        : Promise.resolve(null);

      const [yameResult, igxSnapshotResult] = await Promise.all([yameTask, igxTask]);
      const resultsBySlug = new Map();

      if (yameResult?.status === "fulfilled") {
        const normalizedYame = normalizeYamePayload(yameResult.value);
        for (const model of yameModels) {
          const value = normalizedYame.get(model.apiId);
          resultsBySlug.set(
            model.slug,
            value
              ? { status: "fulfilled", value }
              : { status: "rejected", reason: new Error(`missing YAME model: ${model.apiId}`) },
          );
        }
      } else {
        for (const model of yameModels) {
          resultsBySlug.set(model.slug, yameResult || { status: "rejected" });
        }
      }

      if (igxSnapshotResult?.status === "fulfilled" && igxSnapshotResult.value instanceof Map) {
        for (const model of igxModels) {
          const record = igxSnapshotResult.value.get(model.apiId || model.slug) ||
            igxSnapshotResult.value.get(model.slug);
          resultsBySlug.set(
            model.slug,
            record
              ? { status: "fulfilled", value: { success: true, data: record } }
              : { status: "rejected", reason: new Error(`missing IGX model: ${model.slug}`) },
          );
        }
      } else {
        // bulk/current API와 대시보드 폴백까지 모두 실패한 경우에만 모델별 API를 시도한다.
        const igxResults = await Promise.allSettled(
          igxModels.map(model => fetchIgxModelWithRetry(model.apiId || model.slug))
        );
        for (let i = 0; i < igxModels.length; i++) {
          const result = igxResults[i];
          if (result?.status === "fulfilled") {
            resultsBySlug.set(igxModels[i].slug, {
              status: "fulfilled",
              value: { success: true, data: result.value },
            });
          } else {
            resultsBySlug.set(igxModels[i].slug, result);
          }
        }
      }

      let anySuccess = false;

      for (const model of modelsSnapshot) {
        const result = resultsBySlug.get(model.slug);
        if (
          !result ||
          result.status !== "fulfilled" ||
          !result.value ||
          result.value.success !== true ||
          !result.value.data ||
          typeof result.value.data !== "object"
        ) {
          if (!last.has(model.slug)) {
            last.set(model.slug, { status: "unknown", score: "—", lat: "—", scoreBand: "" });
          }
          continue;
        }

        anySuccess = true;
        const data = result.value.data;
        const status = normalizeStatus(data.status);
        const lat = latencySeconds(data.latency);
        const score = fmt0(data.score);
        const fail = Number.isFinite(Number(data.failureCount)) ? Number(data.failureCount) : 0;
        const scoreBand = model.source === "yame"
          ? normalizeYameScoreBand(data.scoreBand, data.score, fail > 0)
          : "";

        last.set(model.slug, {
          status,
          score: score ?? "—",
          lat: lat ?? "—",
          scoreBand,
        });
      }

      renderBarline();

      if (anySuccess) {
        lastSuccessAt = Date.now();
        btnRefresh.title = `갱신 · 마지막 수신 ${new Date(lastSuccessAt).toLocaleTimeString()}`;
      } else if (lastSuccessAt) {
        btnRefresh.title = `연결 실패 · 마지막 수신 ${new Date(lastSuccessAt).toLocaleTimeString()}`;
      } else {
        btnRefresh.title = "연결 실패 · 다시 갱신";
      }
    } finally {
      refreshBusy = false;
      btnRefresh.disabled = false;
      btnRefresh.style.opacity = "";
      if (refreshPending) { refreshPending = false; setTimeout(() => refreshAll(), 0); }
    }
  }

  let currentInlineHost = null;
  let igxLastPathname = location.pathname;

  function closeSettings() {
    settingsArea.classList.remove("open");
    btnSettings.setAttribute("aria-expanded", "false");
  }

  function positionSettingsPopover() {
    if (!settingsArea.classList.contains("open")) return;
    const rect = btnSettings.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const viewportWidth = window.visualViewport?.width || window.innerWidth;
    const gap = 6;
    const right = Math.max(8, viewportWidth - rect.right);

    settingsArea.style.right = `${right}px`;
    settingsArea.style.left = "auto";
    settingsArea.style.top = "auto";
    settingsArea.style.bottom = `${Math.max(8, viewportHeight - rect.top + gap)}px`;

    requestAnimationFrame(() => {
      if (!settingsArea.classList.contains("open")) return;
      const panelRect = settingsArea.getBoundingClientRect();
      if (panelRect.top < 8) {
        settingsArea.style.bottom = "auto";
        settingsArea.style.top = `${Math.min(viewportHeight - panelRect.height - 8, rect.bottom + gap)}px`;
      }
    });
  }

  function openSettings() {
    if (!settingsArea.isConnected) document.documentElement.appendChild(settingsArea);
    settingsArea.classList.add("open");
    btnSettings.setAttribute("aria-expanded", "true");
    positionSettingsPopover();
  }

  function toggleSettings() {
    if (settingsArea.classList.contains("open")) closeSettings();
    else openSettings();
  }

  function clearInlineHost() {
    if (currentInlineHost?.isConnected) {
      currentInlineHost.classList.remove("igx-inline-overlay-host");
    }
    currentInlineHost = null;
  }

  function detachPopupOutsideChat() {
    closeSettings();
    clearInlineHost();
    if (popup.parentNode) popup.parentNode.removeChild(popup);
    if (settingsArea.parentNode) settingsArea.parentNode.removeChild(settingsArea);
  }

  function handleIgxRouteMaybeChanged(reason = "route") {
    const changed = igxLastPathname !== location.pathname;
    if (changed) igxLastPathname = location.pathname;

    if (!isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return;
    }

    attachInlineIfPossible();
    if (changed || reason === "visible") kickRefresh();
  }

  function installIgxRouteWatcher() {
    if (window.__igxRadiosondeInlineRouteWatcherV434) return;
    window.__igxRadiosondeInlineRouteWatcherV434 = true;

    const fire = () => setTimeout(() => handleIgxRouteMaybeChanged("history"), 80);
    ["pushState", "replaceState"].forEach((name) => {
      const original = history[name];
      history[name] = function () {
        const result = original.apply(this, arguments);
        fire();
        return result;
      };
    });

    window.addEventListener("popstate", fire, { passive: true });
  }

  function isVisibleEnough(element) {
    if (!(element instanceof HTMLElement)) return false;
    const rect = element.getBoundingClientRect();
    if (rect.width < 120 || rect.height < 18) return false;
    if (rect.bottom < 0 || rect.top > window.innerHeight) return false;
    if (rect.right < 0 || rect.left > window.innerWidth) return false;
    return true;
  }

  function findComposerElement() {
    for (const selector of COMPOSER_SELECTORS) {
      const candidates = document.querySelectorAll(selector);
      for (let i = candidates.length - 1; i >= 0; i--) {
        if (isVisibleEnough(candidates[i])) return candidates[i];
      }
    }
    return null;
  }

  function findInlineHost() {
    const composer = findComposerElement();
    if (!composer) return null;

    const wrapper =
      composer.closest("div.flex.w-full.flex-col.rounded-lg.border") ||
      composer.closest("div.flex.w-full.flex-col.rounded-lg") ||
      composer.closest("div[class*='rounded'][class*='border']") ||
      composer.closest("form") ||
      composer.parentElement;

    if (!(wrapper instanceof HTMLElement)) return null;

    if (
      currentInlineHost instanceof HTMLElement &&
      currentInlineHost.isConnected &&
      currentInlineHost !== document.body &&
      currentInlineHost !== document.documentElement &&
      currentInlineHost.contains(composer)
    ) {
      return currentInlineHost;
    }

    const candidates = [wrapper.parentElement, wrapper, wrapper.parentElement?.parentElement];
    const viewportWidth = window.innerWidth || 1;
    const composerRect = composer.getBoundingClientRect();
    const maxReasonableWidth = Math.min(
      viewportWidth * .9,
      Math.max(composerRect.width * 1.55, composerRect.width + 220),
    );

    for (const element of candidates) {
      if (!(element instanceof HTMLElement)) continue;
      if (element === document.body || element === document.documentElement) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width < 180 || rect.height < 28) continue;
      if (rect.width > viewportWidth * .99 || rect.width > maxReasonableWidth) continue;
      return element;
    }

    let nearest = composer.parentElement;
    for (let depth = 0; nearest && depth < 8; depth += 1, nearest = nearest.parentElement) {
      if (!(nearest instanceof HTMLElement)) continue;
      if (nearest === document.body || nearest === document.documentElement) break;
      const rect = nearest.getBoundingClientRect();
      if (rect.width >= 180 && rect.width <= maxReasonableWidth && rect.height >= 28) return nearest;
    }
    return null;
  }

  function attachInlineIfPossible() {
    if (!isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return false;
    }

    const host = findInlineHost();
    if (!host) {
      if (popup.parentNode) popup.parentNode.removeChild(popup);
      clearInlineHost();
      closeSettings();
      return false;
    }

    if (currentInlineHost !== host) {
      clearInlineHost();
      currentInlineHost = host;
      currentInlineHost.classList.add("igx-inline-overlay-host");
    }

    if (popup.parentNode !== host) host.appendChild(popup);
    return true;
  }

  document.addEventListener("ccr:composer-layout", () => {
    if (!document.hidden && isIgxChatRoomPage()) attachInlineIfPossible();
  });

  btnSettings.setAttribute("aria-expanded", "false");
  btnSettings.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleSettings();
  });

  btnRefresh.addEventListener("click", (event) => {
    event.stopPropagation();
    refreshAll({ manual: true });
  });

  document.addEventListener("pointerdown", (event) => {
    if (!settingsArea.classList.contains("open")) return;
    if (settingsArea.contains(event.target) || btnSettings.contains(event.target)) return;
    closeSettings();
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSettings();
  }, true);

  window.addEventListener("scroll", (event) => {
    if (settingsArea.contains(event.target)) return;
    closeSettings();
  }, { capture: true, passive: true });
  window.visualViewport?.addEventListener("resize", positionSettingsPopover, { passive: true });

  let resizeFrame = 0;
  window.addEventListener("resize", () => {
    if (!isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return;
    }
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      attachInlineIfPossible();
      positionSettingsPopover();
    });
  }, { passive: true });

  setInterval(() => {
    if (!document.hidden && isIgxChatRoomPage()) attachInlineIfPossible();
    else if (!isIgxChatRoomPage()) detachPopupOutsideChat();
  }, INLINE_RETRY_MS);

  try {
    [
      "igx_rs_popup_layout_v3",
      "igx_rs_popup_inline_v3",
      "igx_rs_popup_top_v3",
      "igx_rs_popup_right_v3",
    ].forEach(key => localStorage.removeItem(key));
  } catch {}

  if (isIgxChatRoomPage()) attachInlineIfPossible();
  else detachPopupOutsideChat();

  function applyTheme() {
    const isDark = document.body.getAttribute("data-theme") === "dark";
    popup.classList.toggle("igx-light", !isDark);
    settingsArea.classList.toggle("igx-light", !isDark);
  }

  applyTheme();

  /**
   * body data-theme만 아주 좁게 감시.
   * class/style/subtree 감시는 모바일에서 부담되므로 금지.
   */
  const themeObserver = new MutationObserver(() => applyTheme());
  themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });

  let lastRefreshKickAt = 0;

  function kickRefresh() {
    if (document.hidden || !isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return;
    }
    const now = Date.now();
    if (now - lastRefreshKickAt < 5000) return;
    lastRefreshKickAt = now;
    refreshAll();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    handleIgxRouteMaybeChanged("visible");
  });

  window.addEventListener("online", kickRefresh, { passive: true });

  setInterval(() => {
    if (!document.hidden && isIgxChatRoomPage()) refreshAll();
    else if (!isIgxChatRoomPage()) detachPopupOutsideChat();
  }, POLL_MS);

  installIgxRouteWatcher();

  // 채팅방에서 입력창 인라인을 찾은 뒤 모델 목록과 실시간 수치를 갱신한다.
  setTimeout(async () => {
    if (!isIgxChatRoomPage()) {
      detachPopupOutsideChat();
      return;
    }
    await discoverModels(initialCache);
    refreshAll();
  }, 800);
  }


  // =====================================================================
  // 맥 스타일 (크랙 RP 도우미 · NAI 오토세이버와 같은 규칙: macOS 시스템 설정 모양)
  // 화면 밝기는 크랙의 body[data-theme]를 따라 html.ccu-dark 로 바꿉니다.
  // =====================================================================
  function syncTheme() {
    const t = document.body.getAttribute("data-theme");
    document.documentElement.classList.toggle("ccu-dark", t ? t === "dark" : isDarkPage());
  }
  syncTheme();
  new MutationObserver(syncTheme).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });

  const MAC_CSS = `
    .ccu-mac, #igx-live-settings {
      --f: "Pretendard", "Apple SD Gothic Neo", -apple-system, BlinkMacSystemFont, "Malgun Gothic", "Segoe UI", "Noto Sans KR", sans-serif;
      --sheet: #FFFFFF; --card: #F5F5F7; --line: rgba(0,0,0,.1); --line2: rgba(0,0,0,.08);
      --fg: #1D1D1F; --fg2: #6E6E73; --muted: #6E6E73;
      --accent: #007AFF; --accent-soft: rgba(0,122,255,.08);
      --push: #FFFFFF; --pushedge: rgba(0,0,0,.18); --fbg: #FFFFFF; --fedge: rgba(0,0,0,.24); --cb: rgba(0,0,0,.32);
      --swoff: rgba(0,0,0,.14); --track: rgba(0,0,0,.1); --hover: rgba(0,0,0,.04);
      --pop: rgba(246,246,248,.94); --edge: rgba(0,0,0,.22);
      --shell: 0 0 0 .5px rgba(0,0,0,.18), 0 18px 50px rgba(0,0,0,.2);
      color-scheme: light;
    }
    html.ccu-dark .ccu-mac, html.ccu-dark #igx-live-settings {
      --sheet: #1E1E1E; --card: #2A2A2C; --line: rgba(255,255,255,.09); --line2: rgba(255,255,255,.07);
      --fg: #F2F2F2; --fg2: #A1A1A6; --muted: #98989D;
      --accent: #0A84FF; --accent-soft: rgba(10,132,255,.16);
      --push: #5B5B5F; --pushedge: rgba(255,255,255,.06); --fbg: #1C1C1E; --fedge: rgba(255,255,255,.2); --cb: rgba(255,255,255,.34);
      --swoff: rgba(255,255,255,.18); --track: rgba(255,255,255,.15); --hover: rgba(255,255,255,.06);
      --pop: rgba(40,40,42,.94); --edge: rgba(255,255,255,.16);
      --shell: 0 0 0 .5px rgba(0,0,0,.7), 0 18px 50px rgba(0,0,0,.55);
      color-scheme: dark;
    }

    /* ── 설정 창: 맥 창 (신호등 + 가운데 제목) ── */
    #crack-easyread-panel { position: fixed; top: 72px; right: 20px; z-index: 2147483000; width: 360px;
      max-height: calc(100vh - 96px); display: flex; flex-direction: column; overflow: hidden;
      background: var(--sheet); color: var(--fg); border-radius: 12px; box-shadow: var(--shell);
      font: 13px/1.4 var(--f); letter-spacing: -.005em; -webkit-font-smoothing: antialiased; }
    #crack-easyread-panel * { box-sizing: border-box; font-family: var(--f) !important; }
    #crack-easyread-panel .tb { position: relative; flex: none; height: 38px; display: flex; align-items: center;
      padding: 0 12px; border-bottom: .5px solid var(--line); cursor: grab; user-select: none; touch-action: none; }
    #crack-easyread-panel .tb.dragging { cursor: grabbing; }
    #crack-easyread-panel .lights { display: flex; gap: 8px; }
    #crack-easyread-panel .light { width: 12px; height: 12px; padding: 0; border: 0; border-radius: 50%;
      box-shadow: inset 0 0 0 .5px rgba(0,0,0,.2); cursor: default; }
    #crack-easyread-panel .light.r { background: #FF5F57; cursor: pointer; }
    #crack-easyread-panel .light.r:hover { filter: brightness(.88); }
    #crack-easyread-panel .light.y { background: #FEBC2E; }
    #crack-easyread-panel .light.g { background: #28C840; }
    #crack-easyread-panel .ttl { position: absolute; left: 70px; right: 70px; text-align: center; font-size: 13px;
      font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
    #crack-easyread-panel .body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 16px 16px 6px; }

    /* 그룹 · 줄 (시스템 설정 규칙) */
    #crack-easyread-panel .sec { display: flex; align-items: center; gap: 6px; margin: 0 2px 8px; font-size: 13px; font-weight: 700; }
    #crack-easyread-panel .grp { margin: 0 0 18px; border-radius: 10px; background: var(--card); overflow: hidden; }
    #crack-easyread-panel .row { position: relative; display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 7px 12px; }
    #crack-easyread-panel .grp > * + .row::before { content: ""; position: absolute; left: 12px; right: 0; top: 0; height: .5px; background: var(--line2); }
    #crack-easyread-panel .rm { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    #crack-easyread-panel .t { font-size: 13px; line-height: 1.4; }
    #crack-easyread-panel .sub { font-size: 11.5px; line-height: 1.45; color: var(--muted); }
    #crack-easyread-panel .val { flex: none; min-width: 42px; text-align: right; font-size: 12.5px; color: var(--fg2); font-variant-numeric: tabular-nums; }
    #crack-easyread-panel .row.is-off .t, #crack-easyread-panel .row.is-off .sub, #crack-easyread-panel .row.is-off .val { opacity: .45; }
    #crack-easyread-panel .row.is-off :is(input, select, button) { pointer-events: none; }

    /* 스위치 */
    #crack-easyread-panel .sw { position: relative; flex: none; width: 32px; height: 19px; padding: 0; border: 0;
      border-radius: 10px; background: var(--swoff); cursor: pointer; transition: background .2s; }
    #crack-easyread-panel .sw > span { position: absolute; top: 2px; left: 2px; width: 15px; height: 15px; border-radius: 50%;
      background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.3); transition: transform .2s ease; }
    #crack-easyread-panel .sw[aria-checked="true"] { background: var(--accent); }
    #crack-easyread-panel .sw[aria-checked="true"] > span { transform: translateX(13px); }

    /* 슬라이더 */
    #crack-easyread-panel input[type=range] { flex: 0 0 120px; width: 120px; height: 20px; margin: 0; background: transparent;
      -webkit-appearance: none; appearance: none; cursor: pointer; }
    #crack-easyread-panel input[type=range]::-webkit-slider-runnable-track { height: 4px; border-radius: 2px;
      background: linear-gradient(var(--accent), var(--accent)) 0 / var(--p, 50%) 100% no-repeat, var(--track); }
    #crack-easyread-panel input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -7px;
      border-radius: 50%; background: #fff; box-shadow: 0 0 0 .5px rgba(0,0,0,.12), 0 1px 3px rgba(0,0,0,.35); }
    #crack-easyread-panel input[type=range]::-moz-range-track { height: 4px; border-radius: 2px; background: var(--track); }
    #crack-easyread-panel input[type=range]::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--accent); }
    #crack-easyread-panel input[type=range]::-moz-range-thumb { width: 18px; height: 18px; border: 0; border-radius: 50%; background: #fff;
      box-shadow: 0 0 0 .5px rgba(0,0,0,.12), 0 1px 3px rgba(0,0,0,.35); }

    /* 팝업 버튼 · 입력칸 · 푸시 버튼 */
    #crack-easyread-panel select { flex: 0 1 170px; min-width: 0; height: 24px; padding: 0 24px 0 9px; border: 0; border-radius: 6px;
      background: var(--push) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect x='1' y='1' width='14' height='14' rx='4' fill='%23007AFF'/%3E%3Cpath d='M5.5 6.6 8 4.3l2.5 2.3M5.5 9.4 8 11.7l2.5-2.3' fill='none' stroke='%23fff' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 4px center;
      color: var(--fg); font-size: 13px; -webkit-appearance: none; appearance: none; cursor: pointer;
      box-shadow: 0 0 0 .5px var(--pushedge), 0 .5px 1.5px rgba(0,0,0,.14); }
    #crack-easyread-panel select option { background: var(--sheet); color: var(--fg); }
    #crack-easyread-panel input[type=text] { flex: 1 1 auto; min-width: 0; height: 24px; padding: 3px 8px; border: 0; border-radius: 5px;
      background: var(--fbg); color: var(--fg); font-size: 13px; box-shadow: 0 0 0 .5px var(--fedge), inset 0 .5px 1px rgba(0,0,0,.06); }
    #crack-easyread-panel :is(input, select, button):focus-visible { outline: none;
      box-shadow: 0 0 0 .5px var(--accent), 0 0 0 3.5px color-mix(in srgb, var(--accent) 38%, transparent) !important; }
    #crack-easyread-panel .pv { padding: 10px 12px; font-size: 15px; line-height: 1.6; color: var(--fg); }
    #crack-easyread-panel .foot { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 16px 14px; }
    #crack-easyread-panel .push { height: 24px; padding: 3px 14px; border: 0; border-radius: 6px; background: var(--push); color: var(--fg);
      font-size: 13px; cursor: pointer; box-shadow: 0 0 0 .5px var(--pushedge), 0 .5px 1.5px rgba(0,0,0,.14); }
    #crack-easyread-panel .push:hover { filter: brightness(1.05); }
    #crack-easyread-panel .row .push { flex: none; padding: 3px 12px; }
    #crack-easyread-panel .ver { font-size: 11px; color: var(--muted); }
    @keyframes ccu-win-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } to { opacity: 1; transform: none; } }
    @media (prefers-reduced-motion: no-preference) { #crack-easyread-panel { animation: ccu-win-in .16s ease-out both; } }

    /* ── 모델 상태바의 표시 설정: 맥 팝오버 ── */
    #igx-live-settings { padding: 14px !important; border: 0 !important; border-radius: 10px !important;
      background: var(--pop) !important; color: var(--fg) !important; font-family: var(--f) !important;
      -webkit-backdrop-filter: blur(24px) saturate(1.6) !important; backdrop-filter: blur(24px) saturate(1.6) !important;
      box-shadow: 0 0 0 .5px var(--edge), 0 14px 34px -8px rgba(0,0,0,.35) !important; }
    #igx-live-settings * { font-family: var(--f) !important; }
    #igx-live-settings .igx-settings-title { font-size: 13px !important; font-weight: 700 !important; color: var(--fg) !important; margin: 0 0 2px !important; }
    #igx-live-settings .igx-settings-desc { font-size: 11.5px !important; color: var(--muted) !important; margin: 0 0 10px !important; }
    #igx-live-settings .igx-settings-divider { height: 0 !important; margin: 4px 0 !important; background: none !important; }
    #igx-live-settings .igx-set-row { min-height: 26px !important; padding: 3px 0 !important; border-bottom: 0 !important; font-size: 12.5px !important; color: var(--fg) !important; }
    #igx-live-settings > .igx-set-row { padding: 7px 12px !important; border-radius: 10px; background: var(--card); margin-bottom: 12px; }
    #igx-live-settings .igx-model-grid { gap: 10px !important; }
    #igx-live-settings .igx-model-group { padding: 6px 12px 6px !important; border: 0 !important; border-radius: 10px !important; background: var(--card) !important; }
    #igx-live-settings .igx-model-group-title { padding: 2px 0 6px !important; margin: 0 0 2px !important; border-bottom: .5px solid var(--line2) !important;
      font-size: 12.5px !important; font-weight: 700 !important; letter-spacing: 0 !important; color: var(--fg) !important; }
    #igx-live-settings :is(.igx-set-chk, .igx-group-chk) { -webkit-appearance: none; appearance: none; position: relative; width: 14px !important; height: 14px !important;
      margin: 0 !important; border-radius: 3.5px; background: var(--fbg); box-shadow: 0 0 0 .5px var(--cb); cursor: pointer; }
    #igx-live-settings :is(.igx-set-chk, .igx-group-chk):checked { background: var(--accent); box-shadow: none; }
    #igx-live-settings :is(.igx-set-chk, .igx-group-chk):checked::after { content: ""; position: absolute; top: 2px; left: 4.6px; width: 3.4px; height: 7px;
      border: solid #fff; border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
    #igx-live-settings :is(.igx-set-chk, .igx-group-chk):indeterminate { background: var(--accent); box-shadow: none; }
    #igx-live-settings :is(.igx-set-chk, .igx-group-chk):indeterminate::after { content: ""; position: absolute; top: 6.2px; left: 3px; width: 8px; height: 1.8px; background: #fff; border-radius: 1px; }
  `;
  const macStyle = document.createElement("style");
  macStyle.id = "ccu-mac-style";
  macStyle.dataset.ccu = "1";
  macStyle.textContent = MAC_CSS;
  (document.head || document.documentElement).appendChild(macStyle);

  // =====================================================================
  // 설정 창 (Tampermonkey 메뉴 → "설정 열기")
  // =====================================================================
  let panel = null;

  const sw = (k) => `<button type="button" class="sw" role="switch" data-k="${k}" aria-checked="false"><span></span></button>`;
  const csw = (k) => `<button type="button" class="sw" role="switch" data-k="${k}" data-clock="1" aria-checked="false"><span></span></button>`;

  function openPanel() {
    if (panel) {
      panel.remove();
      panel = null;
      return;
    }
    panel = document.createElement("div");
    panel.id = "crack-easyread-panel";
    panel.className = "ccu-mac";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", APP_NAME + " 설정");
    const fontOptions = FONTS.map((f) => `<option value="${f.key}">${f.label}</option>`).join("");
    panel.innerHTML = `
      <div class="tb">
        <div class="lights"><button type="button" class="light r" data-k="close" title="닫기" aria-label="닫기"></button><span class="light y"></span><span class="light g"></span></div>
        <div class="ttl">${APP_NAME}</div>
      </div>
      <div class="body">
        <div class="sec">읽기 편하게</div>
        <div class="grp" data-group="reader">
          <div class="row"><div class="rm"><span class="t">읽기 편하게 켜기</span><span class="sub">글자 크기 · 글꼴 · 대사 강조</span></div>${sw("readerOn")}</div>
          <div class="row" data-dep="readerOn"><div class="rm"><span class="t">글자 크기</span></div>
            <input type="range" data-k="size" min="14" max="30" step="1"><span class="val" data-v="size"></span></div>
          <div class="row" data-dep="readerOn"><div class="rm"><span class="t">줄 간격</span></div>
            <input type="range" data-k="lineHeight" min="1.4" max="2.2" step="0.05"><span class="val" data-v="lineHeight"></span></div>
          <div class="row" data-dep="readerOn"><div class="rm"><span class="t">글꼴</span></div><select data-k="font">${fontOptions}</select></div>
          <div class="row" data-dep="readerOn" data-show="custom"><div class="rm"><span class="t">글꼴 이름</span></div>
            <input type="text" data-k="customFont" placeholder="예: 나눔스퀘어" spellcheck="false"></div>
          <div class="row" data-dep="readerOn"><div class="rm"><span class="t">크랙 화면 전체에 적용</span><span class="sub">끄면 채팅 본문에만 적용돼요</span></div>${sw("fontEverywhere")}</div>
          <div class="row" data-dep="readerOn"><div class="pv" data-pv>“이렇게 보여요.” 그는 창밖을 바라봤다.</div></div>
          <div class="row" data-dep="readerOn"><div class="rm"><span class="t">"대사" 강조</span></div>${sw("highlight")}</div>
          <div class="row" data-dep="highlight"><div class="rm"><span class="t">강조 진하기</span></div>
            <input type="range" data-k="strength" min="5" max="35" step="1"><span class="val" data-v="strength"></span></div>
        </div>

        <div class="sec">채팅 화면</div>
        <div class="grp">
          <div class="row"><div class="rm"><span class="t">답변별 크래커</span><span class="sub">답변 아래에 그 답변에 쓴 크래커 수를 보여줘요</span></div>${sw("costOn")}</div>
          <div class="row"><div class="rm"><span class="t">글자수</span><span class="sub">메시지 아래에 「1,400자」처럼 보여줘요</span></div>${csw("showChars")}</div>
          <div class="row"><div class="rm"><span class="t">생성 시각</span><span class="sub">메시지가 만들어진 날짜와 시각</span></div>${csw("showTime")}</div>
          <div class="row"><div class="rm"><span class="t">모델 상태바</span><span class="sub">입력창 위에 모델별 점수 · 응답 시간. 보일 모델은 상태바 톱니에서 골라요</span></div>${sw("statusOn")}</div>
        </div>

        <div class="sec">저장 · 편집</div>
        <div class="grp">
          <div class="row"><div class="rm"><span class="t">로그 저장</span><span class="sub">대화를 TXT · HTML · MD · JSON 파일로. 채팅방 오른쪽 패널에도 있어요</span></div><button type="button" class="push" data-k="transcript">열기…</button></div>
          <div class="row"><div class="rm"><span class="t">대화 캡처</span><span class="sub">고른 메시지를 화면에 보이는 그대로 이미지로 저장하거나 복사해요</span></div><button type="button" class="push" data-k="capture">시작</button></div>
          <div class="row"><div class="rm"><span class="t">수정창 붙여넣기 줄바꿈 보존</span><span class="sub">메시지 수정창에 여러 줄을 붙여 넣어도 빈 줄이 끼지 않게 해요</span></div>${sw("linefixOn")}</div>
        </div>
      </div>
      <div class="foot"><button type="button" class="push" data-k="reset">읽기 설정 기본값으로</button><span class="ver">v${APP_VERSION}</span></div>
    `;
    panel.addEventListener("input", (e) => {
      const k = e.target.dataset.k;
      if (k === "size" || k === "lineHeight" || k === "strength") save({ [k]: Number(e.target.value) });
      else if (k === "font" || k === "customFont") save({ [k]: e.target.value });
      renderPanel();
    });
    panel.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-k]");
      if (!btn) return;
      const k = btn.dataset.k;
      if (k === "close") { openPanel(); return; }
      if (btn.dataset.clock) { if (clockApi.set) clockApi.set(k, !clockApi.get(k)); renderPanel(); return; }
      if (btn.classList.contains("sw")) { save({ [k]: !settings[k] }); renderPanel(); return; }
      if (k === "transcript") { openPanel(); openTranscript(); return; }
      if (k === "capture") { openPanel(); openCapture(); return; }
      if (k === "reset") {
        save({ size: DEFAULTS.size, lineHeight: DEFAULTS.lineHeight, highlight: DEFAULTS.highlight, strength: DEFAULTS.strength,
          font: DEFAULTS.font, customFont: DEFAULTS.customFont, fontEverywhere: DEFAULTS.fontEverywhere });
        renderPanel();
      }
    });

    // 제목 줄을 잡고 옮기기
    const tb = panel.querySelector(".tb");
    tb.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      const r = panel.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      tb.setPointerCapture(e.pointerId);
      tb.classList.add("dragging");
      const move = (ev) => {
        const x = Math.max(0, Math.min(window.innerWidth - r.width, ev.clientX - dx));
        const y = Math.max(0, Math.min(window.innerHeight - 40, ev.clientY - dy));
        Object.assign(panel.style, { left: x + "px", top: y + "px", right: "auto" });
      };
      const up = () => { tb.classList.remove("dragging"); tb.removeEventListener("pointermove", move); tb.removeEventListener("pointerup", up); };
      tb.addEventListener("pointermove", move);
      tb.addEventListener("pointerup", up);
    });

    document.body.appendChild(panel);
    renderPanel();
  }

  function renderPanel() {
    if (!panel) return;
    const q = (s) => panel.querySelector(s);
    panel.querySelectorAll(".sw").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.clock ? !!(clockApi.get && clockApi.get(b.dataset.k)) : !!settings[b.dataset.k])));
    for (const k of ["size", "lineHeight", "strength"]) {
      const el = q(`[data-k="${k}"]`);
      el.value = settings[k];
      const p = ((Number(el.value) - Number(el.min)) / (Number(el.max) - Number(el.min))) * 100;
      el.style.setProperty("--p", p + "%");
    }
    q('[data-k="font"]').value = settings.font;
    const custom = q('[data-k="customFont"]');
    if (document.activeElement !== custom) custom.value = settings.customFont;
    q('[data-show="custom"]').style.display = settings.font === "custom" ? "" : "none";
    q('[data-v="size"]').textContent = settings.size + "px";
    q('[data-v="lineHeight"]').textContent = Number(settings.lineHeight).toFixed(2);
    q('[data-v="strength"]').textContent = settings.strength + "%";
    panel.querySelectorAll("[data-dep]").forEach((row) => {
      const dep = row.dataset.dep;
      const on = dep === "highlight" ? settings.readerOn && settings.highlight : !!settings[dep];
      row.classList.toggle("is-off", !on);
    });
    q("[data-pv]").style.fontFamily = fontFamily() || "";
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel) openPanel();
  });

  function openTranscript() {
    if (transcriptApi.open) transcriptApi.open();
    else alert(APP_NAME + ": 로그 저장을 아직 불러오지 못했어요. 페이지를 새로 고친 뒤 다시 눌러 주세요.");
  }
  function openCapture() {
    if (captureApi.start) captureApi.start();
    else alert(APP_NAME + ": 대화 캡처를 아직 불러오지 못했어요. 페이지를 새로 고친 뒤 다시 눌러 주세요.");
  }

  GM_registerMenuCommand("설정 열기", openPanel);
  GM_registerMenuCommand("로그 저장", openTranscript);
  GM_registerMenuCommand("대화 캡처", openCapture);
  GM_registerMenuCommand("글자 크게 (+1)", () => { save({ size: Math.min(30, settings.size + 1) }); renderPanel(); });
  GM_registerMenuCommand("글자 작게 (−1)", () => { save({ size: Math.max(14, settings.size - 1) }); renderPanel(); });
  GM_registerMenuCommand("대사 강조 켜기/끄기", () => { save({ highlight: !settings.highlight }); renderPanel(); });

  // =====================================================================
  // 시작
  // =====================================================================
  setRootFlag("ccu-cost-off", !settings.costOn);
  setRootFlag("ccu-rs-off", !settings.statusOn);

  try { startAnswerCost(); } catch (e) { console.error("[" + APP_NAME + "] 답변별 크래커 시작 실패:", e); }
  try { startClock(); } catch (e) { console.error("[" + APP_NAME + "] 글자수·생성 시각 시작 실패:", e); }
  try { startLinefix(); } catch (e) { console.error("[" + APP_NAME + "] 줄바꿈 보존 시작 실패:", e); }
  try { startCapture(); } catch (e) { console.error("[" + APP_NAME + "] 대화 캡처 시작 실패:", e); }
  // 채팅방 오른쪽 패널의 「로그 저장」 바로 아래에 같은 모양으로 「대화 캡처」 줄을 넣습니다.
  transcriptApi.extraRow = (wrap, row, inner) => {
    const w = wrap.cloneNode(false);
    w.removeAttribute("data-crack-transcript");
    w.setAttribute("data-ccu-capture-row", "");
    const r = row.cloneNode(false);
    const i = inner.cloneNode(true);
    const label = i.querySelector("span");
    if (label) label.textContent = "대화 캡처";
    const svg = i.querySelector("svg");
    if (svg) svg.innerHTML = '<path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/>';
    r.appendChild(i);
    r.addEventListener("click", (e) => { e.stopPropagation(); openCapture(); });
    r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); openCapture(); } });
    w.appendChild(r);
    return w;
  };
  try { startTranscript(); } catch (e) { console.error("[" + APP_NAME + "] 로그 저장 시작 실패:", e); }

  // 예전 "라디오존데" 스크립트가 아직 켜져 있으면 상태바가 두 개 생기므로 이쪽은 시작하지 않습니다.
  // (입력창 겹침 고침은 CSS라서 예전 스크립트의 상태바에도 적용됩니다.)
  function oldRadiosondeRunning() {
    return Array.from(document.querySelectorAll("style")).some((s) => !s.dataset.ccu && s.textContent.includes("#igx-live-popup,"));
  }
  const rsFixStyle = document.createElement("style");
  rsFixStyle.dataset.ccu = "1";
  rsFixStyle.textContent = `
    html:not(.ccu-rs-off) .igx-inline-overlay-host .tiptap.ProseMirror,
    html:not(.ccu-rs-off) .igx-inline-overlay-host textarea { padding-top: 30px !important; }
    html.ccu-rs-off #igx-live-popup, html.ccu-rs-off #igx-live-settings { display: none !important; }
  `;
  (document.head || document.documentElement).appendChild(rsFixStyle);
  let statusStarted = false;
  let oldRadiosonde = null;
  function maybeStartStatus() {
    if (!settings.statusOn || statusStarted) return;
    if (oldRadiosonde === null) oldRadiosonde = oldRadiosondeRunning();
    if (oldRadiosonde) {
      console.info("[" + APP_NAME + "] 예전 라디오존데 스크립트가 켜져 있어 모델 상태바는 그쪽 것을 씁니다. Tampermonkey에서 예전 것을 끄면 이 스크립트가 맡아요.");
      return;
    }
    statusStarted = true;
    try { startRadiosonde(); } catch (e) { console.error("[" + APP_NAME + "] 모델 상태바 시작 실패:", e); }
  }
  onSettings((patch) => {
    if ("statusOn" in patch) {
      setRootFlag("ccu-rs-off", !settings.statusOn);
      maybeStartStatus();
    }
  });
  maybeStartStatus();
})();
