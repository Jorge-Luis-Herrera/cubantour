import type { ElementType } from "react";

interface RichTextProps {
  html: string;
  as?: ElementType;
  className?: string;
}

/**
 * Renders the small set of trusted static dictionary values that contain
 * simple inline markup (<em>, <strong>, <br>). Never pass user input here.
 */
export function RichText({ html, as: Tag = "span", className }: RichTextProps) {
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: static trusted dictionary markup only, never user input
    <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
