
import { books } from "../data/books";
import BookCard from "./BookCard";
import "./Destacados.css";

type DestacadosProps = {
  search: string;
};

function Destacados({ search }: DestacadosProps) {
  const normalizedSearch = search.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const searchableText = [
      book.title,
      book.author,
      ...book.categories,
    ].join(" ").toLowerCase();

    return searchableText.includes(normalizedSearch);
  });

  return (
    <section className="featured-books" id="explorar">
      <div className="section-heading">
        <h2>Libros destacados</h2>
        <a href="#explorar">Ver todos <span aria-hidden="true">→</span></a>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p className="no-results">
          No encontramos libros que coincidan con tu búsqueda.
        </p>
      )}
    </section>
  );
}

export default Destacados;
