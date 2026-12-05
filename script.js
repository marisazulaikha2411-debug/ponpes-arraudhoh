const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});
document.querySelectorAll("#nav-links a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }),
);
const slides = [...document.querySelectorAll(".hero-slide")],
  dots = [...document.querySelectorAll(".dot")];
let current = 0,
  timer;
function showSlide(n) {
  current = n;
  slides.forEach((s, i) => s.classList.toggle("active", i === n));
  dots.forEach((d, i) => d.classList.toggle("active", i === n));
}
function startSlider() {
  clearInterval(timer);
  timer = setInterval(() => showSlide((current + 1) % slides.length), 4500);
}
dots.forEach((d, i) =>
  d.addEventListener("click", () => {
    showSlide(i);
    startSlider();
  }),
);
startSlider();
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

const maskHeadings = [...document.querySelectorAll(".mask-heading")];
const prefersReducedMotion =
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function prepareMaskWords(heading) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.trim()) {
      textNodes.push(walker.currentNode);
    }
  }

  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    const tokens = textNode.nodeValue.match(/\S+|\s+/g) || [];

    tokens.forEach((token) => {
      if (/^\s+$/.test(token)) {
        fragment.appendChild(document.createTextNode(token));
        return;
      }

      const word = document.createElement("span");
      const inner = document.createElement("span");
      word.className = "mask-word";
      inner.className = "mask-word-inner";
      inner.textContent = token;
      word.appendChild(inner);
      fragment.appendChild(word);
    });

    textNode.parentNode.replaceChild(fragment, textNode);
  });
}

function setMaskLineDelays(heading) {
  let previousTop = null;
  let lineIndex = -1;

  heading.querySelectorAll(".mask-word").forEach((word) => {
    const top = Math.round(word.getBoundingClientRect().top);

    if (previousTop === null || Math.abs(top - previousTop) > 2) {
      lineIndex += 1;
      previousTop = top;
    }

    word.firstElementChild.style.setProperty(
      "--mask-line-delay",
      `${lineIndex * 120}ms`,
    );
  });
}

if (maskHeadings.length) {
  if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    maskHeadings.forEach((heading) => heading.classList.add("mask-visible"));
  } else {
    maskHeadings.forEach(prepareMaskWords);

    const maskObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMaskLineDelays(entry.target);
            entry.target.classList.add("mask-visible");
            maskObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 },
    );

    maskHeadings.forEach((heading) => maskObserver.observe(heading));
    document.documentElement.classList.add("mask-reveal-ready");
  }
}

document.getElementById("year").textContent = new Date().getFullYear();

