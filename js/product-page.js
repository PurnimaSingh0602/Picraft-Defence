(function () {
  const root = document.querySelector('[data-product-root]');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = id && window.PICRAFT_PRODUCTS ? window.PICRAFT_PRODUCTS[id] : null;

  if (!product) {
    root.innerHTML = `
      <section class="product-hero">
        <p class="kicker">Platform not found</p>
        <h1>We couldn't find that platform.</h1>
        <p class="product-description">It may have been renamed or removed. Head back to the fleet overview to find the platform you're after.</p>
        <a class="solid-btn" href="index.html#defence">Back to fleet ↓</a>
      </section>`;
    return;
  }

  document.title = `Picraft — ${product.name}`;
  const titleTag = document.querySelector('[data-page-title]');
  if (titleTag) titleTag.textContent = `Picraft — ${product.name}`;

  const statsHtml = product.stats.map(s =>
    `<span>${s.value}<small>${s.label.toUpperCase()}</small></span>`).join('');
  const specsHtml = product.specs.map(s =>
    `<li><span>${s.label}</span><b>${s.value}</b></li>`).join('');
  const overviewHtml = (product.overview || []).map(p => `<p>${p}</p>`).join('');
  const featuresHtml = (product.features || []).map(f => `<li>${f}</li>`).join('');
  const useCasesHtml = (product.useCases || []).map(u =>
    `<div class="use-case"><h4>${u.title}</h4><p>${u.text}</p></div>`).join('');

  root.innerHTML = `
    <section class="product-hero">
      <div class="product-info">
        <div class="card-top"><small class="status">${product.status}</small></div>
        <p class="role">${product.role}</p>
        <h1>${product.name}</h1>
        <p class="product-description">${product.description}</p>
        <div class="card-stats product-stats">${statsHtml}</div>
        <ul class="card-spec-list">${specsHtml}</ul>
        <div class="card-actions product-actions">
          <button type="button" class="contact-btn" data-open-contact data-platform="${product.platform}">Contact us about this platform</button>
        </div>
      </div>
      <div class="product-visual">
        <div class="drone-art">
          ${product.svg}
          <span class="dim-label">${product.dimLabel}</span>
        </div>
      </div>
    </section>

    ${overviewHtml ? `<section class="product-section"><p class="kicker">Overview</p><div class="product-overview">${overviewHtml}</div></section>` : ''}
    ${featuresHtml ? `<section class="product-section"><p class="kicker">Key features</p><ul class="feature-list">${featuresHtml}</ul></section>` : ''}
    ${useCasesHtml ? `<section class="product-section"><p class="kicker">Mission types</p><div class="use-case-grid">${useCasesHtml}</div></section>` : ''}`;
})();