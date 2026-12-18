import { useEffect, useState } from 'react';
import { Camera, Chrome, X, Zap } from 'lucide-react';
import type { SnippetDTO } from '@codeframe/shared';
// Helpers to pause YouTube, grab a WebP frame, format time, and jump to a second
import {
  captureYouTubeFrame,
  formatTimestamp,
  seekYouTubeVideo,
} from '@/utils/captureFrame';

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
  // Store the latest captured WebP screenshot, its video second, or a polite error message
  const [capturedFrame, setCapturedFrame] = useState<string | null>(null);
  const [capturedTimestamp, setCapturedTimestamp] = useState<number | null>(null);
  const [captureError, setCaptureError] = useState<string | null>(null);
  // Store note/code inputs and locally saved snippet cards
  const [userNote, setUserNote] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [savedSnippets, setSavedSnippets] = useState<SnippetDTO[]>([]);

  // Listen for YouTube video switches (YouTube changes videos without reloading the page!)
  useEffect(() => {
    let timeoutId: number | undefined;

    const syncVideo = () => {
      setVideo(getActiveYouTubeVideo());
      setCapturedFrame(null);
      setCapturedTimestamp(null);
      setCaptureError(null);
      setUserNote('');
      setManualCode('');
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

  // Load previously saved cards back from Chrome storage when the sidebar first opens
  useEffect(() => {
    const loadSavedSnippets = async () => {
      const stored = await browser.storage.local.get('codeFrame_snippets');
      const items = stored.codeFrame_snippets;
      if (Array.isArray(items)) {
        setSavedSnippets(items as SnippetDTO[]);
      }
    };

    loadSavedSnippets();
  }, []);

  // Runs whenever you open a video or switch to a new video
  useEffect(() => {


    if (!video) return;

    // Log active YouTube video info in the tab Console
    console.log('[CodeFrame Content] Video Totle:', video.videoTitle);
    console.log('[CodeFrame Content] Video URL:', video.videoUrl);
  }, [video?.videoId, video?.videoTitle, video?.videoUrl]);

  // Hide completely when not watching a video (e.g. YouTube homepage)
  if (!video) {
    return null;
  }

  // Pick only saved cards that belong to the YouTube video you're watching right now
  const videoSnippets = savedSnippets.filter(
    (snippet) => snippet.videoId === video.videoId,
  );

  const handleCaptureClick = () => {
    console.log('[CodeFrame Content] Video Title:', video.videoTitle);

    // Capture the paused YouTube video frame
    const result = captureYouTubeFrame();
    console.log('[CodeFrame Sidebar] Capture result:', result);

    console.log("capturedTimestamp: ", capturedTimestamp);

    // Save the screenshot + second on success, or show the error message if blocked
    if (result.ok) {
      setCaptureError(null);
      setCapturedFrame(result.frameBase64);
      setCapturedTimestamp(result.timestamp);
    } else {
      setCaptureError(result.error);
    }
  };

  // Build one saved snippet card and persist it into Chrome's local storage
  const handleSaveSnippet = async () => {
    if (!capturedFrame || capturedTimestamp === null) {
      return;
    }

    const trimmedNote = userNote.trim();
    const trimmedCode = manualCode.trim();


    let noteValue: string | null = null;
    if (trimmedNote) {
      noteValue = trimmedNote;
    }



    // Compact shortcut (same result):
    // const noteValue = trimmedNote || null;



    const newSnippet: SnippetDTO = {
      id: crypto.randomUUID(),
      videoId: video.videoId,
      videoUrl: video.videoUrl,
      videoTitle: video.videoTitle,
      timestamp: capturedTimestamp,
      frameBase64: capturedFrame,
      extractedCode: trimmedCode || '// Saved locally — AI extracts code in Task 7',
      language: trimmedCode ? 'text' : 'pending',
      explanation: trimmedNote || 'Captured from YouTube',
      userNote: noteValue,
      createdAt: new Date().toISOString(),
    };

    const nextSnippets = [newSnippet, ...savedSnippets];

    // Update UI list, persist to Chrome storage, and reset the preview form
    setSavedSnippets(nextSnippets);
    // localStorage.setItem("nextSnippets", JSON.stringify(nextSnippets))

    await browser.storage.local.set({ codeFrame_snippets: nextSnippets });
    console.log("[codeFrame_snippets] : ", nextSnippets);

    setUserNote("");
    setManualCode("");
    setCapturedFrame(null);
    setCapturedTimestamp(null);
  }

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

            {/* Show the active YouTube video title */}
            <p className="line-clamp-2 text-[13px] font-medium text-zinc-200">{video.videoTitle}</p>
          </div>

          {/* Body / Capture Action */}
          <div className="flex max-h-[80vh] flex-col gap-[12px] overflow-y-auto p-[16px]">
            <button
              type="button"
              onClick={handleCaptureClick}
              className="flex w-full items-center justify-center gap-[8px] rounded-[10px] bg-indigo-600 px-[14px] py-[10px] text-[13px] font-semibold text-white transition hover:bg-indigo-500"
            >
              <Camera className="h-[16px] w-[16px]" />
              <span>Capture Current Frame</span>
            </button>

            {/* Show friendly error banner when capture fails (e.g. YouTube ad) */}
            {captureError && (
              <p className="rounded-[8px] border border-red-500/40 bg-red-500/10 px-[12px] py-[8px] text-[12px] text-red-300">
                {captureError}
              </p>
            )}

            {/* Show helpful starting hint when neither a frame nor an error is present */}
            {!capturedFrame && !captureError && (
              <p className="text-center text-[12px] text-zinc-500">
                Pause near code and click Capture to preview the frame.
              </p>
            )}

            {/* Show the captured video frame preview, jump timestamp button, and note/save form */}
            {capturedFrame && (
              <div className="flex flex-col gap-[10px]">
                {capturedTimestamp !== null && (
                  <div className="flex items-center justify-between gap-[8px]">
                    <button
                      type="button"
                      className="flex items-center gap-[6px] rounded-[6px] bg-indigo-500/20 px-[10px] py-[5px] font-mono text-[12px] font-medium text-indigo-300 transition hover:bg-indigo-500/30"
                      onClick={() => {
                        seekYouTubeVideo(capturedTimestamp);
                      }}
                    >
                      {formatTimestamp(capturedTimestamp)} ▶
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCapturedTimestamp(null);
                        setCapturedFrame(null);
                        setUserNote('');
                        setManualCode('');
                      }}
                      className="rounded-[6px] bg-zinc-800 px-[10px] py-[5px] font-mono text-[12px] font-medium text-zinc-200 transition hover:bg-zinc-700"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <img
                  src={capturedFrame}
                  alt="Captured YouTube frame"
                  className="w-full rounded-[10px] border border-zinc-800 object-cover"
                />

                {/* Quick Note controlled input */}
                <input
                  type="text"
                  value={userNote}
                  onChange={(event) => setUserNote(event.target.value)}
                  placeholder="Quick note (e.g. Custom hook for debouncing)"
                  className="w-full rounded-[8px] border border-zinc-700 bg-zinc-900 px-[12px] py-[8px] text-[12px] text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                />

                {/* Code textarea and Save Snippet action */}
                <div className="flex flex-col gap-[8px]">
                  <textarea
                    rows={3}
                    value={manualCode}
                    onChange={(e) => { setManualCode(e.target.value) }}
                    placeholder="Optional: paste/type code here..."
                    className="w-full rounded-[8px] border border-zinc-700 bg-zinc-900 px-[12px] py-[8px] font-mono text-[12px] text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveSnippet}
                    className="flex w-full items-center justify-center rounded-[10px] bg-emerald-600 px-[14px] py-[10px] text-[13px] font-semibold text-white transition hover:bg-emerald-500"
                  >
                    Save Snippet
                  </button>
                </div>


              </div>
            )}

            {/* List of saved cards for the active YouTube video */}
            {videoSnippets.length > 0 && (
              <div className="mt-[4px] flex flex-col gap-[8px] border-t border-zinc-800 pt-[12px]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Saved Snippets ({videoSnippets.length})
                </p>

                {/* Render each saved snippet card with a clickable timestamp jump button, optional note, and code box */}
                {videoSnippets.map((snippet) => {
                  return (
                    <div
                      key={snippet.id}
                      className="flex flex-col gap-[6px] rounded-[8px] border border-zinc-800 bg-zinc-900/70 p-[10px]"
                    >
                      <button
                        type="button"
                        className="self-start rounded-[6px] bg-indigo-500/20 px-[8px] py-[3px] font-mono text-[11px] font-medium text-indigo-300 transition hover:bg-indigo-500/30"
                        onClick={() => {
                          seekYouTubeVideo(snippet.timestamp);
                        }}
                      >
                        {formatTimestamp(snippet.timestamp)} ▶
                      </button>

                      {/* Optional user note and saved code box */}
                      {snippet.userNote && (<p className="text-[12px] text-zinc-200">{snippet.userNote}</p>)}
                      <pre className="max-h-[120px] overflow-auto rounded-[6px] bg-zinc-950 p-[8px] font-mono text-[11px] text-zinc-300">{snippet.extractedCode}</pre>
                    </div>
                  );
                })}


              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
