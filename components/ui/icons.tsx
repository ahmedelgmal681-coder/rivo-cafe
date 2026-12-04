import type { SVGProps } from "react";

/** Brand marks are not in the icon set any more, so they live here. */
export function InstagramIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TalabatIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M12 2c3.6 0 6.6 2.6 7.3 6.1.9.3 1.7 1.2 1.7 2.5V16a2 2 0 0 1-2 2h-1.2c-.3 2.3-2.1 4-4.3 4s-4-1.7-4.3-4H4.5a2 2 0 0 1-2-2v-2.4c0-.6.5-1.1 1.1-1.1.5 0 .9.3 1 .7.3 1 1.1 1.7 2.2 1.7.4 0 .8-.1 1.1-.3.3-.2.5-.5.6-.9l.4-1.6c.1-.5.6-.9 1.1-.9h5.5c.4 0 .7.1 1 .4.3.2.4.6.4 1 0 .7-.6 1.3-1.3 1.3h-1.9v.6c0 .3.3.6.6.6h1.9c.5 0 .8.4.8.8s-.4.8-.8.8h-1.9c-1.2 0-2.2-1-2.2-2.2v-.6h-1.3l-.2.8c-.2.8-.7 1.4-1.4 1.8v2.3c0 1.5 1.2 2.7 2.7 2.7s2.7-1.2 2.7-2.7v-.3h1.2a.5.5 0 0 0 .5-.5v-5.4c0-.7-.5-1.3-1.2-1.5C18.6 4.6 15.6 2.7 12 2.7z" />
    </svg>
  );
}
