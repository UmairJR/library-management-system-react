import React, { useState } from "react";

function ReturnBookForm({ returnBook }) {
  const [bookId, setBookId] = useState("");
  const [memberId, setMemberId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    returnBook(parseInt(bookId), parseInt(memberId));
    setBookId("");
    setMemberId("");
  };

  return (
    <div>
      <h2>Return Book</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Book ID"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Member ID"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          required
        />
        <button type="submit">Return</button>
      </form>
    </div>
  );
}

export default ReturnBookForm;
