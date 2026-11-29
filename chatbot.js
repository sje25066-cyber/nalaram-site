/* =========================================================
   날아람 사이트 챗봇
   ---------------------------------------------------------
   답변은 /api/chat (Vercel 서버 함수 → OpenRouter DeepSeek V4 Flash)에서 받고,
   실패하면 키워드 기반 규칙 답변으로 대체합니다. 둘 다 script.js의 SITE 값을 씁니다.

   ▶ AI API 키는 절대 이 파일(브라우저)에 넣지 마세요. 누구나 볼 수 있습니다.
     키는 .env(로컬) / Vercel 환경변수(배포)에만 두고, api/chat.js가 읽습니다.
   ▶ SITE에 없는 가격·일정·성과는 답변에서도 지어내지 않습니다.
   ========================================================= */
(function () {
  "use strict";

  const S = typeof SITE !== "undefined" ? SITE : {};
  const site = window.NalaramSite || {};
  const filled = (v) => typeof v === "string" && v.trim() !== "";

  /* ---------- 답변 엔진 ----------
     1) /api/chat (Vercel 서버 함수 → OpenRouter DeepSeek V4 Flash)로 AI 답변을 요청
     2) 실패하면(키 없음, file:// 로 열기, 네트워크 오류 등) 규칙 기반 답변으로 대체
     버튼 링크는 규칙 기반 분류 결과를 그대로 붙입니다. */
  const AI_ENDPOINT = "api/chat";
  const AI_TIMEOUT = 20000;

  async function getAnswer(question, history) {
    const rules = answerByRules(question);
    if (location.protocol === "file:") return rules;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_TIMEOUT);
    try {
      const r = await fetch(AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: history || [], context: buildContext() }),
        signal: controller.signal,
      });
      if (!r.ok) throw new Error("status " + r.status);
      const data = await r.json();
      const paragraphs = tidy(data && data.text);
      if (!paragraphs.length) throw new Error("empty");
      return { text: paragraphs, links: rules.links, intent: "ai" };
    } catch (e) {
      return rules;
    } finally {
      clearTimeout(timer);
    }
  }

  // AI가 마크다운을 섞어 보내도 화면에는 일반 문장으로
  function tidy(text) {
    if (typeof text !== "string") return [];
    return text
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .split(/\n+/)
      .map((l) => l.replace(/^#{1,6}\s*/, "").replace(/^\s*[-*]\s+/, "· ").trim())
      .filter(Boolean)
      .slice(0, 12);
  }

  // SITE에서 AI에게 넘길 사이트 정보 요약 (없는 값은 '미공개'로 명시)
  function buildContext() {
    const c = S.consulting || {};
    const v = (x) => (filled(x) ? x.trim() : "미공개");
    const roles = ((S.about && S.about.timeline) || []).filter((t) => t && filled(t.role));
    const views = ((S.about && S.about.perspectives) || []).filter((p) => p && filled(p.title));
    const realReviews = (S.reviews || []).filter((r) => r && !r.sample && (filled(r.quote) || filled(r.before)));
    const products = (S.products || []).filter((p) => p && filled(p.title));
    const channels = liveChannels();
    const contact = S.contact || {};

    return [
      "## 날아람",
      "직접 SNS 채널을 운영하고 브랜드 콘텐츠를 만드는 한국의 프리랜서 마케터이자 크리에이터.",
      roles.length ? "이력: " + roles.map((t) => (t.now ? `현재 ${t.role}` : t.role)).join(" → ") : "",
      views.length ? "콘텐츠를 보는 관점: " + views.map((p) => p.title).join(" / ") : "",
      "",
      "## 1:1 컨설팅",
      "지금 올리고 있는 콘텐츠를 함께 보고, 다음에 무엇을 만들고 어떻게 문의로 연결할지 구체적으로 정리하는 상담.",
      "추천 대상: 콘텐츠는 올리는데 문의·신청으로 이어지지 않는 1인 사업자·프리랜서 / 무엇을 올릴지 막혀 발행이 밀리는 사람 / 서비스를 콘텐츠로 어떻게 보여줄지 모르는 사람",
      "진행: 신청 → 사전 확인(채널·콘텐츠 미리 검토) → 1:1 상담 → 실행 정리",
      "함께 보는 범위: 채널·프로필 점검 / 콘텐츠 주제와 다음 기획 / 프로필 링크·캡션·고정 게시물에서 신청까지의 문의 동선",
      `가격: ${v(c.price)} / 진행 시간: ${v(c.duration)} / 진행 방식: ${v(c.format)} / 일정: ${v(c.schedule)}`,
      "",
      "## 후기",
      realReviews.length
        ? realReviews.map((r) => `· ${[r.before && "처음 고민: " + r.before, r.changed && "바꾼 것: " + r.changed, r.result && "변화: " + r.result, r.quote && "후기: " + r.quote].filter(Boolean).join(" / ")}`).join("\n")
        : "공개된 실제 후기는 아직 없음 (사이트의 후기 카드는 형식을 보여주는 예시).",
      "",
      "## 강의·전자책",
      products.length
        ? products.map((p) => `· [${p.type || "상품"}] ${p.title}${p.sample ? " (예시·준비 중)" : ""}${filled(p.desc) ? " — " + p.desc : ""}${filled(p.meta) ? " (" + p.meta + ")" : ""}`).join("\n")
        : "아직 없음 (준비 중).",
      "",
      "## 운영 채널",
      channels.length ? channels.map((ch) => `· ${ch.name}${filled(ch.handle) ? " " + ch.handle : ""}`).join("\n") : "아직 공개된 링크 없음.",
      "유튜브·스레드·블로그 등 위 목록에 없는 채널은 아직 사이트에 연결되지 않음.",
      "",
      "## 문의",
      "1:1 컨설팅 신청 / 브랜드 광고·협업 문의 / 강의·출강 문의를 받음.",
      `이메일: ${filled(contact.email) ? contact.email.trim() : "미공개"}`,
    ].filter((l) => l !== null && l !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
  }

  /* ---------- 링크 도우미 ---------- */
  function actionLink(kind, label) {
    const url = site.actionUrl ? site.actionUrl(kind) : "";
    return url ? { label, href: url } : null;
  }
  function sectionLink(id, label) {
    const el = document.getElementById(id);
    return el && !el.hidden ? { label, href: "#" + id } : null;
  }
  function emailLink() {
    const email = S.contact && S.contact.email;
    return site.isEmail && site.isEmail(email) ? { label: "이메일 보내기", href: "mailto:" + email.trim() } : null;
  }
  const liveChannels = () => (S.channels || []).filter((c) => c && site.isWebUrl && site.isWebUrl(c.url));

  /* ---------- 주제(의도)별 키워드와 답변 ---------- */
  // weight가 높을수록 우선. 띄어쓰기를 지운 질문에서 키워드를 찾습니다.
  const INTENTS = [
    {
      id: "price", weight: 3,
      keywords: ["가격", "비용", "얼마", "금액", "요금", "유료", "무료", "할인"],
      answer() {
        const price = S.consulting && S.consulting.price;
        return {
          text: filled(price)
            ? [`1:1 컨설팅 가격: ${price.trim()}`, "자세한 조건은 신청하실 때 함께 안내해 드려요."]
            : ["컨설팅 가격은 아직 사이트에 공개되지 않았어요.", "문의 주시면 날아람이 직접 안내해 드려요."],
          links: [actionLink("consulting", "컨설팅 문의하기")],
        };
      },
    },
    {
      id: "detail", weight: 2.5,
      keywords: ["시간", "몇분", "온라인", "오프라인", "대면", "비대면", "일정", "언제", "예약", "줌", "zoom", "방식"],
      answer() {
        const c = S.consulting || {};
        const lines = [
          filled(c.duration) && `진행 시간: ${c.duration.trim()}`,
          filled(c.format) && `진행 방식: ${c.format.trim()}`,
          filled(c.schedule) && `일정: ${c.schedule.trim()}`,
        ].filter(Boolean);
        return {
          text: lines.length
            ? ["지금 안내된 내용은 이래요.", ...lines]
            : ["진행 시간이나 방식, 일정은 아직 사이트에 정리되지 않았어요.", "신청하실 때 편한 일정과 함께 물어봐 주세요."],
          links: [actionLink("consulting", "컨설팅 문의하기")],
        };
      },
    },
    {
      id: "collab", weight: 3,
      keywords: ["협업", "광고", "제휴", "협찬", "콜라보", "브랜드", "체험단", "섭외"],
      answer: () => ({
        text: ["브랜드 광고나 콘텐츠 제작 협업은 협업 문의로 보내주세요.", "브랜드 소개와 원하는 방향을 함께 적어주시면 확인이 빨라요."],
        links: [actionLink("collab", "협업 문의하기"), sectionLink("contact", "문의 섹션 보기")],
      }),
    },
    {
      id: "lecture", weight: 3,
      keywords: ["출강", "강연", "특강", "기업강의", "기관", "세미나", "워크숍", "워크샵"],
      answer: () => ({
        text: ["기관, 기업, 모임 강의나 출강 요청은 강의·출강 문의로 받고 있어요.", "희망 날짜, 인원, 원하는 주제를 같이 적어주세요."],
        links: [actionLink("lecture", "강의·출강 문의하기")],
      }),
    },
    {
      id: "reviews", weight: 2.5,
      keywords: ["후기", "리뷰", "효과", "결과", "변화", "사례", "좋아졌"],
      answer() {
        const real = (S.reviews || []).filter((r) => r && !r.sample && (filled(r.quote) || filled(r.before)));
        return {
          text: real.length
            ? ["상담을 받은 분들의 처음 고민, 함께 바꾼 것, 실제로 확인된 변화를 후기 섹션에 모아두었어요."]
            : ["실제 상담 후기는 지금 정리하고 있어요.", "후기 섹션에 보이는 카드는 어떤 형식으로 소개될지 보여주는 예시예요."],
          links: [sectionLink("reviews", "후기 섹션 보기")],
        };
      },
    },
    {
      id: "products", weight: 2,
      keywords: ["강의", "전자책", "클래스", "책", "vod", "교육", "배우고", "독학", "혼자"],
      answer() {
        const ready = (S.products || []).filter((p) => p && !p.sample && filled(p.title) && site.isWebUrl && site.isWebUrl(p.url));
        const links = ready.slice(0, 3).map((p) => ({ label: p.title, href: p.url.trim() }));
        return {
          text: ready.length
            ? ["지금 신청하거나 구매할 수 있는 강의와 전자책이에요."]
            : ["강의와 전자책은 지금 준비 중이에요.", "준비되면 이 사이트의 강의·전자책 섹션에 올라와요."],
          links: [...links, sectionLink("products", "강의·전자책 섹션 보기"), actionLink("lecture", "기관·기업 출강 문의")],
        };
      },
    },
    {
      id: "target", weight: 2.5,
      keywords: ["대상", "초보", "추천", "나도", "저도", "받아도", "적합", "팔로워", "처음인데", "작은계정"],
      answer: () => ({
        text: [
          "이런 분께 특히 잘 맞아요.",
          "· 콘텐츠는 꾸준히 올리는데 문의나 신청으로 이어지지 않는 1인 사업자, 프리랜서",
          "· 매번 무엇을 올려야 할지 막혀서 발행이 자꾸 밀리는 분",
          "· 서비스는 있는데 콘텐츠로 어떻게 보여줘야 할지 모르겠는 분",
        ],
        links: [sectionLink("consulting", "컨설팅 자세히 보기")],
      }),
    },
    {
      id: "scope", weight: 2,
      keywords: ["범위", "뭘봐", "무엇을봐", "어떤도움", "도움", "봐주", "피드백", "점검", "뭐해줘", "뭘해줘"],
      answer: () => ({
        text: [
          "상담에서는 이런 걸 같이 봐요.",
          "· 채널·프로필: 처음 들어온 사람이 무엇을 하는 사람인지 바로 알 수 있는지",
          "· 콘텐츠 주제와 다음 기획: 반응이 온 콘텐츠를 기준으로 다음에 만들 것",
          "· 문의 동선: 프로필 링크, 캡션, 고정 게시물에서 신청까지의 흐름",
        ],
        links: [actionLink("consulting", "컨설팅 신청하기")],
      }),
    },
    {
      id: "consulting", weight: 2,
      keywords: ["컨설팅", "상담", "코칭", "진행", "과정", "절차", "신청", "1:1", "일대일"],
      answer: () => ({
        text: [
          "1:1 컨설팅은 지금 올리고 있는 콘텐츠를 같이 보면서, 다음에 무엇을 만들고 어떻게 문의로 연결할지 정리하는 상담이에요.",
          "신청 → 사전 확인 → 1:1 상담 → 실행 정리 순서로 진행돼요.",
        ],
        links: [actionLink("consulting", "컨설팅 신청하기"), sectionLink("consulting", "자세히 보기")],
      }),
    },
    {
      id: "channels", weight: 2,
      keywords: ["인스타", "유튜브", "채널", "블로그", "스레드", "sns", "계정", "팔로우", "instagram", "youtube"],
      answer(q) {
        const live = liveChannels();
        const text = live.length
          ? ["날아람이 직접 운영하는 채널이에요."]
          : ["운영 채널 링크는 아직 사이트에 연결되지 않았어요."];
        const asked = [["유튜브", "youtube"], ["블로그"], ["스레드", "threads"]]
          .find((keys) => keys.some((k) => q.includes(k)));
        if (asked) {
          const name = asked[0];
          const has = live.some((c) => c.name.includes(name) || (c.kind || "").toLowerCase().includes(asked[asked.length - 1]));
          if (!has) text.push(`${name} 링크는 아직 사이트에 연결되지 않았어요.`);
        }
        return {
          text,
          links: live.map((c) => ({ label: c.name + (filled(c.handle) ? " " + c.handle.trim() : ""), href: c.url.trim() })),
        };
      },
    },
    {
      id: "about", weight: 2,
      keywords: ["누구", "소개", "경력", "이력", "날아람", "어떤사람", "프로필", "경험"],
      answer() {
        const roles = ((S.about && S.about.timeline) || []).filter((t) => t && filled(t.role));
        const past = roles.filter((t) => !t.now).map((t) => t.role);
        const now = roles.find((t) => t.now);
        const text = ["날아람은 직접 SNS 채널을 운영하고 브랜드 콘텐츠를 만드는 프리랜서 마케터이자 크리에이터예요."];
        // 조사 오류를 피하려고 화살표 형식으로 표시
        if (past.length || now) text.push("걸어온 길: " + [...past, now ? `지금은 ${now.role}` : null].filter(Boolean).join(" → "));
        return { text, links: [sectionLink("about", "소개 섹션 보기")] };
      },
    },
    {
      id: "contact", weight: 1.5,
      keywords: ["연락", "이메일", "메일", "문의", "연락처", "전화", "dm"],
      answer() {
        const email = S.contact && S.contact.email;
        return {
          text: filled(email)
            ? [`이메일(${email.trim()})로 편하게 연락 주세요.`, "컨설팅, 협업, 출강 중 어떤 문의인지 제목에 적어주시면 좋아요."]
            : ["문의 섹션에서 내용에 맞는 곳으로 연락해 주세요."],
          links: [emailLink(), sectionLink("contact", "문의 섹션 보기")],
        };
      },
    },
    {
      id: "thanks", weight: 1.5,
      keywords: ["고마", "감사", "땡큐", "thank", "thx"],
      answer: () => ({ text: ["도움이 됐다니 다행이에요. 더 궁금한 게 있으면 언제든 물어보세요."] }),
    },
    {
      id: "greeting", weight: 1,
      keywords: ["안녕", "하이", "hello", "반가", "헬로"],
      answer: () => ({
        text: ["안녕하세요! 날아람 사이트 도우미예요.", "1:1 컨설팅, 강의·전자책, 협업처럼 궁금한 걸 편하게 물어보세요."],
      }),
    },
  ];

  function fallback() {
    return {
      text: ["그 질문에는 아직 답을 준비하지 못했어요.", "아래 자주 묻는 질문을 눌러보시거나, 날아람에게 직접 물어봐 주세요."],
      links: [emailLink(), sectionLink("contact", "문의 섹션 보기")],
    };
  }

  function answerByRules(question) {
    const q = String(question).toLowerCase();
    const compact = q.replace(/[\s.,!?~'"()·\-]+/g, "");
    let best = null;
    let bestScore = 0;
    for (const intent of INTENTS) {
      let score = 0;
      for (const k of intent.keywords) if (compact.includes(k)) score += intent.weight;
      if (score > bestScore) { best = intent; bestScore = score; }
    }
    const res = best ? best.answer(compact) : fallback();
    return { text: res.text || [], links: (res.links || []).filter(Boolean), intent: best ? best.id : "fallback" };
  }

  /* ---------- 자주 묻는 질문 버튼 ---------- */
  const QUICK = [
    "컨설팅은 어떻게 진행돼요?",
    "가격이 궁금해요",
    "저도 받아도 될까요?",
    "강의나 전자책 있나요?",
    "브랜드 협업 문의하고 싶어요",
    "운영 채널 알려주세요",
  ];

  /* ---------- UI ---------- */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else el.setAttribute(k, v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  const ICON_CHAT = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/></svg>';
  const ICON_SEND = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function build() {
    const launcher = h("button", {
      class: "chat-launcher", type: "button", id: "chatLauncher",
      "aria-expanded": "false", "aria-controls": "chatPanel",
    });
    launcher.innerHTML = ICON_CHAT; // 고정 아이콘 문자열만 사용
    launcher.append(h("span", null, "질문하기"));

    const log = h("div", { class: "chat-log", id: "chatLog", role: "log", "aria-live": "polite", "aria-relevant": "additions" });
    const quick = h("div", { class: "chat-quick", role: "group", "aria-label": "자주 묻는 질문" },
      QUICK.map((q) => h("button", { type: "button", class: "chat-chip" }, q)));
    const input = h("input", {
      class: "chat-input", id: "chatInput", type: "text", maxlength: "200",
      placeholder: "궁금한 점을 입력하세요", "aria-label": "질문 입력", autocomplete: "off", enterkeyhint: "send",
    });
    const send = h("button", { class: "chat-send", type: "submit", "aria-label": "보내기" });
    send.innerHTML = ICON_SEND;
    const form = h("form", { class: "chat-form" }, input, send);
    const close = h("button", { class: "chat-close", type: "button", "aria-label": "챗봇 닫기" }, "×");

    const panel = h("section", { class: "chat-panel", id: "chatPanel", role: "dialog", "aria-labelledby": "chatTitle", hidden: "" },
      h("header", { class: "chat-head" },
        h("div", null,
          h("p", { class: "chat-title", id: "chatTitle" }, h("span", { class: "dot", "aria-hidden": "true" }), "날아람에게 물어보기"),
          h("p", { class: "chat-sub" }, "AI 자동 답변이에요 · 정확한 안내는 문의로 받아요")
        ),
        close
      ),
      log, quick, form
    );

    document.body.append(launcher, panel);
    return { launcher, panel, log, quick, input, send, form, close };
  }

  function init() {
    const ui = build();
    let busy = false;
    let greeted = false;
    const history = []; // AI에 넘길 이전 대화 (최근 6개)
    const mobile = window.matchMedia("(max-width: 639px)");

    function scrollToEnd() { ui.log.scrollTop = ui.log.scrollHeight; }

    function addUser(text) {
      ui.log.append(h("div", { class: "chat-msg is-user" }, h("p", null, text)));
      scrollToEnd();
    }

    function addBot(res) {
      const msg = h("div", { class: "chat-msg is-bot" }, res.text.map((t) => h("p", null, t)));
      if (res.links && res.links.length) {
        const row = h("div", { class: "chat-links" });
        res.links.forEach((l) => {
          const a = h("a", { class: "chat-link", href: l.href }, l.label);
          if (/^https?:/i.test(l.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
          row.append(a);
        });
        msg.append(row);
      }
      ui.log.append(msg);
      scrollToEnd();
    }

    function showTyping() {
      const t = h("div", { class: "chat-msg is-bot is-typing", "aria-label": "답변 작성 중" }, h("span"), h("span"), h("span"));
      ui.log.append(t);
      scrollToEnd();
      return t;
    }

    async function ask(question) {
      const q = question.trim();
      if (!q || busy) return;
      busy = true;
      ui.input.value = "";
      ui.send.disabled = true;
      addUser(q);
      const typing = showTyping();
      try {
        const [res] = await Promise.all([
          getAnswer(q, history.slice(-6)),
          new Promise((r) => setTimeout(r, 450 + Math.min(q.length * 12, 450))),
        ]);
        typing.remove();
        addBot(res);
        history.push({ role: "user", content: q }, { role: "assistant", content: res.text.join("\n") });
        if (history.length > 12) history.splice(0, history.length - 12);
      } catch (e) {
        typing.remove();
        addBot({ text: ["답변을 불러오지 못했어요. 잠시 후 다시 시도해 주세요."], links: [emailLink()].filter(Boolean) });
      } finally {
        busy = false;
        ui.send.disabled = false;
        if (!mobile.matches) ui.input.focus();
      }
    }

    function setOpen(open) {
      ui.panel.hidden = !open;
      ui.launcher.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("chat-open", open);
      if (open) {
        if (!greeted) {
          greeted = true;
          addBot({ text: ["안녕하세요! 날아람 사이트 도우미예요.", "컨설팅, 강의·전자책, 협업처럼 궁금한 걸 물어보시거나 아래 질문을 눌러보세요."] });
        }
        if (!mobile.matches) ui.input.focus();
        else ui.close.focus();
      } else {
        ui.launcher.focus();
      }
    }

    ui.launcher.addEventListener("click", () => setOpen(ui.panel.hidden));
    ui.close.addEventListener("click", () => setOpen(false));
    ui.form.addEventListener("submit", (e) => { e.preventDefault(); ask(ui.input.value); });
    ui.quick.addEventListener("click", (e) => {
      const chip = e.target.closest(".chat-chip");
      if (chip) ask(chip.textContent);
    });
    // 사이트 안 섹션 링크를 누르면 모바일에서는 창을 닫고 이동
    ui.log.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a && mobile.matches) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !ui.panel.hidden) setOpen(false);
    });
  }

  // 테스트·추후 교체용으로 답변 함수 노출
  window.NalaramChat = { getAnswer, answerByRules };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
