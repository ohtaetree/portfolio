/* Shared media handling: add a YouTube share URL to youtubeUrl in data.js. */
function getYouTubeId(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value).trim());
    if (!['https:', 'http:'].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    let id;
    if (host === 'youtu.be') id = url.pathname.split('/')[1];
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(host)) {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts[0] === 'watch') id = url.searchParams.get('v');
      else if (['embed', 'shorts', 'live'].includes(parts[0])) id = parts[1];
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : null;
  } catch { return null; }
}

function getWorkMedia(work) {
  const youtubeId = getYouTubeId(work.youtubeUrl || work.videoUrl);
  const youtubeLike = /(?:youtube(?:-nocookie)?\.com|youtu\.be)/i.test(work.videoUrl || '');
  const invalidYouTube = Boolean((work.youtubeUrl || youtubeLike) && !youtubeId);
  const nativeUrl = !youtubeId && !invalidYouTube ? (work.videoUrl || '') : '';
  const ratio = /^\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?$/.test(work.videoAspectRatio || '')
    && work.videoAspectRatio.split('/').every(n => Number(n) > 0) ? work.videoAspectRatio : '16 / 9';
  return {
    youtubeId,
    embedUrl: youtubeId ? `https://www.youtube.com/embed/${youtubeId}?playsinline=1&rel=0` : '',
    watchUrl: youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : '',
    thumbnailUrl: work.thumbnailUrl || work.imageUrl || (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : ''),
    nativeUrl,
    invalidYouTube,
    isVideo: Boolean(youtubeId || nativeUrl || invalidYouTube),
    aspectRatio: ratio
  };
}
