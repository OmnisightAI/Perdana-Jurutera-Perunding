import type { HTMLAttributes } from "react";

type ModelViewerElementAttributes = HTMLAttributes<HTMLElement> & {
  src: string;
  alt: string;
  "camera-controls"?: boolean;
  "touch-action"?: string;
  "auto-rotate"?: boolean;
  "shadow-intensity"?: string;
  exposure?: string;
  "environment-image"?: string;
  loading?: "auto" | "eager" | "lazy";
  reveal?: "auto" | "interaction" | "manual";
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerElementAttributes;
    }
  }
}
