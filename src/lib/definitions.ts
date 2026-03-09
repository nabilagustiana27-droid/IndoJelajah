export type Destination = {
  id: string;
  name: string;
  slug: string;
  description: string;
  summary?: string;
  location: string;
  imagePlaceholderId: string;
  galleryImageIds: string[];
  popularAttractions: string[];
  category: string;
  isFeatured: boolean;
  createdAt: any; // Using 'any' for Firestore ServerTimestamp
  updatedAt?: any;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  summary?: string;
  author: string;
  publishedDate: string; // Should be ISO string or formatted date
  imagePlaceholderId: string;
  tags: string[];
  isPublished: boolean;
  createdAt: any; // Using 'any' for Firestore ServerTimestamp
  updatedAt?: any;
};

export type ContactSubmission = {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    submittedAt: any;
    isRead: boolean;
}
