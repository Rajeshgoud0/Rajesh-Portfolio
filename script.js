const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  menuToggle.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !menuToggle.contains(event.target) && !primaryNav.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const contactButton = document.querySelector(".nav-avatar");
const contactPopover = document.querySelector("#contact-popover");

if (contactButton && contactPopover) {
  contactButton.addEventListener("click", () => {
    const isOpen = contactButton.getAttribute("aria-expanded") === "true";
    contactButton.setAttribute("aria-expanded", String(!isOpen));
    contactPopover.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !contactButton.contains(event.target) && !contactPopover.contains(event.target)) {
      contactButton.setAttribute("aria-expanded", "false");
      contactPopover.hidden = true;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      contactButton.setAttribute("aria-expanded", "false");
      contactPopover.hidden = true;
    }
  });
}

const detailDialog = document.querySelector(".detail-dialog");

if (detailDialog) {
  const detailTitle = detailDialog.querySelector("#detail-title");
  const detailKicker = detailDialog.querySelector(".dialog-kicker");
  const detailDescription = detailDialog.querySelector(".dialog-description");
  const detailPoints = detailDialog.querySelector(".dialog-points");
  const detailTags = detailDialog.querySelector(".dialog-tags");
  const closeButton = detailDialog.querySelector(".dialog-close");
  const details = {
    janyojana: {
      kicker: "Project · 2026",
      title: "JanYojana Portal",
      description: "A government scheme discovery portal built to make eligibility information and application guidance easier to access, with an AI-powered assistant and voice explanations in Telugu, Hindi, and English.",
      points: ["Discover government schemes and check eligibility", "Get guidance on how to apply", "Listen to multilingual explanations"],
      tags: ["Python", "MySQL", "AI assistant", "Telugu · Hindi · English"]
    },
    ecommerce: {
      kicker: "Project · 2025",
      title: "E-commerce Platform",
      description: "A social shopping experience that brings product discovery, sharing, and group features together with a rewards program.",
      points: ["Discover and share products with friends", "Send friend requests and use group features", "Earn points from orders and redeem them for discounts"],
      tags: ["Python", "Product discovery", "Social shopping", "Rewards"]
    },
    programming: {
      kicker: "Technical expertise",
      title: "Programming Languages",
      description: "Programming languages I have studied and used in my projects.",
      points: ["Python", "Java · basic"],
      tags: ["Python", "Java"]
    },
    web: {
      kicker: "Technical expertise",
      title: "Web Development",
      description: "Web technologies used during my internship and software projects.",
      points: ["HTML", "CSS", "JavaScript"],
      tags: ["HTML", "CSS", "JavaScript"]
    },
    databases: {
      kicker: "Technical expertise",
      title: "Data & Databases",
      description: "Database technologies and concepts from my project work and coursework.",
      points: ["MySQL", "Database Management Systems"],
      tags: ["MySQL", "DBMS"]
    },
    foundations: {
      kicker: "Technical expertise",
      title: "Core Concepts",
      description: "Core computing concepts from my studies.",
      points: ["Object-oriented programming", "Operating systems · basic"],
      tags: ["OOP", "Operating Systems"]
    },
    tools: {
      kicker: "Technical expertise",
      title: "Developer Tools",
      description: "Tools I use to manage and share software projects.",
      points: ["Git", "GitHub"],
      tags: ["Git", "GitHub"]
    }
  };

  const openDetails = (key) => {
    const content = details[key];
    if (!content) throw new Error(`Unknown portfolio detail: ${key}`);

    detailKicker.textContent = content.kicker;
    detailTitle.textContent = content.title;
    detailDescription.textContent = content.description;
    detailPoints.replaceChildren(...content.points.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    detailTags.replaceChildren(...content.tags.map((text) => {
      const tag = document.createElement("span");
      tag.textContent = text;
      return tag;
    }));
    detailDialog.showModal();
  };

  document.querySelectorAll("[data-project], [data-skill]").forEach((item) => {
    const key = item.dataset.project || item.dataset.skill;
    item.addEventListener("click", () => openDetails(key));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails(key);
      }
    });
  });

  closeButton.addEventListener("click", () => detailDialog.close());
  detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) detailDialog.close();
  });
}

document.querySelectorAll("[data-copy-email]").forEach((button) => {
  button.addEventListener("click", () => {
    const copy = async () => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(button.dataset.copyEmail);
      } else {
        const input = document.createElement("textarea");
        input.value = button.dataset.copyEmail;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        if (!document.execCommand("copy")) throw new Error("Copy command failed.");
        input.remove();
      }
    };

    copy().then(() => {
      button.textContent = "Copied!";
    }).catch((error) => {
      button.textContent = "Copy failed";
      console.error("Could not copy email address.", error);
    });
  });
});
