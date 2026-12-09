import { GalleryView } from "../../components/gallery/GalleryView";
import { getGallery } from "../../lib/server/siteContent";

export const revalidate = 300;

export default async function GalleryPage() {
  return <GalleryView photos={await getGallery()} />;
}
