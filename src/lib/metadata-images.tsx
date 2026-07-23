import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const socialImageSize = {
  width: 1_200,
  height: 630,
} as const;

export const iconImageSize = {
  width: 64,
  height: 64,
} as const;

const metadataImageTokens = {
  socialPadding: 72,
  socialRadius: 24,
  socialMarkSize: 72,
  socialTitleSize: 78,
  socialTitleWidth: 920,
  socialLabelSize: 22,
  socialDescriptionSize: 25,
  socialDescriptionWidth: 760,
  socialAccentWidth: 144,
  socialAccentHeight: 4,
  socialGapSmall: 18,
  socialGapLarge: 32,
  socialBorderWidth: 1,
  iconPadding: 6,
  iconRadius: 14,
  iconFontSize: 36,
  iconBorderWidth: 1,
  fullSize: "100%",
  fontWeightMedium: 500,
  socialTitleLetterSpacing: "-0.04em",
  socialTitleLineHeight: 0.98,
  socialDescriptionLineHeight: 1.35,
} as const;

const colorTokenNames = {
  background: "--color-background",
  surface: "--color-surface",
  textPrimary: "--color-text-primary",
  textSecondary: "--color-text-secondary",
  brand: "--color-brand",
  brandLight: "--color-brand-light",
  accent: "--color-accent",
  border: "--color-border",
} as const;

function resolveVariable(stylesheet: string, value: string): string {
  const varMatch = /^var\(--([^)]+)\)$/.exec(value.trim());
  if (!varMatch) return value.trim();
  return resolveVariable(stylesheet, readToken(stylesheet, `--${varMatch[1]}`));
}

function readToken(stylesheet: string, tokenName: string) {
  const declaration = new RegExp(`${tokenName}:\\s*([^;]+);`).exec(stylesheet);

  if (!declaration?.[1]) {
    throw new Error(`Token LDL ausente: ${tokenName}`);
  }

  return resolveVariable(stylesheet, declaration[1].trim());
}

const loadMetadataImageAssets = cache(async () => {
  const [stylesheet, fontBuffer] = await Promise.all([
    readFile(join(process.cwd(), "src/styles/tokens/colors.css"), "utf8"),
    readFile(join(process.cwd(), "src/app/fonts/Satoshi-Medium.ttf")),
  ]);

  const colors = Object.fromEntries(
    Object.entries(colorTokenNames).map(([role, tokenName]) => [
      role,
      readToken(stylesheet, tokenName),
    ]),
  ) as Record<keyof typeof colorTokenNames, string>;

  const fontData = fontBuffer.buffer.slice(
    fontBuffer.byteOffset,
    fontBuffer.byteOffset + fontBuffer.byteLength,
  ) as ArrayBuffer;

  return { colors, fontData };
});

export async function createSocialImage() {
  const { colors, fontData } = await loadMetadataImageAssets();

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: metadataImageTokens.fullSize,
        height: metadataImageTokens.fullSize,
        flexDirection: "column",
        justifyContent: "space-between",
        padding: metadataImageTokens.socialPadding,
        border: `${metadataImageTokens.socialBorderWidth}px solid ${colors.border}`,
        background: colors.background,
        color: colors.textPrimary,
        fontFamily: "Satoshi",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: metadataImageTokens.socialGapSmall,
        }}
      >
        <div
          style={{
            display: "flex",
            width: metadataImageTokens.socialMarkSize,
            height: metadataImageTokens.socialMarkSize,
            alignItems: "center",
            justifyContent: "center",
            border: `${metadataImageTokens.socialBorderWidth}px solid ${colors.brand}`,
            borderRadius: metadataImageTokens.socialRadius,
            background: colors.surface,
            color: colors.brandLight,
            fontSize: metadataImageTokens.socialDescriptionSize,
            fontWeight: metadataImageTokens.fontWeightMedium,
          }}
        >
          L
        </div>
        <div
          style={{
            display: "flex",
            color: colors.textSecondary,
            fontSize: metadataImageTokens.socialLabelSize,
            fontWeight: metadataImageTokens.fontWeightMedium,
          }}
        >
          {siteConfig.name} / {siteConfig.version}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: metadataImageTokens.socialGapLarge,
        }}
      >
        <div
          style={{
            display: "flex",
            width: metadataImageTokens.socialAccentWidth,
            height: metadataImageTokens.socialAccentHeight,
            background: colors.accent,
          }}
        />
        <div
          style={{
            display: "flex",
            maxWidth: metadataImageTokens.socialTitleWidth,
            color: colors.textPrimary,
            fontSize: metadataImageTokens.socialTitleSize,
            fontWeight: metadataImageTokens.fontWeightMedium,
            letterSpacing: metadataImageTokens.socialTitleLetterSpacing,
            lineHeight: metadataImageTokens.socialTitleLineHeight,
          }}
        >
          {siteConfig.headline}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: metadataImageTokens.socialDescriptionWidth,
            color: colors.textSecondary,
            fontSize: metadataImageTokens.socialDescriptionSize,
            lineHeight: metadataImageTokens.socialDescriptionLineHeight,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    </div>,
    {
      ...socialImageSize,
      fonts: [
        {
          name: "Satoshi",
          data: fontData,
          style: "normal",
          weight: metadataImageTokens.fontWeightMedium,
        },
      ],
    },
  );
}

export async function createIconImage() {
  const { colors, fontData } = await loadMetadataImageAssets();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: metadataImageTokens.fullSize,
        height: metadataImageTokens.fullSize,
        alignItems: "center",
        justifyContent: "center",
        padding: metadataImageTokens.iconPadding,
        border: `${metadataImageTokens.iconBorderWidth}px solid ${colors.brand}`,
        borderRadius: metadataImageTokens.iconRadius,
        background: colors.surface,
        color: colors.brandLight,
        fontFamily: "Satoshi",
        fontSize: metadataImageTokens.iconFontSize,
        fontWeight: metadataImageTokens.fontWeightMedium,
      }}
    >
      L
    </div>,
    {
      ...iconImageSize,
      fonts: [
        {
          name: "Satoshi",
          data: fontData,
          style: "normal",
          weight: metadataImageTokens.fontWeightMedium,
        },
      ],
    },
  );
}
