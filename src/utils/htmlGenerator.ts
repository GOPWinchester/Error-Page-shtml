import {
  ERROR_PAGES,
  ErrorPageSpec,
  PALETTE_PRESETS,
  PageCopyOverride,
  SSI_VARIABLES,
  SsiVariableKey,
  StudioConfig,
} from '../data/errorPages';

export interface GenerateHtmlOptions {
  simulateSsi?: boolean;
  override?: PageCopyOverride;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '/';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    /^https?:\/\//i.test(trimmed)
  ) {
    return trimmed;
  }
  return '/';
}

/**
 * Custom rounded-geometric SVG digit paths inspired by the reference 404 artwork.
 * Each glyph lives in a 56x76 coordinate box (strokeWidth 11, round caps & joins),
 * with '0' featuring the signature central target dot.
 */
function renderDigitSvg(digit: string, xOffset: number, color: string): string {
  const stroke = `stroke="${color}" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  switch (digit) {
    case '0':
      return `<g transform="translate(${xOffset},0)">
        <rect x="6" y="7" width="44" height="62" rx="22" ${stroke}/>
        <circle cx="28" cy="38" r="6.8" fill="${color}"/>
      </g>`;
    case '1':
      return `<g transform="translate(${xOffset},0)">
        <path d="M16 20 L30 8 L30 68 M16 68 L44 68" ${stroke}/>
      </g>`;
    case '2':
      return `<g transform="translate(${xOffset},0)">
        <path d="M10 23 C10 11, 20 7, 29 7 C40 7, 47 13, 47 23 C47 34, 37 42, 11 68 L48 68" ${stroke}/>
      </g>`;
    case '3':
      return `<g transform="translate(${xOffset},0)">
        <path d="M11 16 C15 9, 22 7, 30 7 C40 7, 47 13, 47 22 C47 30, 41 36, 30 37 C42 38, 48 45, 48 54 C48 63, 40 69, 28 69 C19 69, 13 65, 9 59" ${stroke}/>
      </g>`;
    case '4':
      return `<g transform="translate(${xOffset},0)">
        <path d="M39 68 L39 8 L9 48 L49 48" ${stroke}/>
      </g>`;
    case '5':
      return `<g transform="translate(${xOffset},0)">
        <path d="M46 8 L14 8 L11 35 C15 31, 22 29, 29 29 C41 29, 48 37, 48 49 C48 61, 39 69, 26 69 C17 69, 11 65, 8 59" ${stroke}/>
      </g>`;
    case '6':
      return `<g transform="translate(${xOffset},0)">
        <path d="M42 12 C37 8, 31 7, 25 8 C14 11, 9 23, 9 41 C9 59, 17 69, 29 69 C41 69, 48 61, 48 50 C48 39, 40 32, 29 32 C19 32, 12 37, 10 45" ${stroke}/>
      </g>`;
    case '7':
      return `<g transform="translate(${xOffset},0)">
        <path d="M10 9 L48 9 L23 68" ${stroke}/>
      </g>`;
    case '8':
      return `<g transform="translate(${xOffset},0)">
        <rect x="11" y="7" width="34" height="29" rx="14.5" ${stroke}/>
        <rect x="8" y="36" width="40" height="33" rx="16.5" ${stroke}/>
      </g>`;
    case '9':
      return `<g transform="translate(${xOffset},0)">
        <path d="M14 64 C19 68, 25 69, 31 68 C42 65, 47 53, 47 35 C47 17, 39 7, 27 7 C15 7, 8 15, 8 26 C8 37, 16 44, 27 44 C37 44, 44 39, 46 31" ${stroke}/>
      </g>`;
    default:
      return '';
  }
}

function renderStatusCodeEmblem(code: number, color: string): string {
  const digits = String(code).split('');
  const digitWidth = 56;
  const gap = 14;
  const starMargin = 46;
  const totalDigitsWidth = digits.length * digitWidth + (digits.length - 1) * gap;
  const width = totalDigitsWidth + starMargin * 2;
  const height = 84;

  const digitMarkup = digits
    .map((d, idx) => renderDigitSvg(d, starMargin + idx * (digitWidth + gap), color))
    .join('');

  const starLeftX = 18;
  const starRightX = width - 18;

  return `<svg class="code-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="کد خطای ${code}" xmlns="http://www.w3.org/2000/svg">
    <path d="M${starLeftX} 29 L${starLeftX + 3.2} 36.2 L${starLeftX + 11} 37 L${starLeftX + 5.1} 42.1 L${starLeftX + 6.9} 49.8 L${starLeftX} 45.7 L${starLeftX - 6.9} 49.8 L${starLeftX - 5.1} 42.1 L${starLeftX - 11} 37 L${starLeftX - 3.2} 36.2 Z" fill="${color}" />
    <g transform="translate(0,4)">${digitMarkup}</g>
    <path d="M${starRightX} 29 L${starRightX + 3.2} 36.2 L${starRightX + 11} 37 L${starRightX + 5.1} 42.1 L${starRightX + 6.9} 49.8 L${starRightX} 45.7 L${starRightX - 6.9} 49.8 L${starRightX - 5.1} 42.1 L${starRightX - 11} 37 L${starRightX - 3.2} 36.2 Z" fill="${color}" />
  </svg>`;
}

export function getSimulatedSsiValues(
  page: ErrorPageSpec,
  config: StudioConfig
): Record<SsiVariableKey, string> {
  const host = config.siteName.trim()
    ? 'example.ir'
    : 'yourwebsite.ir';
  return {
    REDIRECT_STATUS: String(page.code),
    HTTP_HOST: host,
    REQUEST_URI: page.sampleUri,
    REMOTE_ADDR: '185.110.24.91',
    HTTP_REFERER: `https://${host}/`,
    HTTP_USER_AGENT: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0',
  };
}

