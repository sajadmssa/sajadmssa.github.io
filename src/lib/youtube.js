// YouTube URL parsing and normalisation. Pure functions, used at build time.
// Never invents a link.
var VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
var PLAYLIST_ID = /^[A-Za-z0-9_-]{10,64}$/;
var CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;
var HANDLE = /^@[A-Za-z0-9._-]{3,30}$/;
var YT_HOSTS = ['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'];

function err(code) { return { ok: false, error: code }; }

function hostMatches(host) {
  host = host.replace(/^www\./, '');
  return YT_HOSTS.indexOf(host) !== -1;
}

function videoResult(id, list, isShort) {
  if (!id || !VIDEO_ID.test(id)) return err('bad-video-id');
  var playlistId = list && PLAYLIST_ID.test(list) ? list : null;
  return {
    ok: true,
    type: isShort ? 'short' : 'video',
    id: id,
    playlistId: playlistId,
    orientation: isShort ? 'vertical' : 'horizontal',
    url: isShort ? 'https://www.youtube.com/shorts/' + id : 'https://www.youtube.com/watch?v=' + id,
    embedUrl: 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1',
    thumbnail: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'
  };
}

function playlistResult(list) {
  if (!list || !PLAYLIST_ID.test(list)) return err('bad-playlist-id');
  return {
    ok: true, type: 'playlist', id: list,
    url: 'https://www.youtube.com/playlist?list=' + list,
    embedUrl: 'https://www.youtube-nocookie.com/embed/videoseries?list=' + list,
    orientation: 'horizontal', thumbnail: null
  };
}

function channelResult(url) {
  return { ok: true, type: 'channel', url: url, embedUrl: null, orientation: 'horizontal', thumbnail: null };
}

/* Accepts watch, youtu.be, shorts, embed, live, playlist, channel and handle URLs. */
function parseYouTubeUrl(input) {
  if (typeof input !== 'string' || !input.trim()) return err('empty');
  var raw = input.trim();
  var u;
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch (e) { return err('invalid-url'); }
  var host = u.hostname.toLowerCase();
  var parts = u.pathname.split('/').filter(Boolean);
  var list = u.searchParams.get('list');

  if (host === 'youtu.be') return videoResult(parts[0], list, false);
  if (!hostMatches(host)) return err('not-youtube');

  if (parts[0] === 'watch') return videoResult(u.searchParams.get('v'), list, false);
  if (parts[0] === 'shorts') return videoResult(parts[1], list, true);
  if (parts[0] === 'live' || parts[0] === 'v') return videoResult(parts[1], list, false);
  if (parts[0] === 'embed') {
    if (parts[1] === 'videoseries') return playlistResult(u.searchParams.get('list'));
    return videoResult(parts[1], list, false);
  }
  if (parts[0] === 'playlist') return playlistResult(list);
  if (parts[0] === 'channel' && CHANNEL_ID.test(parts[1] || '')) return channelResult('https://www.youtube.com/channel/' + parts[1]);
  if (HANDLE.test(parts[0] || '')) return channelResult('https://www.youtube.com/' + parts[0]);
  if ((parts[0] === 'c' || parts[0] === 'user') && parts[1]) return channelResult('https://www.youtube.com/' + parts[0] + '/' + parts[1]);
  return err('unrecognized-youtube-url');
}

/* ISO 8601 duration (PT1H2M3S) -> seconds, and seconds -> "1:02:03". */
function parseIsoDuration(iso) {
  var m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso || '');
  if (!m) return null;
  return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0);
}
function formatDuration(sec) {
  if (sec == null || isNaN(sec)) return null;
  var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60);
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  return h ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
}

/* Build a normalised item from one JSON record. Never invents a URL. */
function normalizeItem(raw, categories, projects) {
  var warnings = [];
  var src = null;
  if (raw.youtubeUrl) src = parseYouTubeUrl(raw.youtubeUrl);
  else if (raw.youtubeId) src = parseYouTubeUrl('https://www.youtube.com/watch?v=' + raw.youtubeId);
  if (src && !src.ok) warnings.push('رابط يوتيوب غير صالح: ' + src.error);
  if (src && src.ok && src.type === 'channel') warnings.push('رابط القناة لا يُعرض كفيديو');

  var playable = !!(src && src.ok && (src.type === 'video' || src.type === 'short' || src.type === 'playlist'));
  var orientation = raw.format && raw.format !== 'auto' ? raw.format : (src && src.ok && src.orientation) || 'horizontal';
  if (categories && raw.category && categories.indexOf(raw.category) === -1) warnings.push('تصنيف غير معرّف: ' + raw.category);
  var project = null;
  if (raw.project && projects) project = projects.filter(function (p) { return p.id === raw.project; })[0] || null;
  if (raw.project && !project) warnings.push('مشروع غير معرّف: ' + raw.project);

  var seconds = raw.durationSeconds != null ? raw.durationSeconds : parseIsoDuration(raw.durationIso);
  return {
    id: raw.id,
    title: raw.title || 'بدون عنوان',
    category: raw.category || null,
    project: project,
    description: raw.description || '',
    featured: !!raw.featured,
    placeholder: !!raw.placeholder,
    playable: playable,
    type: src && src.ok ? src.type : null,
    orientation: orientation,
    url: src && src.ok ? src.url : null,
    embedUrl: src && src.ok ? src.embedUrl : null,
    thumbnail: raw.thumbnail || (src && src.ok ? src.thumbnail : null),
    duration: formatDuration(seconds),
    warnings: warnings
  };
}

function sortItems(items) {
  return items.slice().sort(function (a, b) { return (b.featured - a.featured); });
}

export { parseYouTubeUrl, parseIsoDuration, formatDuration, normalizeItem, sortItems };
