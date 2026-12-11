export type CaptureResult =
  | {
      ok: true;
      width: number;
      height: number;
      timestamp: number;
      frameBase64: string;
    }
  | { ok: false; error: string };

/** Find YouTube's main `<video>` player element on the page (shared by capture & seek). */
function findYouTubeVideo(): HTMLVideoElement | null {
  return (
    document.querySelector<HTMLVideoElement>('video.html5-main-video') ||
    document.querySelector('video')
  );
}

export function captureYouTubeFrame(): CaptureResult {
  // Stop cleanly if a YouTube ad is playing right now
  if (document.querySelector('.ad-showing')) {
    console.log('[CodeFrame Capture] Ad is playing — skipping capture.');
    return {
      ok: false,
      error: 'Please wait for the YouTube ad to finish before capturing.',
    };
  }

  // Find YouTube's <video> player element on the page
  const video = findYouTubeVideo();

  // Make sure an active video stream has loaded

if (!video || video.videoWidth === 0){
  return {
    ok: false,
    error: 'No active video stream found.',
  }
}
  
  // Pause the video so the frame stays still and log its real resolution

  video.pause();
  console.log('[CodeFrame Capture] Paused video:', video.videoWidth, video.videoHeight);

  // Create an offscreen <canvas> and cap width at 1280px without stretching
  const maxWidth = 1280;
  const canvas = document.createElement('canvas');


  
  if (video.videoWidth > maxWidth) {
    canvas.width = maxWidth;
    canvas.height = Math.round((video.videoHeight * maxWidth) / video.videoWidth);
  } else {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
  }
  // Compact shortcut (same result):
  // const scale = video.videoWidth > maxWidth ? maxWidth / video.videoWidth : 1;
  // canvas.width = Math.round(video.videoWidth * scale);
  // canvas.height = Math.round(video.videoHeight * scale);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      ok: false,
      error: 'Could not prepare screenshot canvas.',
    };
  }


  console.log(ctx);
  

  // Stamp the paused video onto the canvas and export it as a WebP image string

try {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const frameBase64 = canvas.toDataURL('image/webp', 0.85);
  console.log('[Codeframe Capture] Captured frame:', canvas.width, 'x', canvas.height, Math.round(frameBase64.length / 1024), 'KB');
  return {
    ok: true,
    width: canvas.width,
    height: canvas.height,
    timestamp: Math.floor(video.currentTime),
    frameBase64: frameBase64,
  };

} catch (error) {
  console.error('[CodeFrame Capture] Failed to capture frame:', error);
  return { ok: false, error: 'Could not capture frame from this video.' };
}

  
}

/** Turn raw seconds into a readable video badge like "00:05", "02:05", or "1:01:05". */
export function formatTimestamp(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }

  return `${mm}:${ss}`;
  // Compact shortcut (same result):
  // return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

// [YOUR TURN] Write `export function seekYouTubeVideo(seconds: number): boolean` below:
// 1. Call `const video = findYouTubeVideo();`
// 2. If `!video`, log '[CodeFrame Seek] No active <video> found.' and return false
// 3. Jump the player: `video.currentTime = Math.max(0, seconds);`
// 4. Resume playback safely: `video.play().catch(() => {});`
// 5. Log '[CodeFrame Seek] Jumped to:' with `formatTimestamp(seconds)` and return true!


export function seekYouTubeVideo(seconds:number): boolean{
  const video = findYouTubeVideo();
  if(!video){
    console.log('[CodeFrame Seek] No active video found')
    return false
  }
  video.currentTime = Math.max(0, seconds);
  video.play().catch(() => {});
  console.log('[CodeFrame Seek] Jumped to:', formatTimestamp(seconds));
  return true
}