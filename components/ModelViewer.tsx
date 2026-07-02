"use client";

import Script from "next/script";

type ModelViewerProps = {
  src: string;
  alt: string;
};

export default function ModelViewer({ src, alt }: ModelViewerProps) {
  return (
    <>
      <Script
        id="model-viewer-script"
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
        strategy="afterInteractive"
      />

      <model-viewer
        src={src}
        alt={alt}
        camera-controls
        touch-action="pan-y"
        auto-rotate
        shadow-intensity="1.2"
        exposure="0.35"
        environment-image="neutral"
        loading="lazy"
        reveal="auto"
        className="block h-[420px] w-full md:h-[620px]"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #d7dde2 0%, #bac3cb 58%, #a5afb8 100%)",
        }}
      />
    </>
  );
}
