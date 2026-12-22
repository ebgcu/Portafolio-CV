import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const PORTFOLIO_PUBLIC_URL = 'https://ebgcu.github.io/Portafolio-CV/';
const PORTFOLIO_DISPLAY_URL = 'ebgcu.github.io/Portafolio-CV';

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
].filter(Boolean);

const PLAYWRIGHT_CANDIDATES = [
  'playwright-core',
  '/usr/local/share/bun-global/node_modules/playwright-core/index.mjs',
];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getLabels(lang) {
  if (lang === 'en') {
    return {
      summary: 'Professional Summary',
      experience: 'Work Experience',
      projects: 'Selected Projects',
      skills: 'Technical Skills',
      uxResearch: 'UX Research',
      education: 'Education',
      languages: 'Languages',
      reading: 'Reading',
      writing: 'Writing',
      speaking: 'Speaking',
      portfolio: 'Portfolio',
      stack: 'Stack',
    };
  }
  return {
    summary: 'Perfil Profesional',
    experience: 'Experiencia Profesional',
    projects: 'Proyectos Destacados',
    skills: 'Habilidades Técnicas',
    uxResearch: 'Investigación UX',
    education: 'Educación',
    languages: 'Idiomas',
    reading: 'Lectura',
    writing: 'Escritura',
    speaking: 'Expresión oral',
    portfolio: 'Portafolio',
    stack: 'Stack',
  };
}

