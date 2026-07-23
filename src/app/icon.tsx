import { createIconImage, iconImageSize } from "@/lib/metadata-images";

export const size = iconImageSize;
export const contentType = "image/png";

export default function Icon() {
  return createIconImage();
}
