/* script.js — LifeCheatSheet shared utilities */

/* ── Shared nav/footer injector ── */
function injectNav() {
  const el = document.getElementById('site-nav');
  if (!el) return;
  const root = el.dataset.root || '';
  el.innerHTML = `
    <nav>
      <div class="nav-inner">
        <a href="${root}index.html" class="nav-logo" style="text-decoration:none">
          LifeCheatSheet <span class="badge">⚡</span>
        </a>
        <div class="nav-links">
          <a href="${root}tools/buy-calculator.html">Buy Calculator</a>
          <a href="${root}tools/workout-generator.html">Workout</a>
          <a href="${root}tools/excuse-generator.html">Excuses</a>
          <a href="${root}tools/movie-picker.html">Movies</a>
          <a href="${root}tools/side-hustle-generator.html">Side Hustle</a>
        </div>
      </div>
    </nav>`;
}

function injectFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  const root = el.dataset.root || '';
  el.innerHTML = `
    <footer>
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            LifeCheatSheet ⚡
            <p>Faster decisions. Smarter shortcuts. Everyday life made simpler.</p>
          </div>
          <nav class="footer-links">
            <a href="${root}tools/buy-calculator.html">Should I Buy This?</a>
            <a href="${root}tools/workout-generator.html">Workout Generator</a>
            <a href="${root}tools/excuse-generator.html">Excuse Generator</a>
            <a href="${root}tools/movie-picker.html">Movie Picker</a>
            <a href="${root}tools/side-hustle-generator.html">Side Hustle Generator</a>
            <a href="${root}index.html">Home</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} LifeCheatSheet · lifecheatsheet.com</p>
          <p>Built for humans who hate wasting time.</p>
        </div>
      </div>
    </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
});
