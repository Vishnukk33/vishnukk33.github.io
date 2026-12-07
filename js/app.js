import { PROFILE, KNOWLEDGE_CHUNKS, SUGGESTED_QUESTIONS } from '../data/profile.js';
import {
MODEL_CONFIG,
detectWebGPU,
LocalLLMClient,
} from './local-llm.js';
const THEME_STORAGE_KEY = 'vk-theme';
const ENABLE_LOCAL_LLM = false;
function el(tag, attrs = {}, children = []) {
const node = document.createElement(tag);
for (const [key, value] of Object.entries(attrs)) {
if (value === null || value === undefined || value === false) continue;
if (key === 'className') {
node.className = value;
} else if (key === 'text') {
node.textContent = String(value);
} else if (key === 'dataset' && typeof value === 'object') {
for (const [dk, dv] of Object.entries(value)) {
node.dataset[dk] = String(dv);
}
} else if (key.startsWith('on') && typeof value === 'function') {
node.addEventListener(key.slice(2).toLowerCase(), value);
} else if (value === true) {
node.setAttribute(key, '');
} else {
node.setAttribute(key, String(value));
}
}
const list = Array.isArray(children) ? children : [children];
for (const child of list) {
if (child === null || child === undefined || child === false) continue;
if (typeof child === 'string' || typeof child === 'number') {
node.appendChild(document.createTextNode(String(child)));
} else if (child instanceof Node) {
node.appendChild(child);
}
}
return node;
}
function createLink(href, children, { external = null, className = '', ariaLabel = '' } = {}) {
const isExternal =
external !== null ? Boolean(external) : /^https?:\/\//i.test(String(href || ''));
const attrs = { href };
if (className) attrs.className = className;
if (ariaLabel) attrs['aria-label'] = ariaLabel;
if (isExternal) {
attrs.target = '_blank';
attrs.rel = 'noopener noreferrer';
}
return el('a', attrs, children);
}
function setupThemeToggle() {
const btn = document.getElementById('theme-toggle');
if (!btn) return;
const syncButton = () => {
const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const next = current === 'dark' ? 'light' : 'dark';
btn.textContent = current === 'dark' ? 'Light' : 'Dark';
btn.setAttribute('aria-label', `Switch to ${next} mode`);
btn.setAttribute('aria-pressed', String(current === 'dark'));
};
syncButton();
btn.addEventListener('click', () => {
const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const next = current === 'dark' ? 'light' : 'dark';
document.documentElement.dataset.theme = next;
try {
window.localStorage.setItem(THEME_STORAGE_KEY, next);
} catch {
}
syncButton();
});
}
function buildSectionHeader(id, title, kicker) {
return el('div', { className: 'section-header' }, [
el('h2', { id, className: 'section-title', text: title }),
kicker ? el('span', { className: 'section-kicker', text: kicker }) : null,
]);
}
function buildHeroSection() {
const bioNodes = PROFILE.bio.map((paragraph) => el('p', { text: paragraph }));
const linkItems = PROFILE.links.map((item) => {
const labelSpan = el('span', { className: 'link-label', text: `${item.label}:` });
const displaySpan = el('span', { text: item.display });
return el('li', {}, [
createLink(item.url, [labelSpan, displaySpan], {
external: item.external,
}),
]);
});
return el('section', { className: 'hero', 'aria-labelledby': 'hero-name' }, [
el('p', {
className: 'hero-eyebrow',
text: `${PROFILE.role} / ${PROFILE.location}`,
}),
el('h1', { id: 'hero-name', className: 'hero-name', text: PROFILE.name }),
el('p', { className: 'hero-tagline', text: PROFILE.tagline }),
el('div', { className: 'hero-bio' }, bioNodes),
el('div', { className: 'currently-block' }, [
el('span', { className: 'currently-label', text: 'Currently' }),
el('p', { className: 'currently-text', text: PROFILE.currently }),
]),
el('ul', { className: 'hero-links', 'aria-label': 'Contact and profiles' }, linkItems),
]);
}
function formatLatency(ms) {
if (typeof ms !== 'number' || Number.isNaN(ms)) return '0 ms';
if (ms >= 1000) return `${(ms / 1000).toFixed(2)} s`;
if (ms < 1) return '<1 ms';
return `${Math.round(ms)} ms`;
}
function buildAskSection() {
const client = new LocalLLMClient();
let isLoadingModel = false;
let isGenerating = false;
let estimatedMB = MODEL_CONFIG.approxSizeMB;
const modeDot = el('span', { className: 'mode-dot', 'aria-hidden': 'true' });
const modeLabel = el('span', { text: 'Not loaded' });
const modeBadge = el('span', { className: 'mode-badge' }, [modeDot, modeLabel]);
const capabilityEl = el('div', { className: 'llm-capability' }, [
'Checking browser WebGPU support... ',
createLink(MODEL_CONFIG.hfUrl, MODEL_CONFIG.label, { external: true }),
]);
const loadBtn = el('button', {
type: 'button',
className: 'llm-load-btn',
text: `Load tiny LLM in browser (~${MODEL_CONFIG.approxSizeMB} MB)`,
});
const progressMsgEl = el('span', { text: 'Preparing model runtime...' });
const progressMetaEl = el('span', { text: '0%' });
const progressBar = el('progress', {
className: 'llm-progress',
value: '0',
max: '100',
'aria-label': 'Local LLM download progress',
});
const progressWrap = el('div', { className: 'llm-progress-wrap is-hidden' }, [
el('div', { className: 'llm-progress-header' }, [progressMsgEl, progressMetaEl]),
progressBar,
]);
const inputEl = el('input', {
id: 'ask-input',
type: 'text',
className: 'llm-input',
placeholder: 'Ask about vLLM, Basalt, ServiceNow agents, MCP, Equifax, or stack...',
autocomplete: 'off',
maxlength: '280',
});
const submitBtn = el('button', {
type: 'submit',
className: 'llm-submit-btn',
text: 'Ask',
});
const stopBtn = el('button', {
type: 'button',
className: 'llm-stop-btn is-hidden',
text: 'Stop',
});
const noticeEl = el('div', {
className: 'llm-notice is-hidden',
role: 'status',
});
const answerEl = el('p', {
className: 'llm-answer-text llm-answer-text--placeholder',
text: 'Pick a prompt or ask a question below. Clicking Ask downloads Qwen3-0.6B once (~543 MB, cached in your browser) and streams answers locally on your device.',
});
const telemetryEl = el('div', { className: 'llm-telemetry' }, [
el('span', { text: 'runtime: idle (opt-in)' }),
el('span', { text: 'grounded on data/profile.js' }),
]);
const updateModeUI = () => {
const ready = client.isReady();
const device = client.getDevice();
const deviceLabel = device === 'webgpu' ? 'WebGPU' : 'WASM';
if (ready) {
modeBadge.className = 'mode-badge mode-badge--local';
modeLabel.textContent = `Qwen3-0.6B (${deviceLabel})`;
} else if (isLoadingModel) {
modeBadge.className = 'mode-badge';
modeLabel.textContent = 'Loading...';
} else {
modeBadge.className = 'mode-badge';
modeLabel.textContent = 'Not loaded';
}
};
const setNotice = (message) => {
if (!message) {
noticeEl.textContent = '';
noticeEl.classList.add('is-hidden');
return;
}
noticeEl.textContent = message;
noticeEl.classList.remove('is-hidden');
};
const setTelemetry = (items) => {
telemetryEl.replaceChildren();
for (const item of items) {
if (!item) continue;
telemetryEl.appendChild(el('span', { text: item }));
}
};
const setBusy = (busy) => {
isGenerating = busy;
submitBtn.disabled = busy;
inputEl.disabled = busy;
if (busy) {
stopBtn.classList.remove('is-hidden');
} else {
stopBtn.classList.add('is-hidden');
}
};
const ensureModelLoaded = async () => {
if (client.isReady()) return true;
if (isLoadingModel) return false;
isLoadingModel = true;
updateModeUI();
loadBtn.disabled = true;
loadBtn.textContent = 'Loading local model...';
setNotice('');
let displayedPct = 2;
let targetPct = 8;
let currentStage = 'importing';
let lastLoadedMB = 0;
let lastTotalMB = estimatedMB;
progressWrap.classList.remove('is-hidden');
progressBar.value = displayedPct;
progressMsgEl.textContent = 'Loading Transformers.js v3 runtime...';
progressMetaEl.textContent = `${Math.round(displayedPct)}%`;
const progressTimer = window.setInterval(() => {
const ceiling = currentStage === 'initializing' ? 97 : 83;
if (displayedPct < targetPct) {
const delta = targetPct - displayedPct;
const step = Math.max(0.45, Math.min(2.4, delta * 0.16));
displayedPct = Math.min(targetPct, displayedPct + step);
} else if (displayedPct < ceiling) {
const remaining = ceiling - displayedPct;
const trickle = Math.max(0.12, remaining * 0.025);
displayedPct = Math.min(ceiling, displayedPct + trickle);
}
const shown = Math.round(displayedPct);
progressBar.value = shown;
if (currentStage === 'downloading' && lastTotalMB > 0 && lastLoadedMB > 0) {
progressMetaEl.textContent = `${lastLoadedMB} / ${lastTotalMB} MB (${shown}%)`;
} else {
progressMetaEl.textContent = `${shown}%`;
}
}, 120);
try {
const info = await client.load((progress) => {
const pct = typeof progress.percent === 'number' ? Math.max(0, Math.min(98, progress.percent)) : 0;
currentStage = progress.stage || currentStage;
if (typeof progress.loadedMB === 'number') lastLoadedMB = progress.loadedMB;
if (typeof progress.totalMB === 'number' && progress.totalMB > 0) lastTotalMB = progress.totalMB;
if (currentStage === 'fallback') {
displayedPct = 5;
targetPct = 10;
} else {
targetPct = Math.max(targetPct, pct);
}
progressMsgEl.textContent = progress.message || 'Downloading model weights...';
});
window.clearInterval(progressTimer);
const devLabel = info.device === 'webgpu' ? 'WebGPU' : 'WASM';
const sec = (info.loadTimeMs / 1000).toFixed(1);
progressBar.value = 100;
progressMsgEl.textContent = `Ready locally on ${devLabel} in ${sec}s (cached in browser).`;
progressMetaEl.textContent = '100%';
loadBtn.textContent = `Loaded (${devLabel})`;
setTelemetry([`runtime: ${devLabel}`, `loaded in ${sec}s`, 'grounded on data/profile.js']);
return true;
} catch (err) {
window.clearInterval(progressTimer);
const msg = err && err.message ? err.message : 'Unable to download or initialize local model.';
setNotice(msg);
progressWrap.classList.add('is-hidden');
loadBtn.disabled = false;
loadBtn.textContent = `Retry local LLM (~${estimatedMB} MB)`;
return false;
} finally {
window.clearInterval(progressTimer);
isLoadingModel = false;
updateModeUI();
}
};
const runQuery = async (rawQuery) => {
const query = String(rawQuery || '').trim();
if (!query || isGenerating || isLoadingModel) return;
setNotice('');
if (!client.isReady()) {
answerEl.classList.remove('llm-answer-text--placeholder');
answerEl.textContent = 'Loading Qwen3-0.6B locally in your browser before answering...';
const loaded = await ensureModelLoaded();
if (!loaded) {
answerEl.classList.add('llm-answer-text--placeholder');
answerEl.textContent = 'Local model could not be loaded in this browser. Check the notice above or retry.';
return;
}
}
setBusy(true);
answerEl.classList.remove('llm-answer-text--placeholder');
answerEl.textContent = 'Generating locally in browser...';
const devLabel = client.getDevice() === 'webgpu' ? 'WebGPU' : 'WASM';
setTelemetry([`runtime: ${devLabel}`, 'status: streaming...']);
try {
const result = await client.ask(query, KNOWLEDGE_CHUNKS, (partialText) => {
if (partialText) {
answerEl.textContent = partialText;
}
});
answerEl.textContent = result.text;
const topicsText =
result.matchedTopics.length > 0
? `topics: ${result.matchedTopics.join(', ')}`
: 'topics: general';
const finalDevice = result.device === 'webgpu' ? 'WebGPU' : 'WASM';
setTelemetry([
`runtime: ${finalDevice}`,
topicsText,
`latency: ${formatLatency(result.latencyMs)}`,
`${result.tokensPerSec} tok/s`,
]);
} catch (err) {
const reason = err && err.message ? err.message : 'Local inference failed.';
setNotice(reason);
answerEl.classList.add('llm-answer-text--placeholder');
answerEl.textContent = 'Generation stopped due to a runtime error. See notice above.';
} finally {
setBusy(false);
}
};
stopBtn.addEventListener('click', () => {
client.abort();
});
loadBtn.addEventListener('click', async () => {
const loaded = await ensureModelLoaded();
if (loaded && inputEl.value.trim()) {
await runQuery(inputEl.value.trim());
}
});
const starterButtons = SUGGESTED_QUESTIONS.map((question) =>
el('button', {
type: 'button',
className: 'starter-btn',
text: question,
onClick: () => {
inputEl.value = question;
runQuery(question);
},
})
);
const formEl = el(
'form',
{
className: 'llm-form',
onSubmit: (event) => {
event.preventDefault();
runQuery(inputEl.value);
},
},
[
el('label', { for: 'ask-input', className: 'sr-only', text: 'Ask a question about Vishnu Krishnan' }),
inputEl,
submitBtn,
stopBtn,
]
);
detectWebGPU().then((gpu) => {
let hintText = '';
if (gpu.supported && gpu.fp16) {
estimatedMB = MODEL_CONFIG.approxSizeMB;
hintText = `${gpu.label} ready (~${estimatedMB} MB, q4f16). Model: `;
} else if (gpu.supported) {
estimatedMB = 877;
hintText = `${gpu.label} ready (~${estimatedMB} MB, q4). Model: `;
} else {
estimatedMB = MODEL_CONFIG.approxSizeWasmMB;
hintText = `${gpu.label} (~${estimatedMB} MB, q8). Model: `;
}
capabilityEl.replaceChildren(
document.createTextNode(hintText),
createLink(MODEL_CONFIG.hfUrl, MODEL_CONFIG.label, { external: true })
);
if (!isLoadingModel && !client.isReady()) {
loadBtn.textContent = `Load tiny LLM in browser (~${estimatedMB} MB)`;
}
});
const card = el('div', { className: 'llm-card' }, [
el('div', { className: 'llm-top-row' }, [
el('div', { className: 'llm-heading-group' }, [
el('h3', { className: 'llm-title', text: 'Ask a tiny LLM running in your browser' }),
el('p', {
className: 'llm-subtitle',
text: 'Zero backend APIs. Runs Qwen3-0.6B locally via WebGPU/WASM, grounded in verified profile notes.',
}),
]),
el('div', { className: 'llm-mode-controls' }, [modeBadge]),
]),
el('div', { className: 'llm-engine-bar' }, [capabilityEl, loadBtn]),
progressWrap,
el('div', { className: 'llm-starters', 'aria-label': 'Suggested questions' }, starterButtons),
formEl,
noticeEl,
el(
'div',
{
className: 'llm-output-box',
role: 'region',
'aria-live': 'polite',
'aria-label': 'Answer output',
},
[answerEl, telemetryEl]
),
]);
return el('section', { id: 'ask', className: 'editorial-section', 'aria-labelledby': 'ask-heading' }, [
buildSectionHeader('ask-heading', 'In-Browser LLM', 'Local WebGPU / WASM inference'),
card,
]);
}
function buildOpenSourceSection() {
const items = PROFILE.openSource.map((pr) => {
const isMerged = String(pr.status).toUpperCase() === 'MERGED';
const badgeClass = isMerged
? 'status-badge status-badge--merged'
: 'status-badge status-badge--open';
return el('li', { className: 'pr-item' }, [
el('div', { className: 'pr-meta-row' }, [
el('span', { className: 'pr-repo', text: `${pr.repo}#${pr.number}` }),
el('span', { className: badgeClass, text: pr.status }),
el('span', { className: 'pr-project-note', text: pr.projectNote }),
]),
createLink(pr.url, `${pr.title} ↗`, {
external: true,
className: 'pr-title-link',
}),
el('p', { className: 'pr-summary', text: pr.summary }),
]);
});
return el(
'section',
{
id: 'open-source',
className: 'editorial-section',
'aria-labelledby': 'opensource-heading',
},
[
buildSectionHeader('opensource-heading', 'Open-Source Inference', 'Upstream pull requests'),
el('ul', { className: 'pr-list' }, items),
]
);
}
function buildExperienceSection() {
const entries = PROFILE.experience.map((exp) => {
const children = [
el('div', { className: 'exp-header' }, [
el('h3', { className: 'exp-company', text: exp.company }),
el('span', { className: 'exp-dates', text: exp.dates }),
]),
el('div', { className: 'exp-role-row' }, [
el('span', { className: 'exp-role', text: exp.role }),
el('span', { text: exp.location }),
]),
];
if (exp.subRole) {
const subBullets = exp.subRole.highlights.map((text) => el('li', { text }));
children.push(
el('div', { className: 'sub-role' }, [
el('div', { className: 'sub-role-header' }, [
el('h4', { className: 'sub-role-title', text: exp.subRole.title }),
el('span', { className: 'sub-role-dates', text: exp.subRole.dates }),
]),
el('ul', { className: 'bullet-list' }, subBullets),
])
);
if (exp.highlights && exp.highlights.length > 0) {
children.push(
el('p', {
className: 'exp-subheading',
text: 'Core iOPEX AI Platform & Engineering',
})
);
}
}
if (exp.highlights && exp.highlights.length > 0) {
const bullets = exp.highlights.map((text) => el('li', { text }));
children.push(el('ul', { className: 'bullet-list' }, bullets));
}
return el('article', { className: 'exp-entry' }, children);
});
return el(
'section',
{
id: 'experience',
className: 'editorial-section',
'aria-labelledby': 'experience-heading',
},
[
buildSectionHeader('experience-heading', 'Experience', 'Industry & applied AI'),
el('div', { className: 'experience-list' }, entries),
]
);
}
function buildProjectsSection() {
const items = PROFILE.projects.map((proj) =>
el('li', { className: 'project-item' }, [
el('div', { className: 'project-header' }, [
el('div', { className: 'project-title-wrap' }, [
el('h3', { className: 'project-name', text: proj.name }),
createLink(proj.url, `${proj.urlLabel} ↗`, {
external: true,
className: 'project-link',
ariaLabel: `${proj.name} on ${proj.urlLabel}`,
}),
]),
el('span', { className: 'project-date', text: proj.date }),
]),
proj.award ? el('div', { className: 'project-award', text: proj.award }) : null,
el('p', { className: 'project-summary', text: proj.summary }),
el('p', { className: 'project-stack', text: proj.stack.join(' · ') }),
])
);
return el(
'section',
{
id: 'projects',
className: 'editorial-section',
'aria-labelledby': 'projects-heading',
},
[
buildSectionHeader('projects-heading', 'Selected Projects', 'Research & hackathons'),
el('ul', { className: 'project-list' }, items),
]
);
}
function buildBackgroundSection() {
const eduItems = PROFILE.education.map((edu) => {
const metaParts = [edu.location, ...(edu.details || [])].filter(Boolean);
return el('li', { className: 'edu-item' }, [
el('div', { className: 'edu-top' }, [
el('span', { className: 'edu-school', text: edu.school }),
el('span', { className: 'edu-dates', text: edu.dates }),
]),
el('p', { className: 'edu-degree', text: edu.degree }),
metaParts.length > 0
? el('p', { className: 'edu-meta', text: metaParts.join(' | ') })
: null,
]);
});
const certBox = el('div', { className: 'cert-box' }, [
el('span', { className: 'cert-name', text: PROFILE.certification.name }),
el('span', { className: 'cert-note', text: PROFILE.certification.note }),
]);
const stackRows = PROFILE.skills.map((group) =>
el('div', { className: 'stack-row' }, [
el('dt', { className: 'stack-category', text: group.category }),
el('dd', { className: 'stack-items', text: group.items.join(', ') }),
])
);
return el(
'section',
{
id: 'background',
className: 'editorial-section',
'aria-labelledby': 'background-heading',
},
[
buildSectionHeader('background-heading', 'Education, Certification & Stack', 'Credentials & tools'),
el('div', { className: 'background-group' }, [
el('h3', { className: 'group-label', text: 'Education' }),
el('ul', { className: 'edu-list' }, eduItems),
]),
el('div', { className: 'background-group' }, [
el('h3', { className: 'group-label', text: 'Certification' }),
certBox,
]),
el('div', { className: 'background-group' }, [
el('h3', { className: 'group-label', text: 'Technical Stack' }),
el('dl', { className: 'stack-table' }, stackRows),
]),
]
);
}
function buildFooter() {
const footerRoot = document.getElementById('footer-root');
if (!footerRoot) return;
const links = PROFILE.links.map((item) =>
createLink(item.url, item.label, { external: item.external })
);
links.push(el('a', { href: '#top', text: 'Top ↑' }));
const inner = el('div', { className: 'page-shell footer-inner' }, [
el('p', { className: 'footer-note', text: PROFILE.footerNote }),
el('div', { className: 'footer-links' }, links),
]);
footerRoot.replaceChildren(inner);
}
function renderApp() {
setupThemeToggle();
const root = document.getElementById('app-root');
if (!root) return;
const fragment = document.createDocumentFragment();
fragment.appendChild(buildHeroSection());
if (ENABLE_LOCAL_LLM) {
fragment.appendChild(buildAskSection());
}
fragment.appendChild(buildOpenSourceSection());
fragment.appendChild(buildExperienceSection());
fragment.appendChild(buildProjectsSection());
fragment.appendChild(buildBackgroundSection());
root.replaceChildren(fragment);
buildFooter();
}
renderApp();
