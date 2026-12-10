// YouTube URL parsing and normalisation. Pure functions, used at build time.
// Never invents a link.
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const PLAYLIST_ID = /^[A-Za-z0-9_-]{10,64}$/;
const CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;
const HANDLE = /^@[A-Za-z0-9._-]{3,30}$/;
const YT_HOSTS = new Set(['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com']);

const err = (code) => ({ ok: false, error: code });
const hostMatches = (host) => YT_HOSTS.has(host.replace(/^www\./, ''));

function videoResult(id, list, isShort) {
  if (!id || !VIDEO_ID.test(id)) return err('bad-video-id');
  return {
    ok: true,
    type: isShort ? 'short' : 'video',
    id,
    playlistId: list && PLAYLIST_ID.test(list) ? list : null,
    orientation: isShort ? 'vertical' : 'horizontal',
    url: isShort ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

function playlistResult(list) {
  if (!list || !PLAYLIST_ID.test(list)) return err('bad-playlist-id');
  return {
    ok: true, type: 'playlist', id: list,
    url: `https://www.youtube.com/playlist?list=${list}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`,
    orientation: 'horizontal', thumbnail: null,
  };
}

const channelResult = (path) => ({
  ok: true, type: 'channel', url: `https://www.youtube.com/${path}`, embedUrl: null, orientation: 'horizontal', thumbnail: null,
});

// one handler per first path segment of a youtube.com URL
const ROUTES = {
  watch: (parts, u) => videoResult(u.searchParams.get('v'), u.searchParams.get('list'), false),
  shorts: (parts, u) => videoResult(parts[1], u.searchParams.get('list'), true),
  live: (parts, u) => videoResult(parts[1], u.searchParams.get('list'), false),
  v: (parts, u) => videoResult(parts[1], u.searchParams.get('list'), false),
  embed: (parts, u) => (parts[1] === 'videoseries'
    ? playlistResult(u.searchParams.get('list'))
    : videoResult(parts[1], u.searchParams.get('list'), false)),
  playlist: (parts, u) => playlistResult(u.searchParams.get('list')),
};

function channelPath(parts) {
  const [first = '', second = ''] = parts;
  if (first === 'channel' && CHANNEL_ID.test(second)) return `channel/${second}`;
  if (HANDLE.test(first)) return first;
  if ((first === 'c' || first === 'user') && second) return `${first}/${second}`;
  return null;
}

function toUrl(raw) {
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
}

/* Accepts watch, youtu.be, shorts, embed, live, playlist, channel and handle URLs. */
function parseYouTubeUrl(input) {
  if (typeof input !== 'string' || !input.trim()) return err('empty');
  const u = toUrl(input.trim());
  if (!u) return err('invalid-url');
  const host = u.hostname.toLowerCase();
  const parts = u.pathname.split('/').filter(Boolean);

  if (host === 'youtu.be') return videoResult(parts[0], u.searchParams.get('list'), false);
  if (!hostMatches(host)) return err('not-youtube');
  if (Object.hasOwn(ROUTES, parts[0] ?? '')) return ROUTES[parts[0]](parts, u);
  const channel = channelPath(parts);
  return channel ? channelResult(channel) : err('unrecognized-youtube-url');
}

/* ISO 8601 duration (PT1H2M3S) -> seconds, and seconds -> "1:02:03". */
function parseIsoDuration(iso) {
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso || '');
  if (!m) return null;
  return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0);
}

const pad = (x) => String(x).padStart(2, '0');

function formatDuration(sec) {
  if (sec == null || Number.isNaN(Number(sec))) return null;
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

function sourceOf(raw) {
  if (raw.youtubeUrl) return parseYouTubeUrl(raw.youtubeUrl);
  if (raw.youtubeId) return parseYouTubeUrl(`https://www.youtube.com/watch?v=${raw.youtubeId}`);
  return null;
}

function warningsFor(raw, src, categories, project) {
  const warnings = [];
  if (src && !src.ok) warnings.push(`رابط يوتيوب غير صالح: ${src.error}`);
  if (src?.type === 'channel') warnings.push('رابط القناة لا يُعرض كفيديو');
  if (categories && raw.category && !categories.includes(raw.category)) warnings.push(`تصنيف غير معرّف: ${raw.category}`);
  if (raw.project && !project) warnings.push(`مشروع غير معرّف: ${raw.project}`);
  return warnings;
}

/* Build a normalised item from one JSON record. Never invents a URL. */
function normalizeItem(raw, categories, projects) {
  const src = sourceOf(raw);
  const video = src?.ok ? src : null;
  const project = (raw.project && projects?.find((p) => p.id === raw.project)) || null;
  const forced = raw.format && raw.format !== 'auto' ? raw.format : null;
  return {
    id: raw.id,
    title: raw.title || 'بدون عنوان',
    category: raw.category || null,
    project,
    description: raw.description || '',
    featured: !!raw.featured,
    placeholder: !!raw.placeholder,
    playable: ['video', 'short', 'playlist'].includes(video?.type),
    type: video?.type ?? null,
    orientation: forced || video?.orientation || 'horizontal',
    url: video?.url ?? null,
    embedUrl: video?.embedUrl ?? null,
    thumbnail: raw.thumbnail || video?.thumbnail || null,
    duration: formatDuration(raw.durationSeconds ?? parseIsoDuration(raw.durationIso)),
    warnings: warningsFor(raw, src, categories, project),
  };
}

const sortItems = (items) => items.slice().sort((a, b) => b.featured - a.featured);

export { parseYouTubeUrl, parseIsoDuration, formatDuration, normalizeItem, sortItems };