/* DETAIL PROGRAM PONPES ARRAUDHOH */
(() => {
  const modal = document.getElementById("programModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalContent = document.getElementById("modalContent");
  const closeButton = document.getElementById("closeProgramModal");
  const backButton = document.getElementById("backProgramModal");
  const cards = document.querySelectorAll(".program-clickable");

  if (!modal || !modalContent || modal.dataset.initialized) return;
  modal.dataset.initialized = "true";

  let previousFocus = null;

  const curriculum = [
    {
      name: "Al-Qur'an",
      books: "Iqro, Tajwid, Ulumul Quran",
    },
    {
      name: "Hadist",
      books: "Arba'in Nawawi, Jawahir Lu'luiyah, Fathul Qorib, Ibanatul Ahkam",
    },
    {
      name: "Nahwu",
      books:
        "Pengantar Ilmu Nahwu, Nahwu Wadhih 1–3, Imrithy, Alfiyah, Kitab I'lal",
    },
    {
      name: "Shorof",
      books: "Amtsilatu Tashrifiyyah, Matan Al-Bina Wal Asas, Nadzom Maqsud",
    },
    {
      name: "Fiqih",
      books:
        "Dzahiroh Al-Musyarrofah, Risalatul Jami'ah, Mabadi 1 & 2, Safinatunnajah, Nailurroja, Mukhtashor, Albayan Atta'rif, Fathul Qorib Mujib, Al Ibanah Wal Ifadhoh, Muqoddimah Hadromiy",
    },
    {
      name: "Tasawuf",
      books: "Ta'lim Muta'lim, Bidayatul Hidayah, Mukasyafatul Qulub",
    },
    {
      name: "Siroh",
      books: "Umahatul Mu'minin, Khulashoh Nurul Yaqin 1–3",
    },
    {
      name: "Tauhid",
      books: "Nurudzolam, Aqoiduddiniyyah, Syaroh Aqidatul Awwam",
    },
    {
      name: "Bahasa Arab",
      books: "Asma, Af'al, Ibaroh, Arabiyah Linnasyiin 1–6, Muhawwaroh",
    },
    {
      name: "Usul dan Qowaid Fiqhiyah",
      books: "Qowa'idul Asasiyyah Fi Ushulil Fiqih",
    },
    {
      name: "Mustholah",
      books: "Qowa'idul Asasiyyah Fi Mustholahil Hadist, Matan Baiquniyah",
    },
    {
      name: "Kitabah",
      books: "Ilmu Imla'",
    },
  ];

  const escapeHTML = (text) =>
    String(text).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  function renderCurriculum() {
    const items = curriculum
      .map(
        (subject, index) => `
            <article class="curriculum-item">
                <h4>
                    <span class="curriculum-number">${String(index + 1).padStart(2, "0")}</span>
                    ${escapeHTML(subject.name)}
                </h4>
                <p>${escapeHTML(subject.books)}</p>
            </article>
        `,
      )
      .join("");

    return `
            <div class="curriculum-intro">
                <h3>Kurikulum Pesantren</h3>
                <p>
                    Kurikulum Pondok Pesantren Arraudhoh Daar Khadijatul
                    Kubro ditempuh selama 6 tahun yang tersusun dari
                    12 marhalah/semester.
                </p>
                <p>
                    Berikut bidang ilmu dan kitab yang dipelajari
                    berdasarkan informasi kurikulum yang diberikan.
                </p>
            </div>

            <div class="curriculum-grid">${items}</div>
        `;
  }

  function renderAkhlaq() {
    const photos = [
      {
        src: "img/ulama.jpeg",
        alt: "Dokumentasi roha bersama para ulama",
        caption: "Roha bersama para ulama",
      },
      {
        src: "img/ustad.jpeg",
        alt: "Dokumentasi kebersamaan dengan ulama",
        caption: "Rohah bersama ustadz",
      },
      {
        src: "img/rohahabuya.jpeg",
        alt: "Dokumentasi bersama Abuya",
        caption: "Bersama Abuya",
      },
      {
        src: "img/ummahabuya.jpeg",
        alt: "Dokumentasi bersama Ummah",
        caption: "Bersama Ummah",
      },
    ];

    return `
            <div class="curriculum-intro">
                <h3>Menjaga Adab dan Akhlak</h3>
                <p>
                    Galeri dokumentasi roha dan kebersamaan bersama
                    para ulama, Abuya, serta Ummah.
                </p>
            </div>

            <div class="akhlaq-gallery">
                ${photos
                  .map(
                    (photo) => `
                    <article class="akhlaq-photo">
                        <img
                            src="${photo.src}"
                            alt="${escapeHTML(photo.alt)}"
                            loading="lazy"
                            data-zoomable
                        >
                        <p>${escapeHTML(photo.caption)}</p>
                    </article>
                `,
                  )
                  .join("")}
            </div>
        `;
  }

  function renderSantri() {
    const activities = [
      {
        image: "img/wirid.jpeg",
        name: "Shalat dan Wirid Berjamaah",
        description: "Membiasakan ibadah berjamaah dan wirid.",
      },
      {
        image: "img/belajar2.jpeg",
        name: "Tahsin dan Tahfidz",
        description: "Memperbaiki bacaan dan menghafal Al-Qur'an.",
      },
      {
        image: "img/kajian.jpg",
        name: "Kajian Kitab",
        description: "Mempelajari ilmu agama melalui kajian kitab.",
      },
      {
        image: "img/hadroh.jpg",
        name: "Hadroh",
        description: "Kegiatan ekstrakurikuler seni hadroh.",
      },
      {
        image: "img/manah.jpeg",
        name: "Memanah",
        description: "Kegiatan ekstrakurikuler memanah.",
      },
      {
        image: "img/berkuda.jpg",
        name: "Berkuda",
        description: "Kegiatan ekstrakurikuler berkuda.",
      },
      {
        image: "img/public-speaking.jpg",
        name: "Public Speaking",
        description: "Melatih keberanian dan kemampuan berbicara.",
      },
    ];

    return `
        <div class="curriculum-intro">
            <h3>Kegiatan Santri</h3>
            <p>
                Beragam kegiatan untuk mendukung ibadah,
                pembelajaran, kebersamaan, dan pengembangan
                kemampuan santri.
            </p>
        </div>

        <div class="santri-activity-gallery">
            ${activities
              .map(
                (activity) => `
                <article class="santri-photo-card">
                    <div class="santri-photo">
                        <img
                            src="${activity.image}"
                            alt="${escapeHTML(activity.name)}"
                            loading="lazy"
                            data-zoomable
                        >
                    </div>

                    <div class="santri-photo-info">
                        <span>KEGIATAN SANTRI</span>
                        <h4>${escapeHTML(activity.name)}</h4>
                        <p>${escapeHTML(activity.description)}</p>
                    </div>
                </article>
            `,
              )
              .join("")}
        </div>
    `;
  }

  const programDetails = {
    islam: {
      title: "Pembelajaran Keislaman",
      description: "Kurikulum dan bidang ilmu yang dipelajari di pesantren.",
      render: renderCurriculum,
    },
    akhlak: {
      title: "Pembinaan Akhlak",
      description:
        "Dokumentasi roha dan kebersamaan bersama para ulama, Abuya, dan Ummah.",
      render: renderAkhlaq,
    },
    santri: {
      title: "Kebersamaan Santri",
      description: "Kegiatan ibadah, pembelajaran, dan ekstrakurikuler santri.",
      render: renderSantri,
    },
  };

  function openModal(program) {
    const detail = programDetails[program];
    if (!detail) return;

    previousFocus = document.activeElement;
    modalTitle.textContent = detail.title;
    modalDescription.textContent = detail.description;
    modalContent.innerHTML = detail.render();

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (previousFocus) previousFocus.focus();
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      openModal(card.dataset.program);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(card.dataset.program);
      }
    });
  });

  closeButton.addEventListener("click", closeModal);
  backButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Klik foto untuk membukanya dalam tab baru.
  modalContent.addEventListener("click", (event) => {
    const img = event.target.closest("img[data-zoomable]");
    if (img && img.src) {
      window.open(img.src, "_blank", "noopener");
    }
  });
})();

