const ESTIMATE_URL =
  "https://docs.google.com/forms/d/1912kEjbKaZu1WFhmdekCIKnjk7kglOT7S2RSpvfspFc/viewform";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tree Trimming", href: "/pages/tree-trimming/" },
  { label: "Post-Storm Pruning", href: "/pages/post-storm-pruning/" },
  { label: "Debris Removal", href: "/pages/debris-removal/" },
  { label: "Tree Felling & Removal", href: "/pages/tree-felling/" },
  { label: "About Us", href: "/pages/about/" },
];

function getCurrentPath(): string {
  return window.location.pathname;
}

export function renderNav(): void {
  const currentPath = getCurrentPath();

  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.innerHTML = `
    <div class="nav__inner">
      <a href="/" class="nav__brand">
        <span>Harris Creek Tree Services</span>
      </a>
    </div>
    <button class="nav__toggle" aria-label="Open menu" aria-expanded="false">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <div class="nav__backdrop"></div>
    <aside class="nav__menu" aria-hidden="true">
      <button class="nav__close" aria-label="Close menu">
        <span></span>
        <span></span>
      </button>
      ${NAV_LINKS.map(
        (link) =>
          `<a href="${link.href}" class="nav__link${
            currentPath === link.href ||
            (link.href !== "/" && currentPath.startsWith(link.href))
              ? " nav__link--active"
              : ""
          }">${link.label}</a>`
      ).join("")}
      <div class="nav__divider"></div>
      <div class="nav__cta">
        <a href="${ESTIMATE_URL}" target="_blank" rel="noopener" class="btn btn--primary">
          Start Your Estimate
        </a>
      </div>
    </aside>
  `;

  document.body.prepend(nav);

  const toggle = nav.querySelector(".nav__toggle") as HTMLButtonElement;
  const closeBtn = nav.querySelector(".nav__close") as HTMLButtonElement;
  const menu = nav.querySelector(".nav__menu") as HTMLElement;
  const backdrop = nav.querySelector(".nav__backdrop") as HTMLElement;

  function openMenu() {
    toggle.setAttribute("aria-expanded", "true");
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    backdrop.classList.add("visible");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    backdrop.classList.remove("visible");
    document.body.style.overflow = "";
  }

  toggle.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
    }
  });
}
