import {
  createSocialImage,
  socialImageSize,
} from "@/lib/metadata-images";

export const alt = "Landell Studio — engenharia de produto e interface";
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
