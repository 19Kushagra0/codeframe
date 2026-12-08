export type CaptureResult =
  | {
      ok: true;
      width: number;
      height: number;
      timestamp: number;
      frameBase64: string;
    }
  | { ok: false; error: string };

export function captureYouTubeFrame(): CaptureResult {
  // [I SHOW] 1. Stop cleanly if a YouTube ad is playing right now
  if (document.querySelector('.ad-showing')) {
    console.log('[CodeFrame Capture] Ad is playing — skipping capture.');
    return {
      ok: false,
      error: 'Please wait for the YouTube ad to finish before capturing.',
    };
  }

  // [I SHOW] 2. Find YouTube's <video> player element on the page
  const video =
    document.querySelector<HTMLVideoElement>('video.html5-main-video') ||
    document.querySelector('video');

  // [YOUR TURN] Step 1: Check if !video or video.videoWidth === 0.
  // If so, return { ok: false, error: 'No active video stream found.' }

if (!video || video.videoWidth === 0){
  return {
    ok: false,
    error: 'No active video stream found.',
  }
}
  
  // [YOUR TURN] Step 2: Pause the video with video.pause(),
  // log '[CodeFrame Capture] Paused video:' with video.videoWidth and video.videoHeight,
  // and return { ok: true, width: video.videoWidth, height: video.videoHeight }!

  video.pause();
  console.log('[CodeFrame Capture] Paused video:', video.videoWidth, video.videoHeight);

  // [I SHOW] Round 2: Create an offscreen <canvas> and cap width at 1280px without stretching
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

  // [YOUR TURN] Round 2: Inside a try { ... } catch { ... } block:
  // 1. Draw the paused video frame: ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  // 2. Turn the canvas into a WebP image string: const frameBase64 = canvas.toDataURL('image/webp', 0.85);
  // 3. Log size in KB: console.log('[CodeFrame Capture] Captured frame:', canvas.width, 'x', canvas.height, Math.round(frameBase64.length / 1024), 'KB');
  // 4. Return { ok: true, width: canvas.width, height: canvas.height, timestamp: Math.floor(video.currentTime), frameBase64 }
  // 5. In catch: return { ok: false, error: 'Could not capture frame from this video.' }

  return {
    ok: true,
    width: canvas.width,
    height: canvas.height,
    timestamp: Math.floor(video.currentTime),
    frameBase64: '',
  };
}
