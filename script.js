/* =========================================================
   날아람 개인 브랜드 사이트 — 설정값 & 동작
   ---------------------------------------------------------
   ▶ 공개 전에 채울 값은 모두 아래 SITE 객체에 있습니다.
   ▶ 빈 값("")이나 빈 목록([])은 공개 화면에서 자동으로 숨겨집니다.
   ▶ index.html?preview=1 로 열면 숨겨진 자리를 점선으로 보여줍니다.
   ▶ 확정되지 않은 가격·일정·후기·수치·URL은 지어내지 말고 비워두세요.
   ========================================================= */

const SITE = {
  profile: {
    // TODO: 프로필 사진 경로. assets 폴더에 넣고 예: "assets/profile.jpg"
    heroPhoto: "",
    // TODO: 소개 섹션용 사진 (첫 화면과 같은 사진을 써도 됩니다)
    aboutPhoto: "",
    photoAlt: "날아람 프로필 사진",
  },

  contact: {
    // TODO: 문의 이메일. 폼 URL이 없는 항목은 이 이메일로 연결됩니다.
    email: "sju2506@naver.com",
    // TODO: 1:1 컨설팅 신청폼 URL (구글폼, 네이버폼, 탈리 등)
    consultingFormUrl: "",
    // TODO: 브랜드 광고·협업 문의폼 URL
    collabFormUrl: "",
    // TODO: 강의·출강 문의폼 URL
    lectureFormUrl: "",
  },

  consulting: {
    price: "",     // TODO: 예) "1회 OO만 원"
    duration: "",  // TODO: 예) "60분"
    format: "",    // TODO: 예) "온라인 화상"
    schedule: "",  // TODO: 예) "매월 O명 한정"
    note: "",      // TODO: 신청 버튼 옆 한 줄 안내 (선택)
  },

  /* 컨설팅 후기 — 실제 받은 후기만 넣으세요.
     {
       before: "처음 고민",
       changed: "함께 바꾼 것",
       result: "확인된 변화 (실제 확인된 내용만)",
       quote: "실제 후기 인용",
       name: "이니셜 또는 닉네임",
       role: "업종·직업 (선택)"
     }
  */
  /* ⚠ 아래 3개는 화면 구성을 보기 위한 '예시'입니다 (sample: true → 화면에 '예시' 표시).
       공개 전에 실제 후기로 바꾸고 sample 줄을 지우세요. */
  reviews: [
    {
      sample: true,
      before: "릴스 조회수는 꽤 나오는데 클래스 문의는 거의 없었어요.",
      changed: "프로필 소개와 고정 게시물을 클래스 안내 중심으로 바꾸고, 캡션 끝에 신청 방법을 넣었어요.",
      result: "프로필을 보고 클래스를 물어보는 DM이 오기 시작했어요.",
      quote: "제 콘텐츠를 같이 보면서 사람들이 어디서 멈추는지 짚어주셔서, 뭘 고쳐야 할지 바로 알 수 있었어요.",
      name: "A님",
      role: "공방 운영",
    },
    {
      sample: true,
      before: "올릴 아이디어는 많은데 매번 기획하다 지쳐서 발행이 계속 밀렸어요.",
      changed: "아이디어를 시리즈 세 개로 묶고, 한 편을 어디까지 만들면 충분한지 기준을 정했어요.",
      result: "고민하는 시간이 줄어서 정해둔 요일에 꾸준히 올리고 있어요.",
      quote: "막연했던 걸 바로 쓸 수 있는 틀로 정리해주셔서, 상담 끝나고 그 주에 바로 올렸어요.",
      name: "B님",
      role: "프리랜서 디자이너",
    },
    {
      sample: true,
      before: "반응 좋은 건 일상 콘텐츠인데, 정작 알리고 싶은 건 제 서비스였어요.",
      changed: "일상 콘텐츠 안에서 일하는 과정을 자연스럽게 보여주는 쪽으로 주제를 바꿨어요.",
      result: "팔로워들이 제가 무슨 일을 하는지 먼저 묻기 시작했어요.",
      quote: "콘텐츠와 서비스를 따로 생각했는데, 둘을 이어서 보는 법을 알게 됐어요.",
      name: "C님",
      role: "1인 코치",
    },
  ],

  /* 강의와 전자책
     {
       type: "강의" | "전자책",
       title: "제목",
       desc: "한두 줄 소개",
       meta: "가격·일정 등 (선택)",
       url: "신청·구매 링크",
       buttonLabel: "버튼 문구 (선택, 기본: 강의=신청하기 / 전자책=구매하기)",
       thumb: "assets/썸네일.jpg (선택)"
     }
  */
  /* ⚠ 예시 카드입니다. 실제 강의·전자책이 정해지면 제목·소개·링크를 바꾸고 sample 줄을 지우세요.
       url이 비어 있으면 신청·구매 버튼은 숨겨집니다. */
  products: [
    {
      sample: true,
      type: "강의",
      title: "문의로 이어지는 인스타그램 프로필 만들기",
      desc: "처음 들어온 사람이 무엇을 하는 사람인지 바로 알고, 문의까지 오게 만드는 프로필 정리법.",
      meta: "준비 중",
      url: "",
      thumb: "",
    },
    {
      sample: true,
      type: "전자책",
      title: "발행이 밀리지 않는 콘텐츠 기획 노트",
      desc: "흩어진 아이디어를 시리즈로 묶고, 매주 올릴 수 있는 기획 틀을 만드는 방법.",
      meta: "준비 중",
      url: "",
      thumb: "",
    },
  ],

  /* 운영 채널 — url이 있는 채널만 공개 화면에 보입니다. */
  channels: [
    // TODO: desc에 채널 소개 한 줄을 넣어주세요
    { kind: "Instagram", name: "인스타그램 본계정", handle: "@nal._.aram", desc: "", url: "https://www.instagram.com/nal._.aram/", thumb: "" },
    { kind: "Instagram", name: "인스타그램 서브 계정", handle: "@fly_aramm", desc: "", url: "https://www.instagram.com/fly_aramm/", thumb: "" },
    { kind: "YouTube",   name: "유튜브",             handle: "", desc: "", url: "", thumb: "" }, // TODO
    { kind: "Threads",   name: "스레드",             handle: "", desc: "", url: "", thumb: "" }, // TODO
    { kind: "Blog",      name: "블로그",             handle: "", desc: "", url: "", thumb: "" }, // TODO
  ],

  about: {
    // 활동 이력 (desc는 선택. 비워두면 직함만 보입니다)
    timeline: [
      { role: "미술학원 강사", desc: "" },
      { role: "유튜브 편집자", desc: "" },
      { role: "프리랜서 콘텐츠 대행", desc: "" },
      { role: "주 3일 마케터", desc: "", now: true },
    ],
    // TODO: 초안 문구입니다. 본인의 말투와 생각에 맞게 고쳐주세요.
    perspectives: [
      { title: "조회수 다음을 먼저 생각해요", desc: "한 편이 끝났을 때 보는 사람이 무엇을 하면 좋을지까지 정해두고 만들어요." },
      { title: "꾸준함은 의지보다 구조에서 나와요", desc: "매번 처음부터 고민하지 않도록 반복해서 쓸 수 있는 기획 틀을 먼저 잡아요." },
      { title: "직접 해본 것을 기준으로 말해요", desc: "제 채널과 실제 작업에서 확인한 방법을 바탕으로 이야기해요." },
    ],
  },
};

