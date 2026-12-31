#!/usr/bin/env node
/**
 * Compiles src/templates/*.html into public/*.html by inlining the
 * shared partials from src/partials/ and substituting {{VARIABLE}}
 * placeholders defined in each template's front matter.
 *
 * Runs automatically via the predev/prebuild npm hooks, so webpack
 * always copies freshly compiled HTML into dist/.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TEMPLATES_DIR = path.join(ROOT, 'src', 'templates');
const PARTIALS_DIR = path.join(ROOT, 'src', 'partials');
const OUT_DIR = path.join(ROOT, 'public');
const SITE_URL = 'https://duncanchestnut.github.io';

const NAV_PAGES = ['index', 'about', 'homelab', 'arch', 'hobbies'];

// Cache-busting token for static assets: the short git SHA when available
// (so the URL only changes when the build actually changes), otherwise a
// build timestamp.
function getBuildId() {
    try {
        return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
            .toString().trim();
    } catch {
        return String(Date.now());
    }
}

function parseFrontmatter(source) {
    const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (!match) return { meta: {}, body: source };
    const meta = {};
    for (const line of match[1].split(/\r?\n/)) {
        const idx = line.indexOf(':');
        if (idx === -1) continue;
        meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
    return { meta, body: source.slice(match[0].length) };
}

function loadPartial(name) {
    const file = path.join(PARTIALS_DIR, `${name}.html`);
    if (!fs.existsSync(file)) {
        throw new Error(`Unknown partial: "${name}" (expected src/partials/${name}.html)`);
    }
    return fs.readFileSync(file, 'utf8');
}

function inlinePartials(source) {
    return source.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, name) =>
        inlinePartials(loadPartial(name)));
}

function substitute(source, vars) {
    return source.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name) => {
        if (!(name in vars)) {
            throw new Error(`Unknown template variable: "${name}"`);
        }
        return vars[name];
    });
}
function buildPage(templateFile) {
    const { meta, body } = parseFrontmatter(fs.readFileSync(templateFile, 'utf8'));
    const page = path.basename(templateFile, '.html');

    const vars = {
        PAGE_TITLE: meta.title || page,
        BANNER_TITLE: meta.bannerTitle || meta.title || page,
        PAGE_SUBTITLE: meta.subtitle || '',
        META_DESCRIPTION: meta.description || '',
        OG_URL: `${SITE_URL}/${page}.html`,
        YEAR: String(new Date().getFullYear()),
        HEADER_MODIFIER: meta.header === 'home' ? ' home' : '',
        BUILD_ID: getBuildId(),
    };

    // Only the current page's nav link gets class="active"
    for (const link of NAV_PAGES) {
        vars[`ACTIVE_${link.toUpperCase()}`] = meta.active === link ? ' class="active"' : '';
    }

    const html = substitute(inlinePartials(body), vars);
    fs.writeFileSync(path.join(OUT_DIR, `${page}.html`), html);
    console.log(`  built public/${page}.html`);
}

if (!fs.existsSync(TEMPLATES_DIR)) {
    console.error(`Templates directory not found: ${TEMPLATES_DIR}`);
    process.exit(1);
}

console.log('Compiling templates...');
const templates = fs.readdirSync(TEMPLATES_DIR).filter((f) => f.endsWith('.html'));
if (templates.length === 0) {
    console.error(`No templates found in ${TEMPLATES_DIR}`);
    process.exit(1);
}
for (const file of templates) {
    buildPage(path.join(TEMPLATES_DIR, file));
}
console.log(`Template build complete: ${templates.length} pages.`);