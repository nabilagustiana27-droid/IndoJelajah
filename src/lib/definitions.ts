export type Destination = {
  name: string;
  slug: string;
  location: string;
  description: string;
  popularAttractions: string[];
  imagePlaceholderId: string;
  galleryImageIds: string[];
};

export type Article = {
  title: string;
  slug: string;
  author: string;
  publishedDate: string;
  excerpt: string;
  content: string;
  tags: string[];
  imagePlaceholderId: string;
};
