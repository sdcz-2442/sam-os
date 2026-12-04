// Photos app and Lily's Instagram. Files go in public/sam/photos/.
// width and height are the real pixel size of the file.
export type Album = "lily" | "maya" | "animals" | "travel" | "memes";

export interface Photo {
  id: string;
  src: string;
  width: number;
  height: number;
  // Placeholder color while the image loads.
  color: string;
  location: string;
  caption: string;
  // "January 10, 2026"
  date: string;
  album: Album;
}

// TODO(sam): Lily, Maya, animals and travel photos.
export const photos: Photo[] = [];
