
export type Book = {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  reviews: string;
  categories: string[];
  available: boolean;
};

export const books: Book[] = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg",
    rating: 4.8,
    reviews: "2.3k",
    categories: ["Desarrollo personal", "Hábitos"],
    available: true,
  },
  {
    id: 2,
    title: "El Alquimista",
    author: "Paulo Coelho",
    cover: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg",
    rating: 4.7,
    reviews: "980",
    categories: ["Ficción", "Aventura"],
    available: true,
  },
  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg",
    rating: 4.8,
    reviews: "541",
    categories: ["Tecnología", "Programación"],
    available: true,
  },
];
