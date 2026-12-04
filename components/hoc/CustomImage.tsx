import { asset } from "@/lib/asset";

interface CustomImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  // Required: passing it through the spread hid the img from the alt-text rule.
  alt: string;
}

// <img> for files under public/, with the base path applied.
export function CustomImage({ src, alt, ...props }: CustomImageProps) {
  return <img src={asset(src)} alt={alt} {...props} />;
}
