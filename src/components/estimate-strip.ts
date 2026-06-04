const ESTIMATE_URL =
  "https://docs.google.com/forms/d/1912kEjbKaZu1WFhmdekCIKnjk7kglOT7S2RSpvfspFc/viewform";

export function renderEstimateStrip(): void {
  const section = document.createElement("section");
  section.className = "estimate-strip";
  section.innerHTML = `
    <div class="estimate-strip__content">
      <h2 class="estimate-strip__title">Complimentary Estimates &mdash; Easy as 1-2-3</h2>
      <ol class="estimate-strip__steps">
        <li><strong>1.</strong> Click the button below.</li>
        <li><strong>2.</strong> Fill out the form with your details.</li>
        <li><strong>3.</strong> Get a call before your next tree falls!</li>
      </ol>
      <a href="${ESTIMATE_URL}" target="_blank" rel="noopener" class="btn btn--primary">
        Start Your Estimate
      </a>
    </div>
    <div class="estimate-strip__brand">
      <img class="estimate-strip__brand-logo" src="/img/tree.png" alt="Harris Creek Tree Services" />
      <div class="estimate-strip__brand-name">Harris Creek<br />Tree Services</div>
    </div>
  `;
  document.body.appendChild(section);
}
