/**
 * JunAvatar — Profile photo for Suraj Kumar Singh used across the site.
 */
import { cn } from "@/lib/utils";

interface JunAvatarProps {
  /** Rendered width and height in CSS pixels */
  size: number;
  className?: string;
}

export function JunAvatar({ size, className }: JunAvatarProps) {
  return (
    <img
      src="/profile-full.webp"
      width={size}
      height={size}
      alt="Suraj Kumar Singh"
      decoding="async"
      className={cn("shrink-0 bg-muted object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}
