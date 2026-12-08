import { useEffect, useState } from 'react';
import { Camera, X, Zap } from 'lucide-react';
// [I SHOW] Grab our helper from apps/extension/utils/captureFrame.ts (`@/` = apps/extension/)
import { captureYouTubeFrame } from '@/utils/captureFrame';

interface ActiveVideo {
  videoId: string;
  videoUrl: string;
  videoTitle: string;
}
// capturing values of the active youtube video
function getActiveYouTubeVideo(): ActiveVideo | null {


  console.log("working");

  if (window.location.pathname !== '/watch') {
    return null;
  }

  const videoId = new URLSearchParams(window.location.search).get('v');
  if (!videoId) {
    return null;
  }

  const headerTitle = document
    .querySelector('h1.ytd-watch-metadata yt-formatted-string')
    ?.textContent?.trim();
  const fallbackTitle = document.title
    .replace(/^\(\d+\)\s*/, '')
    .replace(/\s*-\s*YouTube$/, '')
    .trim();



  return {
    videoId,
    videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
    videoTitle: headerTitle || fallbackTitle || 'Untitled YouTube Video',
  };
}

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [video, setVideo] = useState<ActiveVideo | null>(
    () => { return getActiveYouTubeVideo() }

  );

  // Listen for YouTube video switches (YouTube changes videos without reloading the page!)
  useEffect(() => {
    let timeoutId: number | undefined;

    const syncVideo = () => {
      setVideo(getActiveYouTubeVideo());
      // YouTube sometimes updates the title a moment after navigation finishes
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setVideo(getActiveYouTubeVideo());
      }, 500);
      console.log("timeoutId", timeoutId);
    };


    window.addEventListener('yt-navigate-finish', syncVideo);
    window.addEventListener('popstate', syncVideo);

    const titleEl = document.querySelector('title');
    const observer = titleEl
      ? new MutationObserver(() => setVideo(getActiveYouTubeVideo()))
      : null;
    if (titleEl && observer) {
      observer.observe(titleEl, { childList: true });
    }

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('yt-navigate-finish', syncVideo);
      window.removeEventListener('popstate', syncVideo);
      observer?.disconnect();
    };
  }, []);

  // Runs whenever you open a video or switch to a new video
  useEffect(() => {


    if (!video) return;

    // [I SHOW] Logging the active YouTube Video ID in the YouTube Tab Console:
    console.log('[CodeFrame Content] Video Totle:', video.videoTitle);
    console.log('[CodeFrame Content] Video URL:', video.videoUrl);

    // [YOUR TURN] Step 1: Log video.videoTitle and video.videoUrl right below!
    // Hint: console.log('[CodeFrame Content] Video info:', video.videoTitle, video.videoUrl);
  }, [video?.videoId, video?.videoTitle, video?.videoUrl]);

  // Hide completely when not watching a video (e.g. YouTube homepage)
  if (!video) {
    return null;
  }

  const handleCaptureClick = () => {
    console.log('[CodeFrame Content] Video Title:', video.videoTitle);

    // [YOUR TURN] Call captureYouTubeFrame(), save it into `const result`,
    // and console.log('[CodeFrame Sidebar] Capture result:', result);

    const result = captureYouTubeFrame();
    console.log('[CodeFrame Sidebar] Capture result:', result);
  };

  return (
    <div className="fixed right-[16px] top-[64px] z-[9999] font-sans text-zinc-100">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-[8px] rounded-full border border-indigo-400/30 bg-zinc-950/95 px-[14px] py-[10px] text-[13px] font-semibold text-white shadow-xl backdrop-blur transition hover:border-indigo-400 hover:bg-zinc-900"
        >
          <Zap className="h-[16px] w-[16px] text-indigo-400" />
          <span>CodeFrame</span>
        </button>
      ) : (
        <div className="flex w-[380px] flex-col overflow-hidden rounded-[14px] border border-zinc-800 bg-zinc-950/95 shadow-2xl backdrop-blur">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 px-[16px] py-[12px]">
            <div className="flex items-center gap-[8px]">
              <Zap className="h-[18px] w-[18px] text-indigo-400" />
              <span className="text-[15px] font-bold tracking-tight text-white">
                CodeFrame
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close CodeFrame sidebar"
              className="rounded-[8px] p-[6px] text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-[16px] w-[16px]" />
            </button>
          </div>

          {/* Active Video Info */}
          <div className="border-b border-zinc-800/80 bg-zinc-900/50 px-[16px] py-[12px]">
            <div className="mb-[6px] flex items-center gap-[8px]">
              <span className="rounded-[6px] bg-indigo-500/15 px-[8px] py-[2px] font-mono text-[11px] font-medium text-indigo-300">
                ID: {video.videoId}
              </span>
            </div>

            {/* [YOUR TURN] Step 3: Show the YouTube video title right here using {video.videoTitle} */}
            {/* Hint: <p className="line-clamp-2 text-[13px] font-medium text-zinc-200">{video.videoTitle}</p> */}
            <p className="line-clamp-2 text-[13px] font-medium text-zinc-200">{video.videoTitle}</p>
          </div>

          {/* Body / Capture Action */}
          <div className="flex flex-col gap-[12px] p-[16px]">
            <button
              type="button"
              onClick={handleCaptureClick}
              className="flex w-full items-center justify-center gap-[8px] rounded-[10px] bg-indigo-600 px-[14px] py-[10px] text-[13px] font-semibold text-white transition hover:bg-indigo-500"
            >
              <Camera className="h-[16px] w-[16px]" />
              <span>Capture Current Frame</span>
            </button>

            <p className="text-center text-[12px] text-zinc-500">
              Frame capture comes next in Task 4!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