function renderCvHtml(content, lang) {
  const labels = getLabels(lang);
  const {
    author,
    education,
    experience,
    languageProficiencies,
    personalProjects,
    skillGroups,
    uxResearch,
  } = content;

  const experienceHtml = experience
    .map((item) => {
      const bullets = item.highlights
        .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
        .join('');
      const stackHtml =
        item.stack && item.stack.length > 0
          ? `<p class="exp-stack">${escapeHtml(labels.stack)}: ${escapeHtml(item.stack.join(' · '))}</p>`
          : '';
      return `
        <article class="exp-item${item.current ? ' is-current' : ''}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="exp-head">
            <div>
              <h3 class="exp-role">${escapeHtml(item.role)}</h3>
              <p class="exp-org">${escapeHtml(item.organization)}</p>
            </div>
            <span class="exp-period">${escapeHtml(item.period)}</span>
          </div>
          <ul class="exp-list">${bullets}</ul>
          ${stackHtml}
        </article>
      `;
    })
    .join('');

  const projectsHtml = personalProjects
    .map((proj) => {
      const urlHtml = proj.url
        ? `<a class="proj-link" href="${escapeHtml(proj.url)}">${escapeHtml(proj.url.replace(/^https?:\/\//, ''))} ↗</a>`
        : '';
      const stackHtml = proj.stack
        ? `<p class="proj-stack">${escapeHtml(proj.stack)}</p>`
        : '';
      return `
        <article class="proj-card">
          <div class="proj-head">
            <h3 class="proj-title">${escapeHtml(proj.title)}</h3>
            ${urlHtml}
          </div>
          <p class="proj-desc">${escapeHtml(proj.description)}</p>
          ${stackHtml}
        </article>
      `;
    })
    .join('');

  const skillsHtml = skillGroups
    .map((group) => {
      const chips = group.items
        .map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`)
        .join('');
      return `
        <div class="skill-group">
          <div class="skill-head">
            <h3 class="skill-cat">${escapeHtml(group.category)}</h3>
            <span class="skill-lvl">${escapeHtml(group.level)}</span>
          </div>
          <div class="chip-grid">${chips}</div>
        </div>
      `;
    })
    .join('');

  const researchHtml = uxResearch
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const languagesHtml = languageProficiencies
    .map(
      (item) => `
        <div class="lang-item">
          <h3 class="lang-name">${escapeHtml(item.name)}</h3>
          <dl class="lang-dl">
            <div><dt>${escapeHtml(labels.reading)}</dt><dd>${escapeHtml(item.reading)}</dd></div>
            <div><dt>${escapeHtml(labels.writing)}</dt><dd>${escapeHtml(item.writing)}</dd></div>
            <div><dt>${escapeHtml(labels.speaking)}</dt><dd>${escapeHtml(item.speaking)}</dd></div>
          </dl>
        </div>
      `,
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(author.fullName)} — CV (${lang.toUpperCase()})</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      width: 210mm;
      height: 297mm;
      background: #ffffff;
      color: #0f172a;
      font-family: "Noto Sans", "Liberation Sans", "Inter", system-ui, -apple-system, sans-serif;
      font-size: 8.6pt;
      line-height: 1.42;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .page {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 210mm;
      height: 297mm;
      overflow: hidden;
      background: #ffffff;
    }

    .accent-bar {
      height: 4px;
      width: 100%;
      background: linear-gradient(90deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
      flex-shrink: 0;
    }

    .header {
      padding: 13px 28px 11px;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      flex-shrink: 0;
    }

    .header-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
    }

    .eyebrow {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.5pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #2563eb;
      margin-bottom: 2px;
    }

    .name {
      font-size: 19.5pt;
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.08;
      color: #0b1120;
    }

    .role {
      margin-top: 2px;
      font-size: 9.4pt;
      font-weight: 600;
      color: #2563eb;
      letter-spacing: -0.01em;
    }

    .availability {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-top: 3px;
      padding: 3px 8px;
      border-radius: 4px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.6pt;
      font-weight: 600;
      color: #1d4ed8;
      white-space: nowrap;
    }

    .avail-dot {
      width: 5px;
      height: 5px;
      border-radius: 999px;
      background: #2563eb;
    }

    .contact-row {
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 7pt;
      color: #334155;
    }

    .contact-link {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #1e293b;
      font-weight: 500;
    }

    .contact-link svg {
      width: 10px;
      height: 10px;
      color: #2563eb;
      flex-shrink: 0;
    }

    .contact-link.primary {
      color: #1d4ed8;
    }

    .body {
      flex: 1;
      display: grid;
      grid-template-columns: minmax(0, 1.82fr) minmax(0, 1fr);
      gap: 0;
      min-height: 0;
    }

    .col-main {
      padding: 16px 20px 14px 28px;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .col-side {
      padding: 16px 24px 14px 16px;
      background: #fafbfd;
      border-left: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .sec-title {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.7pt;
      font-weight: 700;
      letter-spacing: 0.13em;
      text-transform: uppercase;
      color: #2563eb;
      padding-bottom: 3px;
      border-bottom: 1px solid #dbeafe;
      margin-bottom: 7px;
    }

    .summary {
      font-size: 7.75pt;
      line-height: 1.48;
      color: #334155;
    }

    .timeline {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 11px;
      padding-left: 11px;
      border-left: 1.25px solid #e2e8f0;
    }

    .exp-item {
      position: relative;
    }

    .timeline-dot {
      position: absolute;
      left: -15.6px;
      top: 4px;
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #ffffff;
      border: 1.5px solid #64748b;
    }

    .exp-item.is-current .timeline-dot {
      background: #2563eb;
      border-color: #2563eb;
      box-shadow: 0 0 0 2px #dbeafe;
    }

    .exp-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 3px;
    }

    .exp-role {
      font-size: 8.15pt;
      font-weight: 700;
      color: #0b1120;
      line-height: 1.2;
    }

    .exp-org {
      font-size: 7.1pt;
      font-weight: 500;
      color: #475569;
      margin-top: 1px;
    }

    .exp-period {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.4pt;
      font-weight: 600;
      color: #1d4ed8;
      background: #eff6ff;
      padding: 1.5px 5.5px;
      border-radius: 3px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .exp-list {
      padding-left: 10px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      color: #334155;
      font-size: 7.05pt;
      line-height: 1.34;
    }

    .exp-list li::marker {
      color: #2563eb;
    }

    .exp-stack {
      margin-top: 2.5px;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.2pt;
      color: #64748b;
    }

    .projects-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .proj-card {
      padding: 7.5px 10px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 2.5px solid #2563eb;
      border-radius: 4px;
    }

    .proj-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }

    .proj-title {
      font-size: 7.5pt;
      font-weight: 700;
      color: #0b1120;
      line-height: 1.22;
    }

    .proj-link {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.1pt;
      font-weight: 600;
      color: #2563eb;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .proj-desc {
      margin-top: 2px;
      font-size: 6.95pt;
      line-height: 1.32;
      color: #334155;
    }

    .proj-stack {
      margin-top: 2.5px;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.05pt;
      color: #64748b;
    }

    .skills-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .skill-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 1px 6px;
      margin-bottom: 4px;
    }

    .skill-cat {
      font-size: 7.55pt;
      font-weight: 700;
      color: #0b1120;
    }

    .skill-lvl {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 5.6pt;
      font-weight: 600;
      color: #2563eb;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }

    .chip-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 3.5px;
    }

    .chip {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      font-size: 6.75pt;
      font-weight: 500;
      color: #1e293b;
      line-height: 1.25;
    }

    .research-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 7.4pt;
      color: #334155;
    }

    .research-list li {
      position: relative;
      padding-left: 10px;
    }

    .research-list li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 5px;
      width: 4px;
      height: 4px;
      border-radius: 1px;
      background: #2563eb;
    }

    .edu-card {
      padding: 8px 10px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
    }

    .edu-degree {
      font-size: 7.8pt;
      font-weight: 700;
      color: #0b1120;
      line-height: 1.25;
    }

    .edu-school {
      margin-top: 2px;
      font-size: 7.2pt;
      line-height: 1.35;
      color: #475569;
    }

    .edu-period {
      margin-top: 4px;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.5pt;
      font-weight: 600;
      color: #2563eb;
    }

    .lang-wrap {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .lang-item {
      padding: 7px 9px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
    }

    .lang-name {
      font-size: 7.7pt;
      font-weight: 700;
      color: #0b1120;
      margin-bottom: 3px;
    }

    .lang-dl {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 6.8pt;
      line-height: 1.32;
    }

    .lang-dl > div {
      display: grid;
      grid-template-columns: 70px minmax(0, 1fr);
      gap: 5px;
      align-items: baseline;
    }

    .lang-dl dt {
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6pt;
      font-weight: 600;
      color: #64748b;
      white-space: nowrap;
    }

    .lang-dl dd {
      color: #1e293b;
      font-weight: 500;
    }

    .footer {
      padding: 8px 30px 10px;
      border-top: 1px solid #e2e8f0;
      background: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: "JetBrains Mono", "Liberation Mono", monospace;
      font-size: 6.5pt;
      color: #64748b;
      flex-shrink: 0;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="accent-bar"></div>

    <header class="header">
      <div class="header-top">
        <div>
          <p class="eyebrow">EDG4RT · EBG CREATIVE DESIGNS</p>
          <h1 class="name">${escapeHtml(author.fullName)}</h1>
          <p class="role">${escapeHtml(author.role)}</p>
        </div>
        <div class="availability">
          <span class="avail-dot" aria-hidden="true"></span>
          <span>${escapeHtml(author.location)}</span>
        </div>
      </div>

      <nav class="contact-row" aria-label="Contact">
        <a class="contact-link" href="${escapeHtml(author.mailtoUrl)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <span>${escapeHtml(author.email)}</span>
        </a>
        <a class="contact-link" href="${escapeHtml(author.telegramUrl)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          <span>Telegram: ${escapeHtml(author.telegramHandle)}</span>
        </a>
        <a class="contact-link primary" href="${PORTFOLIO_PUBLIC_URL}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span>${escapeHtml(labels.portfolio)}: ${PORTFOLIO_DISPLAY_URL}</span>
        </a>
      </nav>
    </header>

    <main class="body">
      <div class="col-main">
        <section>
          <h2 class="sec-title">${escapeHtml(labels.summary)}</h2>
          <p class="summary">${escapeHtml(author.cvStory)}</p>
        </section>

        <section>
          <h2 class="sec-title">${escapeHtml(labels.experience)}</h2>
          <div class="timeline">${experienceHtml}</div>
        </section>

        <section>
          <h2 class="sec-title">${escapeHtml(labels.projects)}</h2>
          <div class="projects-list">${projectsHtml}</div>
        </section>
      </div>

      <aside class="col-side">
        <section>
          <h2 class="sec-title">${escapeHtml(labels.skills)}</h2>
          <div class="skills-wrap">${skillsHtml}</div>
        </section>

        <section>
          <h2 class="sec-title">${escapeHtml(labels.uxResearch)}</h2>
          <ul class="research-list">${researchHtml}</ul>
        </section>

        <section>
          <h2 class="sec-title">${escapeHtml(labels.education)}</h2>
          <div class="edu-card">
            <h3 class="edu-degree">${escapeHtml(education.degree)}</h3>
            <p class="edu-school">${escapeHtml(education.institution)}</p>
            <p class="edu-period">${escapeHtml(education.period)}</p>
          </div>
        </section>

        <section>
          <h2 class="sec-title">${escapeHtml(labels.languages)}</h2>
          <div class="lang-wrap">${languagesHtml}</div>
        </section>
      </aside>
    </main>

    <footer class="footer">
      <span>${escapeHtml(author.fullName)} · EBG Creative Designs</span>
      <span>${escapeHtml(author.email)} · ${escapeHtml(author.telegramHandle)} · ${PORTFOLIO_DISPLAY_URL}</span>
    </footer>
  </div>
</body>
</html>`;
}

async function loadPlaywright() {
  for (const modPath of PLAYWRIGHT_CANDIDATES) {
    try {
      return await import(modPath);
    } catch {
      // try next candidate
    }
  }
  throw new Error('Could not locate playwright-core to render CV PDFs.');
}

function findChromePath() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

function countPdfPages(buffer) {
  const text = buffer.toString('latin1');
  const countMatch = text.match(/\/Type\s*\/Pages[\s\S]{0,120}?\/Count\s+(\d+)/);
  if (countMatch && countMatch[1]) {
    return Number(countMatch[1]);
  }
  const pageMatches = text.match(/\/Type\s*\/Page(?![sA-Za-z])/g) || [];
  return pageMatches.length;
}

async function main() {
  const vite = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  const { chromium } = await loadPlaywright();
  const executablePath = findChromePath();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const portfolioMod = await vite.ssrLoadModule('/src/data/portfolio.ts');
    const publicDir = path.resolve('public');
    fs.mkdirSync(publicDir, { recursive: true });

    const targets = [
      { lang: 'es', filename: 'CV-Edgar-Betancourt-ES.pdf' },
      { lang: 'en', filename: 'CV-Edgar-Betancourt-EN.pdf' },
    ];

    for (const target of targets) {
      const content = portfolioMod.getPortfolioContent(target.lang);
      const html = renderCvHtml(content, target.lang);
      const page = await browser.newPage({
        viewport: { width: 794, height: 1123 },
      });

      await page.setContent(html, { waitUntil: 'load' });
      const overflowCheck = await page.evaluate(() => {
        const pageEl = document.querySelector('.page');
        const colMain = document.querySelector('.col-main');
        const colSide = document.querySelector('.col-side');
        const body = document.querySelector('.body');
        if (!pageEl || !colMain || !colSide || !body) {
          return { ok: false, reason: 'missing layout nodes' };
        }
        return {
          ok:
            colMain.scrollHeight <= body.clientHeight + 2 &&
            colSide.scrollHeight <= body.clientHeight + 2 &&
            pageEl.scrollHeight <= pageEl.clientHeight + 2,
          mainH: colMain.scrollHeight,
          sideH: colSide.scrollHeight,
          bodyH: body.clientHeight,
          pageScrollH: pageEl.scrollHeight,
          pageClientH: pageEl.clientHeight,
        };
      });

      const outPath = path.join(publicDir, target.filename);
      const pdfBuffer = await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
      });

      await page.close();

      const pageCount = countPdfPages(pdfBuffer);
      const linkCount = (pdfBuffer.toString('latin1').match(/\/Subtype\s*\/Link/g) || []).length;
      process.stdout.write(
        `[CV:${target.lang.toUpperCase()}] ${target.filename} | ${pdfBuffer.length}B | pages=${pageCount} | links=${linkCount} | fit=${JSON.stringify(overflowCheck)}\n`,
      );

      if (pageCount !== 1 || !overflowCheck.ok) {
        throw new Error(
          `CV layout validation failed for ${target.filename}: pages=${pageCount}, fit=${JSON.stringify(overflowCheck)}`,
        );
      }
    }
  } finally {
    await browser.close();
    await vite.close();
  }
}

await main();
