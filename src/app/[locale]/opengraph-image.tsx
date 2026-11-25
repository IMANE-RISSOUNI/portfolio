import { ImageResponse } from "next/og";
import { LogoArtwork, logoLight } from "../../components/logo";
import { dictionaries } from "../../i18n/dictionaries";
import { isLocale, locales } from "../../i18n/locales";

export const alt = "Imane Rissouni — IR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { role } = dictionaries[isLocale(locale) ? locale : "en"].seo;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        gap: 64,
        padding: 88,
        background: "#f2f6fc",
        color: logoLight.main,
        fontFamily: "sans-serif",
      }}
    >
      <LogoArtwork size={220} colors={logoLight} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 72, fontWeight: 700 }}>Imane Rissouni</div>
        <div style={{ fontSize: 38 }}>{role}</div>
      </div>
    </div>,
    size,
  );
}