function getSsiExpression(
  key: SsiVariableKey,
  page: ErrorPageSpec,
  config: StudioConfig,
  simulateSsi: boolean
): string {
  if (simulateSsi) {
    return escapeHtml(getSimulatedSsiValues(page, config)[key]);
  }
  const found = SSI_VARIABLES.find((v) => v.key === key);
  return found ? found.tag : '';
}

function renderSkylinePanoramaSvg(paletteId: StudioConfig['palette']): string {
  const p = PALETTE_PRESETS[paletteId];
  return `<svg class="horizon-svg" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="farCityGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.skylineFarTop}" />
        <stop offset="100%" stop-color="${p.skylineFarBottom}" />
      </linearGradient>
      <linearGradient id="nearCityGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.skylineNearTop}" />
        <stop offset="100%" stop-color="${p.skylineNearBottom}" />
      </linearGradient>
      <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.cloudBack}" />
        <stop offset="100%" stop-color="${p.cloudMid}" />
      </linearGradient>
    </defs>

    <!-- Soft Billowy Horizon Clouds -->
    <path fill="url(#cloudGrad)" d="M-20,360 L-20,165 C15,130 62,135 90,158 C116,105 182,82 238,118 C275,92 332,96 364,132 C398,112 452,118 476,154 C508,112 566,102 612,134 C644,98 708,92 746,126 C778,86 842,76 894,112 C936,88 996,98 1026,136 C1068,108 1126,112 1156,144 C1194,104 1264,98 1312,132 C1356,110 1412,118 1460,152 L1460,360 Z" />

    <!-- Far City Skyline Silhouette -->
    <path fill="url(#farCityGrad)" opacity="0.82" d="M-10,360 L-10,205 L28,205 L28,170 L42,170 L42,140 L74,140 L74,178 L98,178 L98,195 L132,195 L132,158 L166,158 L166,184 L196,184 L196,146 L214,146 L214,126 L232,126 L232,146 L252,146 L252,192 L294,192 L294,162 L322,162 L322,132 L360,132 L360,174 L390,174 L390,196 L434,196 L434,166 L462,166 L462,148 L492,148 L492,188 L528,188 L528,154 L564,154 L564,176 L598,176 L598,136 L622,136 L622,112 L638,112 L638,136 L662,136 L662,192 L706,192 L706,160 L746,160 L746,184 L782,184 L782,128 L800,128 L800,96 L814,96 L814,128 L836,128 L836,174 L878,174 L878,196 L916,196 L916,156 L958,156 L958,182 L996,182 L996,144 L1042,144 L1042,170 L1082,170 L1082,138 L1120,138 L1120,180 L1158,180 L1158,152 L1196,152 L1196,176 L1234,176 L1234,132 L1272,132 L1272,164 L1312,164 L1312,146 L1356,146 L1356,182 L1392,182 L1392,158 L1450,158 L1450,360 Z" />

    <!-- Near Detailed Urban Skyline -->
    <path fill="url(#nearCityGrad)" d="M-10,360 L-10,224 L20,224 L20,192 L58,192 L58,218 L86,218 L86,182 L116,182 L116,204 L148,204 L148,166 L184,166 L184,212 L214,212 L214,178 L254,178 L254,226 L284,226 L284,198 L330,198 L330,148 L342,148 L342,134 L388,134 L388,154 L412,154 L412,216 L454,216 L454,186 L498,186 L498,210 L534,210 L534,170 L562,170 L562,196 L592,196 L592,222 L630,222 L630,178 L666,178 L666,154 L696,154 L696,192 L726,192 L726,164 L758,164 L758,202 L790,202 L790,148 L804,148 L804,122 L818,122 L818,148 L832,148 L832,182 L866,182 L866,222 L904,222 L904,190 L946,190 L946,212 L982,212 L982,162 L1022,162 L1022,146 L1054,146 L1054,176 L1088,176 L1088,156 L1128,156 L1128,208 L1166,208 L1166,174 L1208,174 L1208,196 L1246,196 L1246,158 L1284,158 L1284,188 L1320,188 L1320,166 L1362,166 L1362,204 L1404,204 L1404,180 L1450,180 L1450,360 Z" />

    <!-- Subtle Antenna Spires -->
    <g stroke="${p.skylineNearTop}" stroke-width="2.5" stroke-linecap="round" opacity="0.85">
      <line x1="223" y1="126" x2="223" y2="108" />
      <line x1="630" y1="112" x2="630" y2="94" />
      <line x1="811" y1="122" x2="811" y2="96" />
      <line x1="1038" y1="146" x2="1038" y2="128" />
    </g>

    <!-- Foreground Dark Plum Grass & Botanical Foliage Silhouette -->
    <path fill="${p.foliage}" d="M-10,360 L-10,278 L8,266 L16,280 L30,262 L40,279 L56,268 L68,282 L88,260 L102,278 L118,266 L134,280 L152,258 L164,276 L186,264 L198,278 L212,248 L220,256 L228,244 L236,274 L256,262 L272,280 L294,264 L310,280 L330,256 L346,276 L364,264 L384,282 L406,262 L424,278 L444,266 L462,280 L482,258 L498,276 L516,250 L526,264 L538,246 L546,276 L568,264 L584,280 L606,262 L624,278 L646,264 L664,282 L688,260 L704,278 L724,266 L742,280 L764,256 L782,276 L802,262 L820,280 L842,264 L860,278 L882,254 L896,276 L918,264 L936,280 L958,260 L976,278 L998,248 L1008,264 L1020,242 L1030,274 L1052,262 L1072,280 L1094,264 L1112,278 L1136,258 L1154,276 L1176,264 L1196,282 L1218,262 L1236,278 L1258,264 L1278,280 L1300,258 L1318,276 L1340,262 L1358,278 L1382,264 L1400,280 L1422,262 L1450,278 L1450,360 Z" />

    <!-- Delicate Leafy Botanical Sprigs (Matching Reference Detail) -->
    <g fill="${p.foliage}">
      <ellipse cx="212" cy="240" rx="5.5" ry="9" transform="rotate(-24 212 240)" />
      <ellipse cx="226" cy="236" rx="5.5" ry="9" transform="rotate(22 226 236)" />
      <ellipse cx="219" cy="227" rx="4.5" ry="8" />
      <ellipse cx="520" cy="240" rx="5" ry="8.5" transform="rotate(-22 520 240)" />
      <ellipse cx="534" cy="238" rx="5" ry="8.5" transform="rotate(24 534 238)" />
      <ellipse cx="1006" cy="236" rx="5.5" ry="9" transform="rotate(-20 1006 236)" />
      <ellipse cx="1020" cy="232" rx="5.5" ry="9" transform="rotate(25 1020 232)" />
      <ellipse cx="1013" cy="223" rx="4.5" ry="8" />
    </g>

    <!-- Solid Deep Twilight Ground Base -->
    <rect x="0" y="318" width="1440" height="44" fill="${p.groundBase}" />
  </svg>`;
}

