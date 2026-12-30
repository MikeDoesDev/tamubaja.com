import Image from "next/image";
import { DEFAULT_FACE, FACES } from "@/lib/faces";

// aspect: the frame's width / height. head: how much of the frame's height the head fills.
// centerY: where the middle of the head sits, in percent from the top.
// round is a close-up of the face; card is a standard head-and-shoulders portrait, the same for everyone.
const FRAMES = {
  round: { aspect: 1, head: 0.86, centerY: 50 },
  card: { aspect: 4 / 5, head: 0.54, centerY: 42 },
} as const;

const PHOTO_ASPECT = 4 / 5;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A 4:5 headshot framed so every head is about the same size and in the same spot. The parent must be positioned and hide its overflow. */
export function FacePhoto({
  src,
  frame,
  sizes,
  alt = "",
  className = "",
}: {
  src: string;
  frame: keyof typeof FRAMES;
  sizes: string;
  alt?: string;
  className?: string;
}) {
  const { aspect, head, centerY } = FRAMES[frame];
  const [centerX, top, chin] = FACES[src] ?? DEFAULT_FACE;
  // Photo size relative to the frame: 1 means as wide as the frame.
  const width = Math.max(1, (head * 100 * PHOTO_ASPECT) / ((chin - top) * aspect));
  const height = (width * aspect) / PHOTO_ASPECT;
  // Center the face, but never slide the photo past its own edges.
  const left = clamp(50 - width * centerX, 100 - width * 100, 0);
  const offsetTop = clamp(centerY - (height * (top + chin)) / 2, 100 - height * 100, 0);

  return (
    <span
      className={`absolute block ${className}`}
      style={{
        width: `${(width * 100).toFixed(1)}%`,
        height: `${(height * 100).toFixed(1)}%`,
        left: `${left.toFixed(1)}%`,
        top: `${offsetTop.toFixed(1)}%`,
      }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </span>
  );
}
