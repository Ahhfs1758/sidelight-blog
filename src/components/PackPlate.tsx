"use client";

import { PlateLightbox, type LightboxSlide } from "./PlateLightbox";
import { useLocale } from "./LocaleProvider";
import { DARK_PLATES, type PackImage } from "@/lib/lacquerPack";
import type { Locale } from "@/lib/i18n/locales";

export function packCaption(image: PackImage, locale: Locale): string {
  if (locale === "zh-CN") return image.caption.zh;
  if (locale === "zh-HK") return image.caption.hk;
  if (locale === "zh-TW") return image.caption.tw;
  return image.caption.en;
}

export function PackPlate({
  image,
  aspect = "wide",
  showCaption = true,
  lightbox = false,
  eager = false,
  code,
  index,
  gallery,
  galleryIndex,
}: {
  image: PackImage;
  aspect?: "wide" | "card" | "compact" | "inline";
  showCaption?: boolean;
  lightbox?: boolean;
  eager?: boolean;
  code?: string;
  index?: number;
  gallery?: LightboxSlide[];
  galleryIndex?: number;
}) {
  const { locale, messages } = useLocale();
  const caption = packCaption(image, locale);
  const dark = DARK_PLATES.has(image.src);

  const figure = (
    <figure className={`editorial-plate pack-plate is-${aspect} ${dark ? "is-dark-plate" : ""}`}>
      <div className="editorial-plate-frame pack-plate-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="plate-photo pack-plate-photo"
          src={image.src}
          alt={caption}
          width={1280}
          height={720}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        {lightbox && (
          <span className="plate-lightbox-hint pack-plate-hint" aria-hidden="true">
            {messages.lightbox.hint}
          </span>
        )}
      </div>
      {showCaption && (
        <figcaption className="editorial-plate-caption pack-plate-caption">
          {code && <span className="plate-code">{code}</span>}
          {index !== undefined && <span className="plate-code">{messages.ui.fig} {String(index).padStart(2, "0")}</span>}
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );

  if (!lightbox) return figure;
  return (
    <PlateLightbox
      src={image.src}
      caption={caption}
      code={code ?? (index !== undefined ? `${messages.ui.fig} ${String(index).padStart(2, "0")}` : undefined)}
      gallery={gallery}
      initialIndex={galleryIndex}
    >
      {figure}
    </PlateLightbox>
  );
}
