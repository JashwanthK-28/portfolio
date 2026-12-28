import { useEffect, useId, useRef, useState } from "react";
import { animate, createScope, stagger } from "animejs";
import {
  FiPause,
  FiPlay,
  FiSkipBack,
  FiSkipForward,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";
import SignalOrb from "./SignalOrb";
import { TRACKS } from "../data/offTheClock";

const EQ_BARS = [0, 1, 2, 3, 4, 5, 6, 7];

function parseEmbed(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return { provider: "youtube", id: ytMatch[1] };
  }

  const spMatch = trimmed.match(
    /open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/i
  );
  if (spMatch) {
    return {
      provider: "spotify",
      id: spMatch[1],
      uri: `spotify:track:${spMatch[1]}`,
    };
  }

  return null;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

let ytApiPromise = null;
function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject();
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT);
    };
  });

  return ytApiPromise;
}

let spotifyApiPromise = null;
function loadSpotifyApi() {
  if (typeof window === "undefined") return Promise.reject();
  if (window.__spotifyIFrameAPI) return Promise.resolve(window.__spotifyIFrameAPI);
  if (spotifyApiPromise) return spotifyApiPromise;

  spotifyApiPromise = new Promise((resolve) => {
    const existing = document.querySelector(
      'script[src="https://open.spotify.com/embed/iframe-api/v1"]'
    );
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://open.spotify.com/embed/iframe-api/v1";
      tag.async = true;
      document.head.appendChild(tag);
    }
    const prev = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      window.__spotifyIFrameAPI = IFrameAPI;
      prev?.(IFrameAPI);
      resolve(IFrameAPI);
    };
  });

  return spotifyApiPromise;
}

