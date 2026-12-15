export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Book {
  id: number;
  isbn: string;
  title: string;
  author: string;
  category: string;
  tags: string[];
  price: number;
  cover: string;
  synopsis: string;
  year: number;
  pages: number;
  publisher: string;
  stock: number;
  rating: number;
  reviews: Review[];
}
