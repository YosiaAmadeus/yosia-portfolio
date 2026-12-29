"use client";

import { useEffect, useRef, useState } from "react";

// Video project dengan efek loading: skeleton + spinner tampil sampai video siap diputar,
// dan muncul lagi saat video buffering. Rasio container mengikuti ukuran asli video
// (default 16:9 selama metadata belum terbaca) supaya tidak terpotong.
export default function ProjectVideo({ src, title }) {
  const videoRef = useRef(null);
  const [ratio, setRatio] = useState(null);
  const [ready, setReady] = useState(false); // load pertama selesai
  const [buffering, setBuffering] = useState(false); // tersendat saat sedang diputar

  const readMetadata = () => {
    const video = videoRef.current;
    if (video && video.videoWidth && video.videoHeight) {
      setRatio(`${video.videoWidth} / ${video.videoHeight}`);
    }
  };

  // Event media bisa terjadi sebelum React selesai hydrate (video autoplay),
  // jadi cek ulang state video saat komponen mount.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState >= 1) readMetadata();
    if (video.readyState >= 3) setReady(true);
  }, []);

  return (
    <div
      className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-gray-900 relative group"
      style={{ aspectRatio: ratio ?? "16 / 9" }}
    >
      <video
        ref={videoRef}
        src={src}
        title={title}
        autoPlay
        loop
        muted // browser hanya mengizinkan autoplay tanpa suara; pengunjung bisa menyalakan suara lewat controls
        controls
        playsInline
        preload="auto"
        onLoadedMetadata={readMetadata}
        onCanPlay={() => {
          setReady(true);
          setBuffering(false);
        }}
        onPlaying={() => {
          setReady(true);
          setBuffering(false);
        }}
        onWaiting={() => setBuffering(true)}
        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${
          ready ? "opacity-90 group-hover:opacity-100" : "opacity-0"
        }`}
      />

      {/* Overlay loading pertama: skeleton + spinner */}
      <div
        aria-hidden={ready}
        className={`absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-900 pointer-events-none transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 animate-pulse" />
        <div className="relative w-12 h-12 rounded-full border-4 border-white/20 border-t-white animate-spin" />
        <span className="relative text-xs font-semibold tracking-widest uppercase text-white/60">
          Loading video...
        </span>
      </div>

      {/* Spinner kecil saat buffering di tengah pemutaran (video tetap terlihat) */}
      {ready && buffering && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-10 h-10 rounded-full border-4 border-white/30 border-t-white animate-spin drop-shadow" />
        </div>
      )}
    </div>
  );
}
