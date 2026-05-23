export function renderFooter(): void {
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer__inner">
      <div class="footer__brand">Harris Creek Tree Services</div>
      <div class="footer__location">Waco, Texas &amp; Surrounding Areas</div>
      <div class="footer__copy">&copy; ${new Date().getFullYear()} Harris Creek Tree Services. All rights reserved.</div>
    </div>
  `;
  document.body.appendChild(footer);
}
