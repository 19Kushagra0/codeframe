export type CaptureResult =
  | { ok: true; width: number; height: number }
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

  // [YOUR TURN] Step 2: Pause the video with video.pause(),
  // log '[CodeFrame Capture] Paused video:' with video.videoWidth and video.videoHeight,
  // and return { ok: true, width: video.videoWidth, height: video.videoHeight }!

  return {
    ok: true,
    width: video?.videoWidth ?? 0,
    height: video?.videoHeight ?? 0,
  };
}
