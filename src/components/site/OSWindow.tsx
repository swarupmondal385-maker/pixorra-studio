import type { CSSProperties, ReactNode } from "react";

/** A small desktop window: pixel title bar with three square buttons and a filename. */
export function OSWindow({
  title,
  caption,
  children,
  className = "",
  bar = "bg-[#f4f2ec]",
  style,
}: {
  title?: string;
  caption?: string;
  children: ReactNode;
  className?: string;
  bar?: string;
  style?: CSSProperties;
}) {
  return (
    <figure className={className} style={style}>
      <div className="overflow-hidden rounded-xl border-2 border-ink bg-white shadow-[5px_5px_0_0_#111]">
        <div className={`flex h-7 items-center gap-1.5 border-b-2 border-ink px-2.5 ${bar}`}>
          <span className="os-dot bg-pixel-pink" />
          <span className="os-dot bg-pixel-yellow" />
          <span className="os-dot bg-pixel-green" />
          {title && (
            <span className="mx-auto truncate pr-10 font-mono text-[11px] font-semibold text-ink/55">
              {title}
            </span>
          )}
        </div>
        {children}
      </div>
      {caption && (
        <figcaption className="mt-1.5 text-center font-mono text-[11px] text-ink/45">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
