const certs = [
  {
    image: "assets/images/certificates/1.png",
    title: "CCNA: Introduction to Networks",
    program: "Cisco Networking Academy",
    link: "https://www.credly.com/badges/8892042d-008d-4cab-af19-feb07eee1ff7",
  },
  {
    image: "assets/images/certificates/2.png",
    title: "Introduction to Cybersecurity",
    program: "Cisco Networking Academy",
    link: "https://www.credly.com/badges/bfffb2f6-9bff-4c58-82b5-bbe2dc08c157",
  },
  {
    image: "assets/images/certificates/3.png",
    title: "CCNA Switching, Routing, and Wireless Essentials",
    program: "Cisco Networking Academy",
    link: "https://www.credly.com/badges/64630541-5721-4b67-b557-b0620dd05dc1",
  },

  {
    image: "assets/images/certificates/4.png",
    title: "CCNA: Enterprise Networking, Security, and Automation",
    program: "Cisco Networking Academy",
    link: "https://www.credly.com/badges/0856a5c5-4be6-4ed3-a4c0-09d4c47d2010",
  },
  {
    image: "assets/images/certificates/5.png",
    title: "Employability Skills - JobReady",
    program: "Wadhwani Foundation",
    link: "https://web.certificate.wfglobal.org/en/certificate?certificateId=69a291440a3fed6611f86469",
  },
  {
    image: "assets/images/badges/ojt-certificate.jpg",
    title: "Certificate Of Completion",
    program: "On-the-Job Training",
    link: "assets/images/badges/ojt-certificate.jpg",
  },
];

const certGrid = document.getElementById("cert-grid");

function renderCerts() {
  certs.forEach((cert) => {
    const item = document.createElement("a");
    item.className = "cert-badge";
    item.href = cert.link;
    item.target = "_blank";
    item.rel = "noopener";
    item.title = `${cert.title} — ${cert.program}`; // tooltip on hover
    item.setAttribute("aria-label", `Verify ${cert.title} by ${cert.program}`);
    item.innerHTML = `
      <img src="${cert.image}" alt="${cert.title}" loading="lazy" />
      <span class="cert-name">${cert.title}</span>
    `;
    certGrid.appendChild(item);
  });
}

renderCerts();

const prevBtn = document.getElementById("cert-prev");
const nextBtn = document.getElementById("cert-next");
let activeIndex = 0;

function updateCarousel() {
  const badges = certGrid.querySelectorAll(".cert-badge");
  const total = badges.length;

  badges.forEach((badge, i) => {
    // shortest distance from the active card, wrapping around the ends
    let diff = (i - activeIndex + total) % total;
    if (diff > total / 2) diff -= total;

    let pos;
    if (diff === 0) pos = "0";
    else if (diff === -1) pos = "-1";
    else if (diff === 1) pos = "1";
    else pos = diff < 0 ? "far-left" : "far-right";

    badge.dataset.pos = pos;
    badge.tabIndex = Math.abs(diff) <= 1 ? 0 : -1; // keep hidden cards out of tab order
  });
}

function go(step) {
  const total = certs.length;
  activeIndex = (activeIndex + step + total) % total;
  updateCarousel();
}

prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));

// clicking a side card brings it to the center instead of opening its link
certGrid.addEventListener("click", (e) => {
  const badge = e.target.closest(".cert-badge");
  if (!badge) return;
  if (badge.dataset.pos === "-1" || badge.dataset.pos === "1") {
    e.preventDefault();
    activeIndex = [...certGrid.children].indexOf(badge);
    updateCarousel();
  }
});

// swipe on phones
let touchStartX = 0;
certGrid.addEventListener(
  "touchstart",
  (e) => (touchStartX = e.changedTouches[0].clientX),
  { passive: true },
);
certGrid.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
});

updateCarousel();
