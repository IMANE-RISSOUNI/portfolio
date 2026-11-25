const mainPath =
  "M27.8 8.9h35.9c9.2 0 16.8 4.5 21.7 12.4 2.1 8.4-8.3 22.9-24.3 26.6 7.4-3.6 8-16.9-2.9-19.2H27.8Z M24.8 28.6v28.3C13.8 60.6 5.2 66.1 2 74.4V47.1c0-7.2 11-13.9 22.8-18.5Z M32.1 70.4c9-2.8 18.8-4.5 29.6-5.1l24.7 28.8c1.3 1.4.3 3.4-1.4 3.4H58.2c-2.9 0-5-1.1-6.4-2.9Z M24.8 72.5V91c0 3.6-2.8 6.5-6.5 6.5H2v-5.3C4.6 85 14.8 76.7 24.8 72.5Z";
const accentPath =
  "M2 38.6V25.2C2 14.9 11.6 6.8 22.6 2.2c1.7-.8 2.9.8 2.9 2.1v11.2c0 5.1-2.8 9.2-7.6 12C12 31.1 7.4 34.1 2 38.6Z M85.3 21.1c3.3 4.7 5.1 10.8 5 17.3-.2 15.3-11.2 25.6-28.7 27-12.7 1-25 3.1-36.1 7.5C14.3 77.3 4 85.4 2 93.1V73.8c3.8-10.8 18.6-18.3 48.7-23.8 5.4-1 10.5-2 14.6-3.6 10.6-4.1 21.3-14.7 20-25.3Z";

export const logoLight = { main: "#093789", accent: "#55bdfb" };

export function LogoArtwork({
  size,
  className,
  title,
  colors,
}: {
  size: number;
  className?: string;
  title?: string;
  colors: { main: string; accent: string };
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 92.3 99.5"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g id="main" fill={colors.main}>
        <path d={mainPath} />
      </g>
      <g id="accent" fill={colors.accent}>
        <path d={accentPath} />
      </g>
    </svg>
  );
}

export function Logo({
  size = 32,
  className,
  title,
}: {
  size?: number;
  className?: string;
  title?: string;
} = {}) {
  return (
    <LogoArtwork
      size={size}
      className={className}
      title={title}
      colors={{ main: "var(--logo-main)", accent: "var(--logo-accent)" }}
    />
  );
}
