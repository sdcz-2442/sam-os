// Photo library shared by Photos and the Instagram style app. Personal photos
// come from content/photos.ts; dates only order the library and group it by month.
import { photos, type Photo } from "@/content";
import { asset } from "@/lib/asset";

export type LibraryPhoto = Photo;

const MEME_PHOTOS: LibraryPhoto[] = [
  {
    id: "meme-iq",
    src: asset("/os/iq-bell-curve.jpg"),
    width: 1024,
    height: 757,
    color: "#d9d4c7",
    location: "Internet",
    caption: "meme.jpg",
    date: "January 10, 2026",
    album: "memes",
  },
  {
    id: "meme-smart-rich",
    src: asset("/os/so-smart-why-not-rich.jpg"),
    width: 896,
    height: 829,
    color: "#efefef",
    location: "Internet",
    caption: "meme 2.jpg",
    date: "January 10, 2026",
    album: "memes",
  },
];

export const libraryPhotos: LibraryPhoto[] = [
  ...photos.map((photo) => ({ ...photo, src: asset(photo.src) })),
  ...MEME_PHOTOS,
];

const photoSources = new Map(libraryPhotos.map((photo) => [photo.id, photo.src]));
export const photoSrc = (id: string) => photoSources.get(id) ?? "";

export const photoIdsInAlbum = (album: LibraryPhoto["album"]) =>
  libraryPhotos.filter((photo) => photo.album === album).map((photo) => photo.id);
