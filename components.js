// Shared Header, Footer & US Formatting Utilities for PrimeFinanceCalc.com
const PFC_NAV_ITEMS = [
  { href: 'index.html', label: 'All Calculators' },
  { href: 'mortgage-calculator.html', label: 'Mortgage (PITI)' },
  { href: 'credit-card-payoff.html', label: 'Credit Card Trap' },
  { href: '401k-calculator.html', label: '401(k) Match' },
  { href: 'auto-loan-calculator.html', label: 'Auto Loan' },
  { href: 'paycheck-tax-estimator.html', label: 'Paycheck & 1099' },
  { href: 'guides/index.html', label: 'Guides' },
  { href: 'methodology.html', label: 'Methodology' }
];

function fmtUSD(num, decimals = 0) {
  if (!isFinite(num) || isNaN(num)) num = 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(num);
}

function bindSliderAndInput(inputId, sliderId, callback) {
  const inp = document.getElementById(inputId);
  const sld = document.getElementById(sliderId);
  if (!inp || !sld) return;
  inp.addEventListener('input', () => {
    sld.value = inp.value;
    callback();
  });
  sld.addEventListener('input', () => {
    inp.value = sld.value;
    callback();
  });
}

function renderSharedLayout() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const BASE = window.location.pathname.indexOf('/guides/') !== -1 ? '../' : '';

  const headerEl = document.getElementById('pfc-header');
  if (headerEl) {
    const navLinksHtml = PFC_NAV_ITEMS.map(item => {
      const activeClass = currentPath === item.href ? 'active' : '';
      return `<a href="${BASE}${item.href}" class="${activeClass}">${item.label}</a>`;
    }).join('');

    headerEl.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="${BASE}index.html" class="brand-lockup" aria-label="PrimeFinanceCalc Home">
            <svg class="brand-emblem" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
              
  <defs>
    <clipPath id="pfcShieldClip">
      <path d="M24 3 L42 10 V23 C42 34.5 34.2 42.5 24 46 C13.8 42.5 6 34.5 6 23 V10 L24 3 Z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#pfcShieldClip)">
    <rect x="0" y="0" width="48" height="48" fill="#FFFFFF"/>
    <path d="M4 2 L29 2 L6 28 L4 28 Z" fill="#0F172A"/>
    <path d="M11 12.5 L21 8.8 L11 19.5 Z" fill="#FFFFFF"/>
    <path d="M6 31.5 L17.5 20 L20.2 22.7 L8.5 34.4 Z" fill="#0F172A"/>
    <path d="M11 37.5 L19 29.5 L21.7 32.2 L13.7 40.2 Z" fill="#0F172A"/>
    <path d="M16.5 36.5 L33.5 19.5 L30.2 16.2 L41.5 14.5 L39.8 25.8 L36.5 22.5 L19.5 39.5 Z" fill="#059669"/>
    <rect x="22.5" y="29" width="4.8" height="18" fill="#059669"/>
    <rect x="29.8" y="24" width="4.8" height="23" fill="#059669"/>
    <rect x="37.1" y="19" width="5.5" height="28" fill="#059669"/>
  </g>

            </svg>
            <div class="brand-text-wrap">
              <span class="brand-wordmark">PrimeFinance<span>Calc</span></span>
              <span class="brand-tagline">U.S. Financial Tools</span>
            </div>
          </a>
          <button class="mobile-menu-btn" id="pfc-menu-toggle" type="button" aria-label="Toggle Menu">Menu</button>
          <nav class="main-nav" id="pfc-main-nav">
            ${navLinksHtml}
          </nav>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById('pfc-menu-toggle');
    const navEl = document.getElementById('pfc-main-nav');
    if (toggleBtn && navEl) {
      toggleBtn.addEventListener('click', () => navEl.classList.toggle('open'));
    }
  }

  const footerEl = document.getElementById('pfc-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h4>PrimeFinanceCalc.com</h4>
              <p style="color:#94A3B8; max-width:360px;">
                Independent personal finance calculators built for United States households, homebuyers, W-2 employees, and 1099 independent contractors. Instant browser modeling with zero signup required.
              </p>
            </div>
            <div>
              <h4>U.S. Calculators</h4>
              <ul class="footer-links">
                <li><a href="${BASE}mortgage-calculator.html">True U.S. Mortgage Calculator (PITI &amp; PMI)</a></li>
                <li><a href="${BASE}credit-card-payoff.html">Credit Card Minimum Payment Trap</a></li>
                <li><a href="${BASE}401k-calculator.html">401(k) &amp; Employer Match Calculator</a></li>
                <li><a href="${BASE}auto-loan-calculator.html">Auto Loan &amp; Early Payoff Calculator</a></li>
                <li><a href="${BASE}paycheck-tax-estimator.html">U.S. Paycheck &amp; 1099 Tax Estimator</a></li>
                <li><a href="${BASE}self-employment-tax-calculator.html">Self-Employment Tax Calculator 2026</a></li>
              </ul>
            </div>
            <div>
              <h4>Editorial &amp; Legal</h4>
              <ul class="footer-links">
                <li><a href="${BASE}guides/index.html">Guides</a></li>
                <li><a href="${BASE}about.html">About</a></li>
                <li><a href="${BASE}methodology.html">How Our Calculators Work</a></li>
                <li><a href="${BASE}contact.html">Contact</a></li>
                <li><a href="${BASE}privacy-policy.html">Privacy Policy (CCPA/GDPR)</a></li>
                <li><a href="${BASE}terms-of-use.html">Terms of Use</a></li>
                <li><a href="${BASE}disclaimer.html">Financial &amp; Tax Disclaimer</a></li>
              </ul>
              <h4 style="margin-top:18px;">Guides</h4>
              <ul class="footer-links">
                <li><a href="${BASE}guides/pmi.html">How PMI Works — and How to Get Rid of It</a></li>
                <li><a href="${BASE}guides/avalanche-vs-snowball.html">Avalanche vs. Snowball: Which Debt Payoff Method Saves You More?</a></li>
                <li><a href="${BASE}guides/w2-vs-1099.html">W-2 vs. 1099: How Your Paycheck (and Taxes) Really Differ</a></li>
                <li><a href="${BASE}guides/401k-contributions.html">How Much Should You Contribute to Your 401(k)?</a></li>
                <li><a href="${BASE}guides/20-4-10-rule.html">The 20/4/10 Rule for Buying a Car</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-disclaimer">
            <strong>Financial &amp; Tax Disclaimer:</strong> All calculators and editorial guides on PrimeFinanceCalc.com are provided strictly for educational and informational modeling purposes. Outputs are mathematical estimates based on user-supplied inputs and standard U.S. financial formulas and do not constitute personalized financial, investment, legal, or tax advice. Verify exact figures with a licensed CPA, fiduciary financial planner, or mortgage lender before making financial decisions.
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} PrimeFinanceCalc.com. All rights reserved.</span>
            <span>100% Client-Side Calculations &bull; Zero Personal Data Stored.</span>
          </div>
        </div>
      </footer>
    `;
  }
}

document.addEventListener('DOMContentLoaded', renderSharedLayout);
