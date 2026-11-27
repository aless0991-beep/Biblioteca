
import type { Book } from "../data/books";
import "./BookCard.css";

type BookCardProps = {
  book: Book;
};

function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <img
        className="book-cover"
        src={book.cover}
        alt={`Portada de ${book.title}`}
      />

      <div className="book-info">
        <h3>{book.title}</h3>

        <p className="book-author">{book.author}</p>

        <span
          className={
            book.available
              ? "availability available"
              : "availability unavailable"
          }
        >
          <span aria-hidden="true">
            {book.available ? "✓" : "×"}
          </span>
          {book.available ? "Disponible" : "No disponible"}
        </span>

        <p className="book-rating">
          <span className="star" aria-hidden="true">★</span>
          <strong>{book.rating}</strong>
          <span className="reviews">({book.reviews})</span>
        </p>

        <div className="book-categories">
          {book.categories.map((category) => (
            <span key={category} className="category">
              {category}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default BookCard;
