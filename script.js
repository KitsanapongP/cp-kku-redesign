const menuToggle = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector(".menu-panel");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector("#site-search");
const searchFeedback = document.querySelector("#search-feedback");
const chatLauncher = document.querySelector(".chat-launcher");
const chatPanel = document.querySelector(".chat-panel");
const chatMessages = document.querySelector(".chat-messages");
const chatForm = document.querySelector(".chat-form");
const chatInput = chatForm.querySelector("input");

function closeOverlays() {
  menuPanel.hidden = true;
  searchPanel.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "เปิดเมนู");
  searchToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const opening = menuPanel.hidden;
  closeOverlays();
  menuPanel.hidden = !opening;
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.setAttribute("aria-label", opening ? "ปิดเมนู" : "เปิดเมนู");
});

searchToggle.addEventListener("click", () => {
  const opening = searchPanel.hidden;
  closeOverlays();
  searchPanel.hidden = !opening;
  searchToggle.setAttribute("aria-expanded", String(opening));
  if (opening) window.setTimeout(() => searchInput.focus(), 30);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeOverlays();
  if (event.target.closest(".menu-panel a")) {
    menuPanel.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeOverlays();
});

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (!query) return;
  const q = query.toLowerCase();
  const target = q.includes("หลักสูตร") || q.includes("เรียน") || q.includes("สมัคร") ? "#programs"
    : q.includes("ข่าว") || q.includes("ประกาศ") || q.includes("กิจกรรม") ? "#news"
      : q.includes("วิจัย") || q.includes("นวัตกรรม") ? "#research"
        : q.includes("นักศึกษา") || q.includes("ศิษย์เก่า") || q.includes("บุคลากร") ? "#community"
          : q.includes("ติดต่อ") ? "#contact" : null;
  if (target) {
    searchFeedback.textContent = `กำลังเปิดหมวดที่เกี่ยวข้องกับ “${query}”`;
    searchPanel.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
    document.querySelector(target).scrollIntoView({ behavior: "smooth" });
  } else {
    searchFeedback.textContent = `ยังไม่พบ “${query}” ในตัวอย่างนี้ ลองค้นหา หลักสูตร ข่าวสาร วิจัย นักศึกษา หรือติดต่อ`;
  }
});

const programTabs = [...document.querySelectorAll(".program-tab")];
const programPanels = [...document.querySelectorAll(".program-panel")];
programTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.program;
    programTabs.forEach((item) => {
      const isSelected = item === tab;
      item.classList.toggle("active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
      item.tabIndex = isSelected ? 0 : -1;
    });
    programPanels.forEach((panel) => {
      const isSelected = panel.dataset.panel === selected;
      panel.hidden = !isSelected;
      panel.classList.toggle("active", isSelected);
    });
  });
});

programTabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + direction + programTabs.length) % programTabs.length;
    programTabs[next].focus();
    programTabs[next].click();
  });
});

const sectionLinks = [...document.querySelectorAll(".section-nav-link")];
const sectionTargets = sectionLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    sectionLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${visible.target.id}`));
  }, { rootMargin: "-150px 0px -65% 0px", threshold: [0, .15, .4] });
  sectionTargets.forEach((section) => sectionObserver.observe(section));
}

function toggleChat(open) {
  chatPanel.classList.toggle("open", open);
  chatPanel.setAttribute("aria-hidden", String(!open));
  chatLauncher.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("chat-open", open);
  if (open) chatInput.focus();
}

chatLauncher.addEventListener("click", () => toggleChat(!chatPanel.classList.contains("open")));
document.querySelector(".chat-close").addEventListener("click", () => toggleChat(false));

function appendMessage(text, type) {
  const message = document.createElement("div");
  message.className = type === "user" ? "user-message" : "assistant-message";
  if (type === "assistant") {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    message.append(paragraph);
  } else {
    message.textContent = text;
  }
  chatMessages.append(message);
  message.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function answerFor(question) {
  const q = question.toLowerCase();
  if (q.includes("หลักสูตร") || q.includes("เรียน")) return "วิทยาลัยมีหน้าหลักสูตรปริญญาตรี ปริญญาโท ปริญญาเอก และประกาศนียบัตรค่ะ เลือกระดับที่สนใจจากแถบ “หลักสูตรที่เปิดสอน” เพื่อไปยังรายละเอียดจากเว็บไซต์วิทยาลัยได้เลย";
  if (q.includes("ติดต่อ") || q.includes("โทร") || q.includes("อีเมล")) return "ติดต่อวิทยาลัยได้ที่ 043 009 700 ต่อ 44463 หรือ 50525 และอีเมล computing.kku@kku.ac.th ค่ะ";
  if (q.includes("ข่าว") || q.includes("ประชาสัมพันธ์")) return "ดูข่าวประชาสัมพันธ์และกิจกรรมล่าสุดได้ในส่วน “ข่าวสารจากวิทยาลัย” หรือเปิดเว็บไซต์ CP KKU เพื่อดูข่าวทั้งหมดค่ะ";
  if (q.includes("สมัคร") || q.includes("รับเข้า")) return "รายละเอียดการรับเข้าและกำหนดการอาจเปลี่ยนไปในแต่ละรอบ แนะนำให้ตรวจประกาศล่าสุดจากเว็บไซต์วิทยาลัยค่ะ";
  return "ขอบคุณสำหรับคำถามค่ะ ต้นแบบนี้สาธิตรูปแบบแชตบอต เมื่อเชื่อมต่อ LLM แล้ว ผู้ช่วยจะตอบจากข้อมูลของวิทยาลัยได้โดยตรง";
}

function sendQuestion(question) {
  const text = question.trim();
  if (!text) return;
  appendMessage(text, "user");
  chatInput.value = "";
  window.setTimeout(() => appendMessage(answerFor(text), "assistant"), 320);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendQuestion(chatInput.value);
});
document.querySelectorAll(".quick-questions button").forEach((button) => {
  button.addEventListener("click", () => sendQuestion(button.dataset.question));
});

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 520);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
