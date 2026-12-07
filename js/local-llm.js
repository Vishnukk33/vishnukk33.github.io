export const MODEL_CONFIG = Object.freeze({
id: 'onnx-community/Qwen3-0.6B-ONNX',
label: 'Qwen3-0.6B (ONNX)',
approxSizeMB: 543,
approxSizeWasmMB: 589,
dtypeWebGPU: 'q4f16',
dtypeWebGPUFallback: 'q4',
dtypeWASM: 'q8',
cdnUrl: 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js',
hfUrl: 'https://huggingface.co/onnx-community/Qwen3-0.6B-ONNX',
});
const EXPECTED_WEIGHT_BYTES = Object.freeze({
q4f16: 569800000,
q8: 617700000,
q4: 919100000,
});
function stripThinkTags(text) {
if (typeof text !== 'string') return '';
return text
.replace(/<think>[\s\S]*?<\/think>/gi, '')
.replace(/<think>[\s\S]*$/gi, '')
.replace(/<\/think>/gi, '')
.trim();
}
function formatRuntimeError(err) {
if (!err) return 'unknown runtime error';
if (typeof err === 'string' && err.trim()) return err.trim();
if (typeof err === 'number') return `ONNX runtime exception code ${err}`;
if (typeof err.message === 'string' && err.message.trim()) return err.message.trim();
try {
const s = String(err);
if (s && s !== '[object Object]') return s;
} catch {
}
return 'unknown runtime error';
}
const STOPWORDS = new Set([
'a', 'about', 'all', 'also', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
'be', 'been', 'being', 'between', 'both', 'but', 'by', 'can', 'could',
'detail', 'details', 'did', 'do', 'does', 'doing', 'done', 'during',
'each', 'elaborate', 'explain', 'for', 'from', 'get', 'give', 'got',
'had', 'has', 'have', 'having', 'he', 'her', 'here', 'him', 'his', 'how',
'i', 'if', 'in', 'info', 'information', 'into', 'is', 'it', 'its',
'just', 'know', 'like', 'list', 'made', 'make', 'many', 'me', 'more',
'most', 'much', 'my', 'of', 'on', 'one', 'only', 'or', 'other', 'our',
'out', 'over', 'please', 'share', 'should', 'show', 'so', 'some', 'such',
'tell', 'than', 'that', 'the', 'their', 'them', 'then', 'there', 'these',
'they', 'this', 'those', 'through', 'to', 'too', 'under', 'up', 'us',
'use', 'used', 'using', 'very', 'vishnu', 'krishnan', 'was', 'we', 'were',
'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will',
'with', 'worked', 'working', 'would', 'you', 'your', 'yourself',
]);
const BROAD_TOPIC_TERMS = new Set([
'about', 'ai', 'background', 'bio', 'career', 'cert', 'certificate',
'certificates', 'certification', 'certifications', 'college', 'company',
'companies', 'contact', 'contrib', 'contribution', 'contributions',
'degree', 'education', 'email', 'experience', 'framework', 'frameworks',
'github', 'grad', 'gt', 'gatech', 'hire', 'hiring', 'inference', 'intern',
'internship', 'intro', 'job', 'jobs', 'language', 'languages', 'linkedin',
'llm', 'llms', 'masters', 'ml', 'ms', 'omscs', 'open', 'opensource', 'oss',
'overview', 'portfolio', 'pr', 'prs', 'profile', 'project', 'projects',
'reach', 'resume', 'role', 'roles', 'school', 'skill', 'skills', 'source',
'stack', 'summary', 'tech', 'tools', 'university', 'work',
]);
const SYNONYM_MAP = Object.freeze({
oss: ['open source', 'vllm', 'basalt', 'pull request', 'upstream'],
opensource: ['open source', 'vllm', 'basalt'],
pr: ['open source', 'pull request', 'vllm', 'basalt'],
prs: ['open source', 'pull request', 'vllm', 'basalt'],
contrib: ['open source', 'contribution'],
contribution: ['open source'],
contributions: ['open source'],
upstream: ['open source', 'vllm', 'basalt'],
gt: ['georgia tech', 'omscs', 'education'],
gatech: ['georgia tech', 'omscs', 'education'],
omscs: ['georgia tech', 'masters', 'education'],
masters: ['georgia tech', 'education', 'degree'],
ms: ['georgia tech', 'masters', 'education'],
grad: ['georgia tech', 'education'],
degree: ['education', 'georgia tech'],
university: ['education', 'georgia tech'],
college: ['education'],
school: ['education'],
gpa: ['education'],
ai: ['agent', 'llm', 'inference', 'ml'],
llm: ['agent', 'inference', 'vllm', 'ai'],
llms: ['agent', 'inference', 'vllm', 'ai'],
genai: ['agent', 'llm', 'ai'],
ml: ['ai', 'inference', 'model'],
agents: ['agent', 'ai'],
cert: ['certification', 'certifications'],
certs: ['certification', 'certifications'],
certified: ['certification', 'certifications'],
certificate: ['certification', 'certifications'],
certificates: ['certification', 'certifications'],
contact: ['email', 'linkedin', 'github', 'hire'],
email: ['contact'],
mail: ['contact', 'email'],
hire: ['contact', 'role', 'availability'],
hiring: ['contact', 'role', 'availability'],
reach: ['contact', 'email'],
recruiter: ['contact', 'hire', 'resume'],
resume: ['contact', 'experience'],
cv: ['contact', 'experience'],
work: ['experience', 'iopex', 'servicenow', 'equifax'],
job: ['experience', 'role'],
jobs: ['experience', 'role'],
career: ['experience'],
company: ['experience', 'iopex', 'equifax'],
companies: ['experience', 'iopex', 'equifax'],
intern: ['internship', 'equifax', 'experience'],
internship: ['intern', 'equifax', 'experience'],
stack: ['skills', 'tech', 'languages', 'tools'],
techstack: ['skills', 'stack', 'technical stack', 'languages', 'frameworks'],
tech: ['skills', 'stack'],
skill: ['skills', 'stack'],
languages: ['skills', 'stack'],
frameworks: ['skills', 'stack'],
tools: ['skills', 'stack'],
project: ['projects', 'built'],
portfolio: ['projects'],
demo: ['projects'],
bio: ['summary', 'about', 'intro'],
intro: ['summary', 'about'],
overview: ['summary', 'about'],
background: ['summary', 'about', 'experience'],
servicenow: ['iopex', 'experience'],
});
const OUT_OF_SCOPE_SUGGESTION =
'You can ask about his open-source inference PRs (vLLM and Basalt), ServiceNow and iOPEX engineering work, Equifax internship, Georgia Tech MSCS, projects, or technical stack.';
function normalizeText(input) {
if (typeof input !== 'string') return '';
return input
.toLowerCase()
.replace(/\bc\+\+/g, ' cpp ')
.replace(/\bc#/g, ' csharp ')
.replace(/\bf#/g, ' fsharp ')
.replace(/\bnode\.js\b/g, ' nodejs ')
.replace(/\bnext\.js\b/g, ' nextjs ')
.replace(/\bvue\.js\b/g, ' vuejs ')
.replace(/\btransformers\.js\b/g, ' transformersjs ')
.replace(/\bci\/cd\b/g, ' cicd ')
.replace(/['’]/g, '')
.replace(/[^a-z0-9]+/g, ' ')
.trim();
}
function tokenize(input, { removeStopwords = true } = {}) {
const norm = normalizeText(input);
if (!norm) return { norm: '', tokens: [], bigrams: [] };
const rawTokens = norm.split(/\s+/).filter(Boolean);
const tokens = removeStopwords
? rawTokens.filter((t) => t.length > 1 && !STOPWORDS.has(t))
: rawTokens.filter((t) => t.length > 1);
const bigrams = [];
for (let i = 0; i < rawTokens.length - 1; i += 1) {
const a = rawTokens[i];
const b = rawTokens[i + 1];
if (!STOPWORDS.has(a) || !STOPWORDS.has(b)) {
bigrams.push(`${a} ${b}`);
}
}
return { norm, tokens, bigrams };
}
function unpackChunk(chunk) {
if (!chunk || typeof chunk !== 'object') {
return { id: '', topic: 'Profile', title: '', keywords: [], text: '' };
}
const id = typeof chunk.id === 'string' ? chunk.id : '';
const title = typeof chunk.title === 'string' ? chunk.title : '';
const topic =
(typeof chunk.topic === 'string' && chunk.topic) ||
title ||
id ||
'Profile';
const rawKeywords = Array.isArray(chunk.keywords)
? chunk.keywords
: Array.isArray(chunk.tags)
? chunk.tags
: [];
const keywords = rawKeywords.filter((k) => typeof k === 'string');
let text = '';
if (typeof chunk.text === 'string' && chunk.text.trim()) {
text = chunk.text.trim();
} else if (typeof chunk.content === 'string' && chunk.content.trim()) {
text = chunk.content.trim();
} else if (Array.isArray(chunk.facts) && chunk.facts.length > 0) {
text = chunk.facts.filter((f) => typeof f === 'string').join(' ').trim();
} else if (typeof chunk.summary === 'string' && chunk.summary.trim()) {
text = chunk.summary.trim();
}
return { id, topic, title, keywords, text };
}
function tokenMatchStrength(queryToken, targetTokenSet, targetNormText) {
if (targetTokenSet.has(queryToken)) return 1.0;
if (queryToken.length >= 4) {
const singular = queryToken.endsWith('s') ? queryToken.slice(0, -1) : queryToken;
const plural = queryToken.endsWith('s') ? queryToken : `${queryToken}s`;
if (targetTokenSet.has(singular) || targetTokenSet.has(plural)) {
return 0.9;
}
}
if (queryToken.length >= 5) {
for (const candidate of targetTokenSet) {
if (candidate.startsWith(queryToken) || (candidate.length >= 5 && queryToken.startsWith(candidate))) {
return 0.65;
}
}
}
if (queryToken.includes(' ') && targetNormText.includes(queryToken)) {
return 1.0;
}
return 0;
}
export async function detectWebGPU() {
try {
if (typeof navigator === 'undefined' || !navigator.gpu) {
return { supported: false, label: 'WASM (CPU fallback)', fp16: false };
}
let timerId = null;
const timeoutPromise = new Promise((resolve) => {
timerId = setTimeout(() => resolve(null), 2500);
});
const adapter = await Promise.race([
navigator.gpu.requestAdapter().catch(() => null),
timeoutPromise,
]);
if (timerId !== null) clearTimeout(timerId);
if (!adapter) {
return { supported: false, label: 'WASM (No WebGPU adapter)', fp16: false };
}
const fp16 = Boolean(adapter.features && adapter.features.has('shader-f16'));
let adapterDetail = '';
if (adapter.info) {
adapterDetail =
adapter.info.description ||
adapter.info.architecture ||
adapter.info.vendor ||
'';
}
const cleanDetail = String(adapterDetail).trim();
const label = cleanDetail ? `WebGPU (${cleanDetail})` : 'WebGPU (GPU)';
return { supported: true, label, fp16 };
} catch {
return { supported: false, label: 'WASM (CPU fallback)', fp16: false };
}
}
export function retrieveContext(query, chunks, topK = 3) {
if (!query || typeof query !== 'string' || !Array.isArray(chunks) || chunks.length === 0) {
return [];
}
const trimmed = query.trim();
if (!trimmed) return [];
const { norm: queryNorm, tokens: rawQueryTokens, bigrams: queryBigrams } = tokenize(trimmed, {
removeStopwords: true,
});
const isGeneralIntroQuery =
rawQueryTokens.length === 0 &&
/\b(who|about|vishnu|krishnan|intro|bio|summary|overview|hello|hi|hey)\b/i.test(trimmed);
const queryTokens = isGeneralIntroQuery ? ['summary', 'about', 'intro'] : rawQueryTokens;
if (queryTokens.length === 0) return [];
const uniqueQueryTokens = [...new Set(queryTokens)];
const expandedTerms = new Set();
for (const tok of uniqueQueryTokens) {
const syns = SYNONYM_MAP[tok];
if (syns) {
for (const s of syns) expandedTerms.add(s);
}
}
for (const bg of queryBigrams) {
const compact = bg.replace(/\s+/g, '');
if (SYNONYM_MAP[compact]) {
for (const s of SYNONYM_MAP[compact]) expandedTerms.add(s);
}
}
for (const tok of uniqueQueryTokens) {
expandedTerms.delete(tok);
}
const prepared = chunks.map((chunk) => {
const u = unpackChunk(chunk);
const titleToks = tokenize(`${u.title} ${u.topic} ${u.id}`, { removeStopwords: true });
const kwText = u.keywords.join(' ');
const kwToks = tokenize(kwText, { removeStopwords: false });
const bodyToks = tokenize(u.text, { removeStopwords: true });
const allTokenSet = new Set([...titleToks.tokens, ...kwToks.tokens, ...bodyToks.tokens]);
const allNorm = `${titleToks.norm} ${kwToks.norm} ${bodyToks.norm}`.trim();
return {
chunk,
titleSet: new Set(titleToks.tokens),
titleNorm: titleToks.norm,
kwSet: new Set(kwToks.tokens),
kwNorm: kwToks.norm,
bodySet: new Set(bodyToks.tokens),
bodyNorm: bodyToks.norm,
allTokenSet,
allNorm,
};
});
const docCount = prepared.length;
const dfCache = new Map();
const getIdf = (term) => {
if (dfCache.has(term)) return dfCache.get(term);
let df = 0;
for (const p of prepared) {
if (tokenMatchStrength(term, p.allTokenSet, p.allNorm) > 0) df += 1;
}
const idf = Math.log(1 + (docCount + 0.5) / (df + 0.5)) + 0.5;
dfCache.set(term, idf);
return idf;
};
const specificTokens = uniqueQueryTokens.filter((t) => !BROAD_TOPIC_TERMS.has(t));
let matchedSpecificAnywhere = 0;
for (const st of specificTokens) {
const foundAnywhere = prepared.some(
(p) => tokenMatchStrength(st, p.allTokenSet, p.allNorm) > 0
);
if (foundAnywhere) matchedSpecificAnywhere += 1;
}
if (specificTokens.length > 0 && matchedSpecificAnywhere === 0) {
const hasBroadOnly = uniqueQueryTokens.some((t) => BROAD_TOPIC_TERMS.has(t));
if (!hasBroadOnly || specificTokens.length >= 1) {
return [];
}
}
const scored = [];
for (const p of prepared) {
let score = 0;
let directHits = 0;
for (const tok of uniqueQueryTokens) {
const idf = getIdf(tok);
const titleHit = tokenMatchStrength(tok, p.titleSet, p.titleNorm);
const kwHit = tokenMatchStrength(tok, p.kwSet, p.kwNorm);
const bodyHit = tokenMatchStrength(tok, p.bodySet, p.bodyNorm);
if (titleHit > 0 || kwHit > 0 || bodyHit > 0) {
directHits += 1;
}
if (titleHit > 0) score += 3.6 * titleHit * idf;
if (kwHit > 0) score += 3.0 * kwHit * idf;
if (bodyHit > 0) score += 1.6 * bodyHit * idf;
}
for (const bg of queryBigrams) {
if (p.titleNorm.includes(bg) || p.kwNorm.includes(bg)) {
score += 4.8;
directHits += 1;
} else if (p.bodyNorm.includes(bg)) {
score += 3.2;
directHits += 1;
}
}
if (queryNorm.length >= 4) {
if (p.titleNorm.includes(queryNorm)) {
score += 6.0;
} else if (p.bodyNorm.includes(queryNorm)) {
score += 3.5;
}
}
let synonymHits = 0;
for (const syn of expandedTerms) {
const titleHit = tokenMatchStrength(syn, p.titleSet, p.titleNorm);
const kwHit = tokenMatchStrength(syn, p.kwSet, p.kwNorm);
const bodyHit = tokenMatchStrength(syn, p.bodySet, p.bodyNorm);
if (titleHit > 0 || kwHit > 0 || bodyHit > 0) {
synonymHits += 1;
}
if (titleHit > 0) score += 2.0 * titleHit;
if (kwHit > 0) score += 1.6 * kwHit;
if (bodyHit > 0) score += 0.85 * bodyHit;
}
const minThreshold = isGeneralIntroQuery ? 1.0 : 1.8;
if (score >= minThreshold && (directHits > 0 || synonymHits > 0)) {
scored.push({
chunk: p.chunk,
score: Number(score.toFixed(3)),
});
}
}
scored.sort((a, b) => b.score - a.score);
return scored.slice(0, Math.max(1, topK));
}
function findMissingSpecificTerms(query, chunks) {
const { tokens } = tokenize(query, { removeStopwords: true });
if (tokens.length === 0) return [];
const corpusTokens = new Set();
let corpusNorm = '';
for (const c of chunks || []) {
const u = unpackChunk(c);
const t = tokenize(`${u.title} ${u.topic} ${u.id} ${u.keywords.join(' ')} ${u.text}`, {
removeStopwords: true,
});
for (const tok of t.tokens) corpusTokens.add(tok);
corpusNorm += ` ${t.norm}`;
}
const missing = [];
for (const tok of [...new Set(tokens)]) {
if (BROAD_TOPIC_TERMS.has(tok)) continue;
if (SYNONYM_MAP[tok]) {
const anySynInCorpus = SYNONYM_MAP[tok].some(
(s) => tokenMatchStrength(s, corpusTokens, corpusNorm) > 0
);
if (anySynInCorpus) continue;
}
if (tokenMatchStrength(tok, corpusTokens, corpusNorm) === 0) {
missing.push(tok);
}
}
return missing;
}
function sanitizeProse(text) {
if (!text) return '';
return String(text)
.replace(/<\|im_end\|>/g, '')
.replace(/<\|endoftext\|>/g, '')
.replace(/<\|im_start\|>/g, '')
.replace(/\s*\u2014\s*/g, ', ')
.replace(/\s*\u2013\s*/g, ' - ')
.replace(/\s{2,}/g, ' ')
.trim();
}
function extractBestSentences(text, queryTokens, maxSentences = 3) {
const cleaned = sanitizeProse(text);
if (!cleaned) return '';
const sentences = cleaned
.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
.map((s) => s.trim())
.filter(Boolean);
if (sentences.length <= maxSentences) {
return sentences.join(' ');
}
const ranked = sentences.map((sentence, idx) => {
const st = tokenize(sentence, { removeStopwords: true });
const set = new Set(st.tokens);
let hits = 0;
for (const qt of queryTokens) {
hits += tokenMatchStrength(qt, set, st.norm);
}
const positionBonus = idx === 0 ? 0.35 : 0;
return { sentence, idx, score: hits + positionBonus };
});
ranked.sort((a, b) => b.score - a.score || a.idx - b.idx);
const chosen = ranked.slice(0, maxSentences).sort((a, b) => a.idx - b.idx);
return chosen.map((c) => c.sentence).join(' ');
}
export function answerInstant(query, chunks) {
const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
const safeQuery = typeof query === 'string' ? query.trim() : '';
if (!safeQuery) {
const latencyMs = Math.max(
0,
Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0).toFixed(2))
);
return {
text: `Ask a question about Vishnu Krishnan's background. ${OUT_OF_SCOPE_SUGGESTION}`,
matchedTopics: [],
latencyMs,
mode: 'instant',
};
}
const matches = retrieveContext(safeQuery, chunks, 3);
const missingTerms = findMissingSpecificTerms(safeQuery, chunks);
if (matches.length === 0) {
const latencyMs = Math.max(
0,
Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0).toFixed(2))
);
let text;
if (missingTerms.length > 0 && missingTerms.length <= 3) {
const formatted = missingTerms
.map((t) => (t === 'cpp' ? 'C++' : t === 'csharp' ? 'C#' : t))
.join(', ');
text = `Vishnu's verified profile does not list experience or details related to ${formatted}. ${OUT_OF_SCOPE_SUGGESTION}`;
} else {
text = `That topic is not covered in Vishnu's verified profile. ${OUT_OF_SCOPE_SUGGESTION}`;
}
return {
text,
matchedTopics: [],
latencyMs,
mode: 'instant',
};
}
const { tokens: queryTokens } = tokenize(safeQuery, { removeStopwords: true });
const topScore = matches[0].score;
const selected = matches.filter((m, idx) => idx === 0 || (idx < 2 && m.score >= topScore * 0.68));
const matchedTopics = [];
const parts = [];
for (let i = 0; i < selected.length; i += 1) {
const u = unpackChunk(selected[i].chunk);
if (u.topic && !matchedTopics.includes(u.topic)) {
matchedTopics.push(u.topic);
}
const maxSentences = i === 0 ? 3 : 2;
const snippet = extractBestSentences(u.text, queryTokens, maxSentences);
if (snippet) {
parts.push(snippet);
}
}
let text = sanitizeProse(parts.join(' '));
if (missingTerms.length > 0 && missingTerms.length <= 2) {
const formatted = missingTerms
.map((t) => (t === 'cpp' ? 'C++' : t === 'csharp' ? 'C#' : t))
.join(', ');
text = `Note: ${formatted} is not listed in Vishnu's verified profile. Based on his profile: ${text}`;
}
const latencyMs = Math.max(
0,
Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0).toFixed(2))
);
return {
text,
matchedTopics,
latencyMs,
mode: 'instant',
};
}
function findIntroChunk(chunks) {
if (!Array.isArray(chunks) || chunks.length === 0) return null;
const intro = chunks.find((c) => {
const u = unpackChunk(c);
const hay = `${u.id} ${u.topic} ${u.title}`.toLowerCase();
return /\b(intro|summary|about|overview|profile)\b/.test(hay);
});
return intro || chunks[0];
}
function extractGeneratedText(output, streamedFallback) {
if (streamedFallback && streamedFallback.trim()) {
return streamedFallback;
}
if (!Array.isArray(output) || output.length === 0) {
return '';
}
const first = output[0];
if (!first) return '';
const gen = first.generated_text;
if (typeof gen === 'string') {
return gen;
}
if (Array.isArray(gen) && gen.length > 0) {
const last = gen[gen.length - 1];
if (last && typeof last.content === 'string') {
return last.content;
}
}
return '';
}
export class LocalLLMClient {
constructor() {
this._transformers = null;
this._pipeline = null;
this._device = null;
this._dtype = null;
this._ready = false;
this._loadingPromise = null;
this._activeStopper = null;
}
isReady() {
return Boolean(this._ready && this._pipeline);
}
getDevice() {
return this._device;
}
abort() {
if (this._activeStopper && typeof this._activeStopper.interrupt === 'function') {
try {
this._activeStopper.interrupt();
} catch {
}
}
}
async load(onProgress) {
if (this.isReady()) {
return {
device: this._device,
loadTimeMs: 0,
modelId: MODEL_CONFIG.id,
};
}
if (this._loadingPromise) {
return this._loadingPromise;
}
const emit = (payload) => {
if (typeof onProgress === 'function') {
try {
onProgress(payload);
} catch {
}
}
};
this._loadingPromise = (async () => {
const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
emit({
percent: 0,
file: 'transformers.min.js',
loadedMB: 0,
totalMB: MODEL_CONFIG.approxSizeMB,
stage: 'importing',
device: 'detecting',
message: 'Loading Transformers.js v3 runtime...',
});
let transformers;
try {
transformers = await import(MODEL_CONFIG.cdnUrl);
} catch (err) {
const msg =
'Could not load Transformers.js from jsDelivr CDN. Check network connectivity or browser privacy rules.';
emit({
percent: 0,
file: '',
loadedMB: 0,
totalMB: MODEL_CONFIG.approxSizeMB,
stage: 'error',
device: 'none',
message: msg,
});
throw new Error(`${msg} (${err?.message || 'import failed'})`);
}
const { pipeline, env } = transformers;
if (typeof pipeline !== 'function' || !env) {
throw new Error('Transformers.js module loaded without expected pipeline/env exports.');
}
env.allowLocalModels = false;
env.useBrowserCache = true;
this._transformers = transformers;
const gpuInfo = await detectWebGPU();
const attempts = [];
if (gpuInfo.supported) {
if (gpuInfo.fp16) {
attempts.push({ device: 'webgpu', dtype: MODEL_CONFIG.dtypeWebGPU });
} else {
attempts.push({ device: 'webgpu', dtype: MODEL_CONFIG.dtypeWebGPUFallback });
}
}
attempts.push({ device: 'wasm', dtype: MODEL_CONFIG.dtypeWASM });
let lastError = null;
for (let i = 0; i < attempts.length; i += 1) {
const { device, dtype } = attempts[i];
const expectedFloorBytes =
EXPECTED_WEIGHT_BYTES[dtype] || MODEL_CONFIG.approxSizeMB * 1024 * 1024;
const expectedTotalMB = Number((expectedFloorBytes / (1024 * 1024)).toFixed(1));
const fileStats = new Map();
let highestPercent = 0;
emit({
percent: 1,
file: '',
loadedMB: 0,
totalMB: expectedTotalMB,
stage: 'downloading',
device,
message:
device === 'webgpu'
? `Downloading ${MODEL_CONFIG.label} (${dtype}) for WebGPU...`
: `Downloading ${MODEL_CONFIG.label} (${dtype}) for WASM CPU...`,
});
const progressCallback = (info) => {
if (!info || typeof info !== 'object') return;
const fileName = typeof info.file === 'string' ? info.file : '';
const status = info.status || '';
if (fileName) {
const prev = fileStats.get(fileName) || { loaded: 0, total: 0, done: false };
if (typeof info.total === 'number' && info.total > 0) {
prev.total = info.total;
}
if (typeof info.loaded === 'number' && info.loaded >= 0) {
prev.loaded = Math.max(prev.loaded, info.loaded);
}
if (status === 'done') {
prev.done = true;
if (prev.total > 0) prev.loaded = prev.total;
}
fileStats.set(fileName, prev);
}
let loadedBytes = 0;
let knownTotalBytes = 0;
let onnxDone = false;
for (const [f, st] of fileStats.entries()) {
loadedBytes += st.loaded;
knownTotalBytes += st.total;
if (f.endsWith('.onnx') && st.done) onnxDone = true;
}
const effectiveTotal = Math.max(knownTotalBytes, loadedBytes, expectedFloorBytes);
const downloadRatio = effectiveTotal > 0 ? Math.min(1, loadedBytes / effectiveTotal) : 0;
const rawPercent = onnxDone || status === 'ready'
? 88
: Math.min(85, Math.max(1, Math.round(downloadRatio * 85)));
highestPercent = Math.max(highestPercent, rawPercent);
const loadedMB = Number((loadedBytes / (1024 * 1024)).toFixed(1));
const totalMB = Number((effectiveTotal / (1024 * 1024)).toFixed(1));
const stage = onnxDone || status === 'ready' ? 'initializing' : 'downloading';
emit({
percent: highestPercent,
file: fileName,
loadedMB,
totalMB,
stage,
device,
message:
stage === 'initializing'
? `Compiling ${device.toUpperCase()} shaders & initializing session...`
: `Downloading ${fileName || 'model weights'} (${loadedMB} / ${totalMB} MB)...`,
});
};
try {
const generator = await pipeline('text-generation', MODEL_CONFIG.id, {
device,
dtype,
progress_callback: progressCallback,
});
const loadTimeMs = Math.round(
(typeof performance !== 'undefined' ? performance.now() : Date.now()) - startTime
);
this._pipeline = generator;
this._device = device;
this._dtype = dtype;
this._ready = true;
emit({
percent: 100,
file: '',
loadedMB: expectedTotalMB,
totalMB: expectedTotalMB,
stage: 'ready',
device,
message: `Model ready on ${device.toUpperCase()} (${dtype})`,
});
return {
device,
loadTimeMs,
modelId: MODEL_CONFIG.id,
};
} catch (err) {
lastError = err;
const hasNextAttempt = i < attempts.length - 1;
if (hasNextAttempt) {
const next = attempts[i + 1];
emit({
percent: 0,
file: '',
loadedMB: 0,
totalMB: MODEL_CONFIG.approxSizeWasmMB,
stage: 'fallback',
device: next.device,
message: `WebGPU unavailable or failed (${formatRuntimeError(err)}). Falling back to WASM (${next.dtype})...`,
});
}
}
}
const failMsg = `Failed to load local model: ${formatRuntimeError(lastError)}`;
emit({
percent: 0,
file: '',
loadedMB: 0,
totalMB: MODEL_CONFIG.approxSizeMB,
stage: 'error',
device: 'none',
message: failMsg,
});
throw new Error(failMsg);
})();
try {
return await this._loadingPromise;
} finally {
this._loadingPromise = null;
}
}
async ask(query, chunks, onToken) {
if (!this.isReady()) {
throw new Error('Local LLM is not loaded yet. Call load() first.');
}
const safeQuery = typeof query === 'string' ? query.trim() : '';
if (!safeQuery) {
return {
text: `Ask a question about Vishnu Krishnan. ${OUT_OF_SCOPE_SUGGESTION}`,
matchedTopics: [],
tokensPerSec: 0,
tokenCount: 0,
latencyMs: 0,
device: this._device,
mode: 'local-llm',
};
}
const isMetaGreeting =
/^(hi|hey|hello|yo|sup|greetings)\b/i.test(safeQuery) ||
/\b(what can you do|how do you work|who are you|help me|what can i ask)\b/i.test(safeQuery);
const rawMatches = isMetaGreeting ? [] : retrieveContext(safeQuery, chunks, 2);
const matches =
rawMatches.length > 1 && rawMatches[1].score < rawMatches[0].score * 0.55
? [rawMatches[0]]
: rawMatches;
const missingTerms = isMetaGreeting ? [] : findMissingSpecificTerms(safeQuery, chunks);
const matchedTopics = [];
const contextLines = [];
if (isMetaGreeting) {
matchedTopics.push('overview');
contextLines.push(
"This is a local AI assistant running in the browser on Vishnu Krishnan's portfolio. It can answer questions about Vishnu's work at iOPEX and ServiceNow, his open-source PRs in Basalt (#1372, merged) and vLLM (#72113, open), his Equifax Model Monitoring internship, his Georgia Tech MS CS (Machine Learning), Hy-Genie, and his Python/FastAPI/PyTorch stack."
);
} else if (matches.length > 0) {
for (const m of matches) {
const u = unpackChunk(m.chunk);
if (u.topic && !matchedTopics.includes(u.topic)) {
matchedTopics.push(u.topic);
}
const compactText = sanitizeProse(u.text).slice(0, 560);
if (compactText) {
contextLines.push(compactText);
}
}
if (missingTerms.length > 0 && missingTerms.length <= 2) {
contextLines.push(
`Note: ${missingTerms.join(', ')} is not listed in Vishnu Krishnan's profile.`
);
}
} else {
const missingLabel =
missingTerms.length > 0
? `${missingTerms.join(', ')} is not listed in Vishnu Krishnan's profile.`
: "That specific topic is not listed in Vishnu Krishnan's profile.";
contextLines.push(
`${missingLabel} Verified topics on his profile include his ServiceNow and iOPEX AI work, vLLM (#72113) and Basalt (#1372) open-source PRs, Equifax internship, Georgia Tech MS CS (ML), Hy-Genie, and his Python/FastAPI/PyTorch stack.`
);
}
const messages = [
{
role: 'system',
content: [
'You answer questions about Vishnu Krishnan using ONLY the Context provided.',
'Rules:',
'1. Answer in 2 concise sentences directly addressing the question.',
'2. Use ONLY facts from the Context. Never invent companies, universities, tools, or roles.',
"3. If the Context says a topic is not in Vishnu's profile, state that plainly and suggest asking about his ServiceNow work, vLLM/Basalt PRs, or Equifax internship.",
'4. Refer to him as Vishnu (third person). No markdown lists and no em dashes.',
].join('\n'),
},
{
role: 'user',
content: `Context: ${contextLines.join(' ')}\n\nQuestion: ${safeQuery} /no_think`,
},
];
const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
let streamedText = '';
let tokenCount = 0;
const { TextStreamer, InterruptableStoppingCriteria, StoppingCriteriaList } =
this._transformers || {};
let streamer;
if (typeof TextStreamer === 'function' && this._pipeline.tokenizer) {
streamer = new TextStreamer(this._pipeline.tokenizer, {
skip_prompt: true,
skip_special_tokens: true,
callback_function: (chunkText) => {
if (typeof chunkText === 'string' && chunkText.length > 0) {
streamedText += chunkText;
const visible = sanitizeProse(stripThinkTags(streamedText));
if (visible && typeof onToken === 'function') {
try {
onToken(visible);
} catch {
}
}
}
},
token_callback_function: (tokens) => {
if (Array.isArray(tokens)) {
tokenCount += tokens.length;
} else {
tokenCount += 1;
}
},
});
}
let stoppingCriteria;
if (
typeof InterruptableStoppingCriteria === 'function' &&
typeof StoppingCriteriaList === 'function'
) {
const stopper = new InterruptableStoppingCriteria();
this._activeStopper = stopper;
stoppingCriteria = new StoppingCriteriaList();
stoppingCriteria.push(stopper);
}
try {
const genOptions = {
max_new_tokens: 110,
do_sample: false,
repetition_penalty: 1.05,
return_full_text: false,
};
if (streamer) genOptions.streamer = streamer;
if (stoppingCriteria) genOptions.stopping_criteria = stoppingCriteria;
const output = await this._pipeline(messages, genOptions);
const rawText = stripThinkTags(extractGeneratedText(output, streamedText));
const finalText = sanitizeProse(rawText.replace(/^answer\s*:\s*/i, ''));
const latencyMs = Math.max(
1,
Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startTime)
);
if (tokenCount === 0 && finalText) {
tokenCount = Math.max(1, Math.round(finalText.split(/\s+/).length * 1.3));
}
const tokensPerSec = Number(((tokenCount / latencyMs) * 1000).toFixed(1));
if (typeof onToken === 'function' && finalText && finalText !== sanitizeProse(streamedText)) {
try {
onToken(finalText);
} catch {
}
}
return {
text:
finalText ||
`That information is not listed in Vishnu's verified profile. ${OUT_OF_SCOPE_SUGGESTION}`,
matchedTopics,
tokensPerSec,
tokenCount,
latencyMs,
device: this._device,
mode: 'local-llm',
};
} catch (err) {
const msg = formatRuntimeError(err);
if (/oom|out of memory|allocation/i.test(msg)) {
throw new Error(
'Browser ran out of memory during local inference. Reload the tab to free memory and retry.'
);
}
throw new Error(`Local inference error: ${msg}`);
} finally {
this._activeStopper = null;
}
}
}
