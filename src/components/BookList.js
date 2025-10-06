import React from "react";

function BookList({ books, removeBook }) {
  return (
    <div>
      <h2>All Books</h2>
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <ul>
          {books.map((b) => (
            <li key={b.bookId}>
              {b.bookId} - {b.title} by {b.author} | Issued:{" "}
              {b.isIssued ? "Yes" : "No"}
              <button onClick={() => removeBook(b.bookId)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