const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const namaSantri = document.getElementById("nama-santri").value.trim();
    const namaWali = document.getElementById("nama-wali").value.trim();
    const asalSantri = document.getElementById("asal-santri").value.trim();
    const nomorWA = document.getElementById("nomor-wa").value.trim();

    const pesan = `Assalamu'alaikum, saya ingin mendaftar sebagai calon santri Pondok Pesantren Arraudhoh.

Nama Santri: ${namaSantri}
Nama Wali: ${namaWali}
Asal Santri: ${asalSantri}
Nomor WhatsApp: ${nomorWA}

Mohon informasi lebih lanjut mengenai pendaftaran. Terima kasih.`;

    const nomorPanitia = "6285817905172";
    const linkWhatsApp = `https://wa.me/${nomorPanitia}?text=${encodeURIComponent(pesan)}`;

    window.open(linkWhatsApp, "_blank");
  });
}

// FAQ INTERAKTIF
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Tutup semua pertanyaan
        faqItems.forEach((faq) => {
            faq.classList.remove("active");
        });

        // Buka pertanyaan yang diklik
        if (!isActive) {
            item.classList.add("active");
        }
    });
});

// LIGHTBOX GALERI
const galleryImages = document.querySelectorAll(
    ".activity-card img"
);

const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");

galleryImages.forEach((img) => {
    img.style.cursor = "pointer";

    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt || "Foto kegiatan Arraudhoh";
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =================================
   SANTRIPAY - 3D TILT EFFECT
================================= */

const santriPhone = document.querySelector(".santripay-phone");

if (santriPhone) {
    const santriVisual = document.querySelector(".santripay-visual");

    santriVisual.addEventListener("mousemove", (e) => {
        if (window.innerWidth <= 900) return;

        const rect = santriPhone.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = ((centerY - y) / centerY) * 10;

        santriPhone.style.animation = "none";
        santriPhone.style.transform =
            `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(3deg)`;
    });

    santriVisual.addEventListener("mouseleave", () => {
        santriPhone.style.transform = "";
        santriPhone.style.animation = "";
    });
}

/* PREMIUM PAGE TRANSITION */
if (!prefersReducedMotion) {
  const pageCurtain = document.createElement("div");
  pageCurtain.className = "page-transition-curtain";
  pageCurtain.setAttribute("aria-hidden", "true");
  document.body.appendChild(pageCurtain);

  let pageIsExiting = false;

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const link = event.target.closest("a[href]");
    if (
      !link ||
      link.hasAttribute("download") ||
      link.target && link.target !== "_self" ||
      link.relList.contains("external")
    ) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname &&
        destination.search === window.location.search
    ) {
      return;
    }

    event.preventDefault();
    if (pageIsExiting) return;

    pageIsExiting = true;
    document.documentElement.classList.add("page-transition-exiting");
    window.setTimeout(() => window.location.assign(destination.href), 620);
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      pageIsExiting = false;
      document.documentElement.classList.remove("page-transition-exiting");
    }
  });

  document.documentElement.classList.add("page-transition-ready");
  window.requestAnimationFrame(() => {
    document.documentElement.classList.add("page-transition-entered");
  });
}
