export interface GalleryItem {
  id: string;
  thumbnail: string;
  title: string;
  views: number;
  likes: number;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
}