export function generateErrorPageHtml(
  page: ErrorPageSpec,
  config: StudioConfig,
  options: GenerateHtmlOptions = {}
): string {
  const simulateSsi = options.simulateSsi ?? false;
  const override = options.override ?? {};
  const palette = PALETTE_PRESETS[config.palette] ?? PALETTE_PRESETS['sunset-plum'];

  const persianTitle = (override.persianTitle ?? page.persianTitle).trim() || page.persianTitle;
  const slogan = (override.slogan ?? page.slogan).trim() || page.slogan;
  const description = (override.description ?? page.description).trim() || page.description;
  const primaryCtaLabel =
    (override.primaryCtaLabel ?? page.primaryCtaLabel).trim() || page.primaryCtaLabel;

  const safeHomeUrl = escapeHtml(sanitizeUrl(config.homeUrl));
  const safeSiteName = config.siteName.trim() ? escapeHtml(config.siteName.trim()) : '';
  const safeSupportEmail = config.supportEmail.trim()
    ? escapeHtml(config.supportEmail.trim())
    : '';

  const enabledSsiEntries = SSI_VARIABLES.filter((v) => config.enabledSsi[v.key]);
  const hasTechnicalPanel = config.showTechnicalPanel && enabledSsiEntries.length > 0;

  const fontLinkTag = config.includeGoogleFont
    ? `\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap" rel="stylesheet">`
    : '';

  const fontFamilyStack = config.includeGoogleFont
    ? `'Vazirmatn', Tahoma, 'Segoe UI', system-ui, -apple-system, sans-serif`
    : `Tahoma, 'Segoe UI', system-ui, -apple-system, sans-serif`;

  const hostBrandMarkup = safeSiteName
    ? `<a class="brand-link" href="${safeHomeUrl}">${safeSiteName}</a>`
    : config.enabledSsi.HTTP_HOST
      ? `<a class="brand-link" href="${safeHomeUrl}" dir="ltr">${getSsiExpression('HTTP_HOST', page, config, simulateSsi)}</a>`
      : '';

  const primaryActionMarkup =
    page.secondaryAction === 'reload'
      ? `<button type="button" class="btn-primary" onclick="window.location.reload()">${escapeHtml(primaryCtaLabel)}</button>
         <a class="btn-secondary" href="${safeHomeUrl}">صفحه اصلی</a>`
      : page.secondaryAction === 'back'
        ? `<a class="btn-primary" href="${safeHomeUrl}">${escapeHtml(primaryCtaLabel)}</a>
           <button type="button" class="btn-secondary" onclick="if(history.length>1){history.back()}else{window.location.href='${safeHomeUrl}'}">بازگشت به صفحه قبل</button>`
        : `<a class="btn-primary" href="${safeHomeUrl}">${escapeHtml(primaryCtaLabel)}</a>`;

  const supportLinkMarkup = safeSupportEmail
    ? `<a class="support-link" href="mailto:${safeSupportEmail}?subject=${encodeURIComponent(`گزارش خطای ${page.code}`)}">تماس با پشتیبانی (${safeSupportEmail})</a>`
    : '';

  const ssiRowsMarkup = enabledSsiEntries
    .map((item) => {
      const value = getSsiExpression(item.key, page, config, simulateSsi);
      return `          <div class="tech-row">
            <dt class="tech-label">${escapeHtml(item.label)} <span class="tech-var" dir="ltr">${item.englishLabel}</span></dt>
            <dd class="tech-val" dir="ltr" data-ssi="${item.key}">${value}</dd>
          </div>`;
    })
    .join('\n');

  const technicalSectionMarkup = hasTechnicalPanel
    ? `
    <footer class="tech-footer">
      <div class="tech-shell">
        <button type="button" class="tech-toggle" id="techToggle" aria-expanded="false" aria-controls="techPanel">
          <span>جزئیات فنی درخواست</span>
          <svg class="chevron" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>
        </button>
        <div class="tech-panel" id="techPanel" hidden>
          <dl class="tech-grid">
${ssiRowsMarkup}
          </dl>
          <div class="tech-actions">
            <button type="button" class="copy-btn" id="copyDiagBtn">کپی اطلاعات فنی برای پشتیبانی</button>
            ${supportLinkMarkup}
          </div>
        </div>
      </div>
    </footer>`
    : safeSupportEmail
      ? `
    <footer class="tech-footer">
      <div class="tech-shell">${supportLinkMarkup}</div>
    </footer>`
      : '';

  const inlineScriptMarkup = hasTechnicalPanel
    ? `
  <script>
    (function () {
      var toggle = document.getElementById('techToggle');
      var panel = document.getElementById('techPanel');
      var copyBtn = document.getElementById('copyDiagBtn');
      if (toggle && panel) {
        toggle.addEventListener('click', function () {
          var expanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', String(!expanded));
          panel.hidden = expanded;
        });
      }
      var vals = document.querySelectorAll('[data-ssi]');
      for (var i = 0; i < vals.length; i++) {
        var txt = (vals[i].textContent || '').trim();
        if (!txt || txt === '(none)') {
          vals[i].textContent = '—';
        }
      }
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var lines = ['HTTP Error ${page.code} (${page.englishName})'];
          for (var j = 0; j < vals.length; j++) {
            var key = vals[j].getAttribute('data-ssi');
            lines.push(key + ': ' + (vals[j].textContent || '').trim());
          }
          var report = lines.join('\\n');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(report).then(function () {
              copyBtn.textContent = 'اطلاعات فنی کپی شد ✓';
              setTimeout(function () {
                copyBtn.textContent = 'کپی اطلاعات فنی برای پشتیبانی';
              }, 2200);
            });
          }
        });
      }
    })();
  </script>`
    : '';

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>خطای ${page.code} | ${escapeHtml(persianTitle)}</title>${fontLinkTag}
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }
    body {
      font-family: ${fontFamilyStack};
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: ${palette.groundBase};
      color: ${palette.headingColor};
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    .scene {
      position: relative;
      flex: 1 0 auto;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: ${palette.groundBase};
      overflow-x: hidden;
    }
    .sky-canvas {
      position: relative;
      flex: 1 0 auto;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: linear-gradient(
        180deg,
        ${palette.skyTop} 0%,
        ${palette.skyUpperMid} 34%,
        ${palette.skyLowerMid} 68%,
        ${palette.skyHorizon} 100%
      );
      overflow: hidden;
    }
    .sky-streaks {
      position: absolute;
      inset: 0 0 auto 0;
      width: 100%;
      height: 52%;
      pointer-events: none;
      z-index: 1;
    }
    .top-bar {
      position: relative;
      z-index: 3;
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 16px 24px 0;
      display: flex;
      justify-content: center;
      min-height: 38px;
    }
    .brand-link {
      color: ${palette.headingColor};
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 700;
      opacity: 0.82;
      transition: opacity 0.2s ease;
    }
    .brand-link:hover { opacity: 1; }
    .hero {
      position: relative;
      z-index: 3;
      width: 100%;
      max-width: 640px;
      margin: 0 auto;
      padding: clamp(12px, 3vh, 34px) 24px clamp(12px, 2vh, 22px);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .code-wrap {
      margin-bottom: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .code-svg {
      max-width: min(82vw, 276px);
      height: auto;
      display: block;
    }
    .error-title {
      font-size: clamp(1.3rem, 3vw, 1.75rem);
      font-weight: 800;
      color: ${palette.headingColor};
      line-height: 1.38;
      margin-bottom: 5px;
      text-wrap: balance;
    }
    .error-en {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: ${palette.headingColor};
      opacity: 0.68;
      margin-bottom: 12px;
    }
    .error-slogan {
      font-size: clamp(0.98rem, 2.1vw, 1.12rem);
      font-weight: 700;
      color: ${palette.sloganColor};
      line-height: 1.65;
      margin-bottom: 8px;
      text-wrap: balance;
    }
    .error-desc {
      font-size: 0.92rem;
      line-height: 1.85;
      color: ${palette.bodyColor};
      max-width: 490px;
      margin-bottom: 20px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 10px 26px;
      border-radius: 9px;
      background: ${palette.accentPrimary};
      color: #ffffff;
      font-family: inherit;
      font-size: 0.92rem;
      font-weight: 700;
      text-decoration: none;
      border: none;
      cursor: pointer;
      box-shadow: 0 10px 24px -10px rgba(74, 29, 87, 0.55);
      transition: background 0.18s ease, transform 0.18s ease;
    }
    .btn-primary:hover {
      background: ${palette.accentHover};
      transform: translateY(-1px);
    }
    .btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 10px 20px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.58);
      color: ${palette.headingColor};
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 700;
      text-decoration: none;
      border: 1.5px solid rgba(110, 36, 124, 0.28);
      cursor: pointer;
      transition: background 0.18s ease, border-color 0.18s ease;
    }
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.86);
      border-color: rgba(110, 36, 124, 0.5);
    }
    .horizon {
      position: relative;
      z-index: 2;
      width: 100%;
      margin-top: auto;
      line-height: 0;
    }
    .horizon-svg {
      display: block;
      width: 100%;
      height: clamp(145px, 26vh, 245px);
    }
    .tech-footer {
      position: relative;
      z-index: 3;
      background: ${palette.groundBase};
      padding: 6px 20px 22px;
      flex-shrink: 0;
    }
    .tech-shell {
      max-width: 720px;
      margin: 0 auto;
      text-align: center;
    }
    .tech-toggle {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid ${palette.cardBorder};
      color: ${palette.cardMuted};
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      padding: 7px 15px;
      border-radius: 8px;
      cursor: pointer;
      transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;
    }
    .tech-toggle:hover {
      color: ${palette.cardText};
      border-color: rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.05);
    }
    .tech-toggle[aria-expanded="true"] .chevron {
      transform: rotate(180deg);
    }
    .chevron { transition: transform 0.2s ease; }
    .tech-panel {
      margin-top: 14px;
      background: ${palette.cardBg};
      border: 1px solid ${palette.cardBorder};
      border-radius: 12px;
      padding: 16px 18px;
      text-align: right;
    }
    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px 18px;
    }
    .tech-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tech-label {
      font-size: 0.78rem;
      color: ${palette.cardMuted};
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .tech-var {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.7rem;
      opacity: 0.75;
    }
    .tech-val {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.8rem;
      color: ${palette.cardText};
      word-break: break-all;
      line-height: 1.5;
    }
    .tech-actions {
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .copy-btn {
      background: rgba(255, 255, 255, 0.1);
      color: ${palette.cardText};
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 7px;
      padding: 7px 14px;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.18s ease;
    }
    .copy-btn:hover { background: rgba(255, 255, 255, 0.18); }
    .support-link {
      color: ${palette.cardMuted};
      font-size: 0.8rem;
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    .support-link:hover { color: ${palette.cardText}; }
    @media (max-width: 600px) {
      .hero { padding-top: 14px; }
      .error-desc { font-size: 0.88rem; }
      .actions { width: 100%; }
      .btn-primary, .btn-secondary { width: 100%; }
      .horizon-svg { height: 155px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; }
    }
  </style>
</head>
<body>
  <div class="scene">
    <div class="sky-canvas">
      <svg class="sky-streaks" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,78 240,86 0,98" fill="#ffffff" opacity="0.82" />
        <polygon points="1440,68 955,84 1440,94" fill="#ffffff" opacity="0.85" />
        <polygon points="1095,256 1345,256 1392,268 1132,266" fill="#ffffff" opacity="0.72" />
        <polygon points="18,274 78,274 62,282 18,282" fill="#ffffff" opacity="0.62" />
      </svg>

      <header class="top-bar">
        ${hostBrandMarkup}
      </header>

      <main class="hero">
        <div class="code-wrap">
          ${renderStatusCodeEmblem(page.code, palette.headingColor)}
        </div>
        <h1 class="error-title">${escapeHtml(persianTitle)}</h1>
        ${config.showEnglishSubtitle ? `<p class="error-en" dir="ltr">${escapeHtml(page.englishName)}</p>` : ''}
        <p class="error-slogan">«${escapeHtml(slogan)}»</p>
        <p class="error-desc">${escapeHtml(description)}</p>
        <div class="actions">
          ${primaryActionMarkup}
        </div>
      </main>

      <div class="horizon">
        ${renderSkylinePanoramaSvg(config.palette)}
      </div>
    </div>
${technicalSectionMarkup}
  </div>${inlineScriptMarkup}
</body>
</html>
`;
}

export function generateHtaccessSnippet(extension: 'shtml' | 'html' = 'shtml'): string {
  const header = [
    '# Custom cPanel Error Pages (HTTP 400 - 510)',
    '# Add these rules to your public_html/.htaccess file',
    '',
  ];
  const rules = ERROR_PAGES.map(
    (p) => `ErrorDocument ${p.code} /${p.code}.${extension}`
  );
  return [...header, ...rules, ''].join('\n');
}

export function generateCpanelReadme(extension: 'shtml' | 'html' = 'shtml'): string {
  return [
    'راهنمای نصب صفحات خطای اختصاصی در سی‌پنل (cPanel)',
    '================================================',
    '',
    'روش اول (ساده‌ترین روش - از طریق بخش Error Pages سی‌پنل):',
    '1. وارد کنترل‌پنل سی‌پنل (cPanel) خود شوید.',
    '2. در بخش Advanced روی گزینه Error Pages کلیک کنید.',
    '3. دامنه مورد نظر را انتخاب کنید و روی کد خطای دلخواه (مثلاً 404 Not Found) بزنید.',
    '4. محتوای فایل هم‌نام (مثلاً 404.shtml) را کپی کرده و در ویرایشگر قرار دهید و Save کنید.',
    '',
    'روش دوم (آپلود یکجا همه ۳۰ صفحه در File Manager):',
    `1. تمام فایل‌های 400.${extension} تا 510.${extension} را در ریشه سایت (public_html) آپلود کنید.`,
    '2. خطوط موجود در فایل htaccess-error-pages.txt را به فایل .htaccess اضافه کنید.',
    '',
    'نکته مهم درباره متغیرهای SSI سی‌پنل:',
    'برای اینکه متغیرهای <!--#echo var="..." --> توسط سرور آپاچی اجرا شوند، پسوند فایل‌ها باید .shtml باشد (یا مستقیماً در بخش Error Pages سی‌پنل ذخیره شوند).',
    '',
  ].join('\n');
}

export function formatBytesKb(text: string): string {
  const bytes = new TextEncoder().encode(text).length;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