/* =========================================================
   아래부터는 동작 코드 — 보통은 수정할 필요가 없습니다.
   ========================================================= */
(function () {
  "use strict";

  const PREVIEW = new URLSearchParams(location.search).has("preview");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 유틸 ---------- */
  const filled = (v) => typeof v === "string" && v.trim() !== "";
  const isWebUrl = (v) => filled(v) && /^https?:\/\//i.test(v.trim());
  const isEmail = (v) => filled(v) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const isImagePath = (v) => filled(v) && !/^\s*javascript:/i.test(v) && !/^\s*data:(?!image\/)/i.test(v);
  const getPath = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "class") el.className = v;
        else el.setAttribute(k, v);
      }
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  function setLink(a, url) {
    a.href = url;
    if (isWebUrl(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }

  // 값이 없을 때: 공개 화면에서는 숨기고, 미리보기에서는 점선으로 표시
  function markMissing(el, label) {
    if (PREVIEW) {
      el.classList.add("is-missing");
      if (label) el.dataset.missingLabel = label;
      if (el.tagName === "A") {
        el.removeAttribute("href");
        el.setAttribute("aria-disabled", "true");
      }
    } else {
      el.hidden = true;
    }
  }

  function placeholder(text) {
    return h("div", { class: "placeholder-box" }, text);
  }

  /* ---------- 문의/신청 링크 ---------- */
  const ACTIONS = {
    consulting: { form: () => SITE.contact.consultingFormUrl, subject: "[1:1 컨설팅 신청]" },
    collab:     { form: () => SITE.contact.collabFormUrl,     subject: "[브랜드 광고·협업 문의]" },
    lecture:    { form: () => SITE.contact.lectureFormUrl,    subject: "[강의·출강 문의]" },
  };

  function actionUrl(kind) {
    const a = ACTIONS[kind];
    if (!a) return "";
    const form = a.form();
    if (isWebUrl(form)) return form.trim();
    if (isEmail(SITE.contact.email)) {
      return "mailto:" + SITE.contact.email.trim() + "?subject=" + encodeURIComponent(a.subject);
    }
    return "";
  }

  function renderActions() {
    $$("[data-action]").forEach((a) => {
      const url = actionUrl(a.dataset.action);
      if (url) setLink(a, url);
      else markMissing(a, a.dataset.missingLabel);
    });

    // 문의 칸: 연결할 곳이 없는 칸은 숨김
    let visibleCols = 0;
    $$("[data-contact]").forEach((col) => {
      if (actionUrl(col.dataset.contact)) visibleCols++;
      else if (!PREVIEW) col.hidden = true;
    });

    const emailEl = $("#contactEmail");
    if (isEmail(SITE.contact.email)) {
      const email = SITE.contact.email.trim();
      emailEl.append("이메일로 바로 보내셔도 돼요. ", h("a", { href: "mailto:" + email }, email));
    } else if (PREVIEW) {
      emailEl.textContent = "이메일 주소가 들어갈 자리";
      markMissing(emailEl, emailEl.dataset.missingLabel);
    }

    if (!visibleCols && !isEmail(SITE.contact.email) && !PREVIEW) $("#contact").hidden = true;
  }

  /* ---------- 사진 ---------- */
  function renderPhotos() {
    $$("[data-photo]").forEach((fig) => {
      const src = getPath(SITE, fig.dataset.photo);
      const img = $("img", fig);
      const grid = fig.parentElement;
      const fail = () => {
        markMissing(fig, fig.dataset.missingLabel);
        if (!PREVIEW) grid.classList.add("no-photo");
      };
      if (isImagePath(src)) {
        img.alt = SITE.profile.photoAlt || "";
        img.addEventListener("error", fail, { once: true });
        img.src = src.trim();
      } else {
        fail();
      }
    });
  }

  /* ---------- 컨설팅 정보 ---------- */
  function renderConsultInfo() {
    const dl = $("#consultInfo");
    const fields = [["price", "가격"], ["duration", "진행 시간"], ["format", "진행 방식"], ["schedule", "일정"]];
    fields.forEach(([key, label]) => {
      const v = SITE.consulting[key];
      if (filled(v)) dl.append(h("div", null, h("dt", null, label), h("dd", null, v)));
    });
    if (!dl.children.length) {
      if (PREVIEW) {
        fields.forEach(([, label]) => dl.append(h("div", null, h("dt", null, label), h("dd", null, "—"))));
      }
      markMissing(dl, dl.dataset.missingLabel);
    }
    if (filled(SITE.consulting.note)) $("#consultNote").textContent = SITE.consulting.note;
  }

  /* ---------- 후기 ---------- */
  function renderReviews() {
    const track = $("#reviewTrack");
    const list = (SITE.reviews || []).filter((r) => r && (filled(r.quote) || filled(r.before)));

    list.forEach((r) => {
      const steps = h("dl", { class: "review-steps" });
      [["before", "처음 고민"], ["changed", "함께 바꾼 것"], ["result", "확인된 변화"]].forEach(([k, label]) => {
        if (filled(r[k])) steps.append(h("div", null, h("dt", null, label), h("dd", null, r[k])));
      });
      const author = [r.name, r.role].filter(filled).join(" · ");
      track.append(
        h("article", { class: "review-card" },
          r.sample ? h("span", { class: "sample-tag" }, "예시 후기") : null,
          steps.children.length ? steps : null,
          filled(r.quote) ? h("blockquote", { class: "review-quote" }, "“" + r.quote.trim() + "”") : null,
          author ? h("p", { class: "review-author" }, author) : null
        )
      );
    });

    if (!list.length) {
      if (PREVIEW) {
        const card = h("article", { class: "review-card" },
          h("dl", { class: "review-steps" },
            h("div", null, h("dt", null, "처음 고민"), h("dd", null, "reviews[].before")),
            h("div", null, h("dt", null, "함께 바꾼 것"), h("dd", null, "reviews[].changed")),
            h("div", null, h("dt", null, "확인된 변화"), h("dd", null, "reviews[].result"))
          ),
          h("blockquote", { class: "review-quote" }, "“실제 후기 인용 — reviews[].quote”"),
          h("p", { class: "review-author" }, "이름 · 업종")
        );
        markMissing(card, "후기 입력 자리 (SITE.reviews)");
        track.append(card);
      } else {
        // 후기가 없으면 섹션 전체를 숨김 (메뉴의 '후기'도 함께 숨겨짐)
        $("#reviews").hidden = true;
      }
    }
  }

  /* ---------- 강의·전자책 ---------- */
  function renderProducts() {
    const grid = $("#productGrid");
    const list = (SITE.products || []).filter((p) => p && filled(p.title));

    list.forEach((p) => {
      const body = h("div", { class: "product-body" },
        filled(p.type) || p.sample
          ? h("span", { class: "product-type" }, p.type || "", p.sample ? h("span", { class: "sample-tag" }, "예시") : null)
          : null,
        h("h3", null, p.title),
        filled(p.desc) ? h("p", null, p.desc) : null,
        filled(p.meta) ? h("p", { class: "product-meta" }, p.meta) : null
      );
      const label = filled(p.buttonLabel) ? p.buttonLabel : p.type === "전자책" ? "구매하기" : "신청하기";
      const btn = h("a", { class: "btn btn-primary" }, label);
      if (isWebUrl(p.url)) { setLink(btn, p.url.trim()); body.append(btn); }
      else if (PREVIEW) { markMissing(btn, "신청·구매 링크 (url)"); body.append(btn); }

      const card = h("article", { class: "product-card" });
      if (isImagePath(p.thumb)) {
        const img = h("img", { src: p.thumb.trim(), alt: "", loading: "lazy" });
        const thumb = h("div", { class: "product-thumb" }, img);
        img.addEventListener("error", () => thumb.remove(), { once: true });
        card.append(thumb);
      }
      card.append(body);
      grid.append(card);
    });

    if (!list.length) {
      if (PREVIEW) {
        const ph = placeholder("강의·전자책 카드가 들어갈 자리예요. SITE.products에 추가하면 카드로 보여요.");
        markMissing(ph, "강의·전자책 (SITE.products)");
        grid.append(ph);
      } else {
        $("#products").hidden = true;
      }
    }
  }

  /* ---------- 소개 ---------- */
  function renderAbout() {
    const tl = $("#timeline");
    (SITE.about.timeline || []).filter((t) => t && filled(t.role)).forEach((t) => {
      tl.append(
        h("li", { class: t.now ? "is-now" : null },
          h("strong", null, t.role, t.now ? h("span", { class: "now-tag" }, "지금") : null),
          filled(t.desc) ? h("span", { class: "desc" }, t.desc) : null
        )
      );
    });

    const vl = $("#viewList");
    (SITE.about.perspectives || []).filter((p) => p && filled(p.title)).forEach((p) => {
      vl.append(h("li", null, h("strong", null, p.title), filled(p.desc) ? h("span", null, p.desc) : null));
    });
    if (!vl.children.length) {
      vl.hidden = true;
      if (vl.previousElementSibling) vl.previousElementSibling.hidden = true;
    }
  }

  /* ---------- 채널 ---------- */
  function renderChannels() {
    const grid = $("#channelGrid");
    const strip = $("#stripList");
    const footer = $("#footerLinks");
    let live = 0;

    (SITE.channels || []).forEach((c) => {
      if (!c || !filled(c.name)) return;
      const hasUrl = isWebUrl(c.url);
      if (!hasUrl && !PREVIEW) return;

      const card = h("a", { class: "channel-card" });
      if (isImagePath(c.thumb)) {
        const img = h("img", { src: c.thumb.trim(), alt: "", loading: "lazy" });
        const thumb = h("div", { class: "channel-thumb" }, img);
        img.addEventListener("error", () => thumb.remove(), { once: true });
        card.append(thumb);
      }
      card.append(
        h("div", { class: "channel-body" },
          filled(c.kind) ? h("span", { class: "channel-kind" }, c.kind) : null,
          h("h3", null, c.name, filled(c.handle) ? " " + c.handle.trim() : ""),
          filled(c.desc) ? h("p", null, c.desc) : (PREVIEW ? h("p", null, "채널 소개 한 줄 (desc)") : null),
          h("span", { class: "channel-go", "aria-hidden": "true" }, "바로가기 ↗")
        )
      );
      grid.append(card);

      if (hasUrl) {
        live++;
        const url = c.url.trim();
        setLink(card, url);
        card.setAttribute("aria-label", c.name + " 새 창에서 열기");

        const sa = h("a", null, c.name);
        setLink(sa, url);
        strip.append(h("li", null, sa));

        const fa = h("a", null, c.name);
        setLink(fa, url);
        footer.append(h("li", null, fa));
      } else {
        markMissing(card, c.name + " 링크 (url)");
      }
    });

    if (isEmail(SITE.contact.email)) {
      footer.append(h("li", null, h("a", { href: "mailto:" + SITE.contact.email.trim() }, "이메일")));
    }

    if (!live) {
      if (PREVIEW) {
        strip.append(h("li", null, "채널 링크가 생기면 여기에 이름이 나열돼요"));
        markMissing(strip, "운영 채널 (SITE.channels[].url)");
      } else {
        $("#channelStrip").hidden = true;
        $("#channels").hidden = true;
      }
    }
  }

  /* ---------- 숨겨진 섹션을 가리키는 링크 정리 ---------- */
  function pruneAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      if (!id || id === "top" || id === "main") return;
      const target = document.getElementById(id);
      if (!target || target.hidden) {
        const li = a.closest("li");
        (li || a).hidden = true;
      }
    });
  }

  /* ---------- 모바일 메뉴 ---------- */
  function setupMenu() {
    const toggle = $("#menuToggle");
    const nav = $("#siteNav");
    const desktop = window.matchMedia("(min-width: 960px)");

    const setOpen = (open, returnFocus) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) {
        const first = $("a:not([hidden])", nav);
        if (first) first.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus();
      }
      updateSticky();
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, true);
    });
    desktop.addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- 스크롤: 헤더 / 하단 신청 바 / 현재 메뉴 표시 ---------- */
  let pastHero = false;
  let contactVisible = false;
  function updateSticky() {
    const bar = $("#stickyCta");
    const link = $("a", bar);
    if (!bar || link.hidden || !link.getAttribute("href")) return;
    const show = pastHero && !contactVisible && !document.body.classList.contains("menu-open");
    bar.classList.toggle("is-visible", show);
    document.body.classList.toggle("sticky-on", show); // 챗봇 버튼 위치 보정용
    bar.setAttribute("aria-hidden", String(!show));
    link.tabIndex = show ? 0 : -1;
  }

  function setupScroll() {
    const header = $(".site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) return;

    const hero = $(".hero");
    new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; updateSticky(); }).observe(hero);

    const contact = $("#contact");
    if (!contact.hidden) {
      new IntersectionObserver(([en]) => { contactVisible = en.isIntersecting; updateSticky(); }).observe(contact);
    }

    const links = new Map();
    $$('.site-nav ul a[href^="#"]').forEach((a) => links.set(a.getAttribute("href").slice(1), a));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.remove("is-active"));
        const a = links.get(en.target.id);
        if (a) a.classList.add("is-active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s && !s.hidden) spy.observe(s);
    });
  }

  /* ---------- 시작 ---------- */
  function init() {
    if (PREVIEW) $("#previewBanner").hidden = false;
    $("#year").textContent = new Date().getFullYear();

    renderPhotos();
    renderConsultInfo();
    renderReviews();
    renderProducts();
    renderAbout();
    renderChannels();
    renderActions();
    pruneAnchors();

    setupMenu();
    setupScroll();
  }

  // 챗봇(chatbot.js)이 같은 신청·문의 링크 규칙을 쓰도록 공개
  window.NalaramSite = { actionUrl, isWebUrl, isEmail };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