export default function VinylPlayer({ reducedMotion = false }) {
  const rootRef = useRef(null);
  const eqAnimRef = useRef(null);
  const ytContainerId = `yt-audio-${useId().replace(/:/g, "")}`;
  const ytPlayerRef = useRef(null);
  const spContainerRef = useRef(null);
  const spControllerRef = useRef(null);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const activeTrack = TRACKS[selectedIndex];
  const parsedEmbed = parseEmbed(activeTrack?.embedUrl);
  const embedProvider = parsedEmbed?.provider ?? null;
  const embedId = parsedEmbed?.id ?? null;
  const embedUri = parsedEmbed?.uri ?? null;

  // Equaliser bars driven by Anime.js
  useEffect(() => {
    if (!rootRef.current) return undefined;

    const scope = createScope({ root: rootRef.current }).add(() => {
      const eqBars = rootRef.current?.querySelectorAll(".otc-eq-bar");
      if (!eqBars?.length) return;

      if (reducedMotion) {
        eqBars.forEach((bar, i) => {
          bar.style.transform = isPlaying
            ? `scaleY(${0.45 + (i % 3) * 0.2})`
            : "scaleY(0.18)";
        });
        return;
      }

      eqAnimRef.current?.pause();
      if (isPlaying) {
        eqAnimRef.current = animate(eqBars, {
          scaleY: [
            { to: 1, duration: 220, ease: "inOut(2)" },
            { to: 0.22, duration: 260, ease: "inOut(2)" },
          ],
          delay: stagger(65, { from: "center" }),
          loop: true,
        });
      } else {
        animate(eqBars, {
          scaleY: 0.18,
          duration: 240,
          ease: "out(2)",
        });
      }
    });

    return () => {
      eqAnimRef.current?.pause();
      scope.revert();
    };
  }, [isPlaying, reducedMotion]);

  // Poll YouTube audio playback progress
  useEffect(() => {
    if (!isPlaying || embedProvider !== "youtube") return undefined;
    const timer = window.setInterval(() => {
      const p = ytPlayerRef.current;
      if (!p?.getCurrentTime) return;
      try {
        setCurrentTime(p.getCurrentTime() || 0);
        setDuration(p.getDuration() || 0);
      } catch {
        // ignore
      }
    }, 300);
    return () => window.clearInterval(timer);
  }, [isPlaying, embedProvider]);

  // Lazy-load official audio-only YouTube IFrame API or compact Spotify embed
  useEffect(() => {
    let cancelled = false;

    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.destroy();
      } catch {
        // ignore
      }
      ytPlayerRef.current = null;
    }
    if (spControllerRef.current) {
      try {
        spControllerRef.current.destroy?.();
      } catch {
        // ignore
      }
      spControllerRef.current = null;
    }

    if (!embedProvider || !embedId) return undefined;

    if (embedProvider === "youtube") {
      loadYouTubeApi().then((YT) => {
        if (cancelled) return;
        ytPlayerRef.current = new YT.Player(ytContainerId, {
          height: "1",
          width: "1",
          videoId: embedId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (e) => {
              if (isMuted) e.target.mute();
              setDuration(e.target.getDuration?.() || 0);
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (
                event.data === YT.PlayerState.PAUSED ||
                event.data === YT.PlayerState.ENDED
              ) {
                setIsPlaying(false);
                if (event.data === YT.PlayerState.ENDED) {
                  setCurrentTime(0);
                }
              }
            },
          },
        });
      });
    } else if (embedProvider === "spotify" && spContainerRef.current && embedUri) {
      loadSpotifyApi().then((IFrameAPI) => {
        if (cancelled || !spContainerRef.current) return;
        IFrameAPI.createController(
          spContainerRef.current,
          {
            uri: embedUri,
            width: "100%",
            height: 80,
          },
          (controller) => {
            if (cancelled) {
              controller.destroy?.();
              return;
            }
            spControllerRef.current = controller;
            controller.addListener("playback_update", (e) => {
              if (typeof e?.data?.isPaused === "boolean") {
                setIsPlaying(!e.data.isPaused);
              }
              if (typeof e?.data?.position === "number") {
                setCurrentTime(e.data.position / 1000);
              }
              if (typeof e?.data?.duration === "number") {
                setDuration(e.data.duration / 1000);
              }
            });
          }
        );
      });
    }

    return () => {
      cancelled = true;
    };
  }, [embedProvider, embedId, embedUri, ytContainerId, isMuted]);

  const handleTogglePlay = () => {
    const next = !isPlaying;

    if (embedProvider === "youtube" && ytPlayerRef.current) {
      try {
        if (next) ytPlayerRef.current.playVideo();
        else ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore if player isn't ready yet
      }
    } else if (embedProvider === "spotify" && spControllerRef.current) {
      try {
        spControllerRef.current.togglePlay();
      } catch {
        // ignore
      }
    }

    setIsPlaying(next);
  };

  const handleSelectTrack = (idx) => {
    if (idx === selectedIndex) {
      handleTogglePlay();
      return;
    }
    setCurrentTime(0);
    setDuration(0);
    setSelectedIndex(idx);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    handleSelectTrack((selectedIndex - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleNext = () => {
    handleSelectTrack((selectedIndex + 1) % TRACKS.length);
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (embedProvider === "youtube" && ytPlayerRef.current?.seekTo) {
      try {
        ytPlayerRef.current.seekTo(val, true);
      } catch {
        // ignore
      }
    } else if (embedProvider === "spotify" && spControllerRef.current?.seek) {
      try {
        spControllerRef.current.seek(val);
      } catch {
        // ignore
      }
    }
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (embedProvider === "youtube" && ytPlayerRef.current) {
      try {
        if (next) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
      } catch {
        // ignore
      }
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div ref={rootRef} className="w-full max-w-5xl mx-auto flex flex-col gap-3">
      {/* Hidden audio-only container for YouTube IFrame Player API (no video shown) */}
      {embedProvider === "youtube" && (
        <div
          aria-hidden="true"
          className="fixed -left-[9999px] -top-[9999px] h-px w-px overflow-hidden pointer-events-none opacity-0"
        >
          <div id={ytContainerId} />
        </div>
      )}

      {/* Long Horizontal Rounded Music Player Bar */}
      <div className="nb-card shadow-nb-md rounded-3xl bg-white px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Left: Compact SignalOrb + Active Track */}
        <div className="flex items-center gap-3.5 shrink-0 lg:min-w-[230px]">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[2.5px] border-black bg-black overflow-hidden">
            <SignalOrb
              state={isPlaying ? "speaking" : "thinking"}
              size={48}
              color={activeTrack.labelBg === "#FFDE00" ? "#FFDE00" : "#00E5FF"}
              highlight={activeTrack.labelBg === "#FFDE00" ? "#FFF7B2" : "#B2F7FF"}
              speed={isPlaying ? 1.35 : 0.6}
              intensity={isPlaying ? 1.15 : 0.7}
              paused={reducedMotion || !isPlaying}
              onClick={handleTogglePlay}
              ariaLabel={isPlaying ? "Pause audio" : "Play audio"}
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-base uppercase leading-tight tracking-tight text-black truncate">
              {activeTrack.title}
            </h3>
            <p className="font-mono text-[10px] font-bold uppercase text-neutral-600 truncate">
              {activeTrack.subtitle || "Single"}
            </p>
          </div>
        </div>

        {/* Center: Controls + Scrubber */}
        <div className="flex flex-1 items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-paper text-black transition-all hover:bg-surface active:translate-y-0.5"
            >
              <FiSkipBack size={14} />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-black bg-accent text-black shadow-nb-sm transition-all hover:bg-nb-cyan active:translate-y-0.5 active:shadow-none"
            >
              {isPlaying ? (
                <FiPause size={16} />
              ) : (
                <FiPlay size={16} className="ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next track"
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-paper text-black transition-all hover:bg-surface active:translate-y-0.5"
            >
              <FiSkipForward size={14} />
            </button>
          </div>

          {/* Scrubber Bar */}
          <div className="flex flex-1 items-center gap-2 min-w-0">
            <span className="font-mono text-[10px] font-bold text-neutral-700 w-8 text-right shrink-0">
              {formatTime(currentTime)}
            </span>
            <div className="relative h-2.5 flex-1 overflow-hidden rounded-full border-2 border-black bg-surface">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={1}
                value={currentTime}
                onChange={handleSeek}
                disabled={!duration}
                aria-label="Seek track progress"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
              />
            </div>
            <span className="font-mono text-[10px] font-bold text-neutral-700 w-8 shrink-0">
              {duration > 0 ? formatTime(duration) : "--:--"}
            </span>
          </div>
        </div>

        {/* Right: Equaliser + Track Pills + Mute */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2 shrink-0">
          {/* Track Switch Pills */}
          <div className="flex items-center gap-1.5">
            {TRACKS.map((track, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  className={`rounded-full border-2 border-black px-3 py-1 font-mono text-[10px] font-bold uppercase whitespace-nowrap transition-all ${
                    isSelected
                      ? "bg-accent text-black shadow-nb-sm"
                      : "bg-paper text-black hover:bg-surface"
                  }`}
                >
                  {track.title}
                </button>
              );
            })}
          </div>

          {/* Equaliser */}
          <div
            aria-hidden="true"
            className="flex h-8 items-end gap-0.5 rounded-full border-2 border-black bg-black px-2.5 py-1.5"
          >
            {EQ_BARS.slice(0, 6).map((bar) => (
              <span
                key={bar}
                className="otc-eq-bar block h-full w-1 origin-bottom rounded-full bg-accent"
                style={{ transform: "scaleY(0.18)" }}
              />
            ))}
          </div>

          {embedProvider === "youtube" && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-paper text-black transition-all hover:bg-nb-cyan"
            >
              {isMuted ? <FiVolumeX size={14} /> : <FiVolume2 size={14} />}
            </button>
          )}
        </div>
      </div>

      {/* Compact Spotify audio-only bar (when a Spotify URL is set) */}
      {embedProvider === "spotify" && (
        <div className="overflow-hidden rounded-2xl border-[2.5px] border-black bg-black shadow-nb-sm">
          <div ref={spContainerRef} className="w-full" />
        </div>
      )}

      {!embedProvider && (
        <p className="text-center font-mono text-[10px] font-bold text-neutral-600">
          Add an official YouTube or Spotify URL in{" "}
          <code className="rounded border border-black bg-white px-1 py-0.5 text-black">
            src/data/offTheClock.js
          </code>{" "}
          to enable audio playback.
        </p>
      )}
    </div>
  );
}
