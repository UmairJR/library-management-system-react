import React, { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [issues, setIssues] = useState([]);

  // States
  const [bookId, setBookId] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [memberId, setMemberId] = useState(1);
  const [memberName, setMemberName] = useState("");
  const [issueBookId, setIssueBookId] = useState("");
  const [issueMemberId, setIssueMemberId] = useState("");
  const [returnBookId, setReturnBookId] = useState("");
  const [returnMemberId, setReturnMemberId] = useState("");
  const [next, setNext] = useState(1);
  // Add Book
  const addBook = (e) => {
    e.preventDefault();
    setBooks([...books, { bookId: parseInt(bookId), title, author, isIssued: false }]);
    setBookId(""); setTitle(""); setAuthor("");
  };

  // Add Member
const addMember = (e) => {
  e.preventDefault();
  if (!memberName) return;
  
  // Add with auto-increment ID
  setMembers([...members, { memberId: next, name: memberName }]);
  
  // Increment ID for next member
  setNext(next + 1);

  // Reset input
  setMemberName("");
};

  const [inputValue, setInputValue] = useState('');

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

 


  // Remove Book
  const removeBook = (id) => {
    setBooks(books.filter((b) => b.bookId !== id));
    setIssues(issues.filter((i) => i.bookId !== id));
  };

  // Remove Member
  const removeMember = (id) => {
  setMembers(members.filter((m) => m.memberId !== id));
  setIssues(issues.filter((i) => i.memberId !== id));
};

  // Issue Book
  const issueBook = (e) => {
    e.preventDefault();
    let book = books.find((b) => b.bookId === parseInt(issueBookId));
    let member = members.find((m) => m.memberId === parseInt(issueMemberId));

    if (!book) return alert("Book not found!");
    if (!member) return alert("Member not found!");
    if (book.isIssued) return alert("Book already issued!");

    book.isIssued = true;
    setIssues([...issues, { bookId: book.bookId, memberId: member.memberId }]);
    setBooks([...books]);
    setIssueBookId(""); setIssueMemberId("");
  };

  // Return Book
  const returnBook = (e) => {
    e.preventDefault();
    setIssues(issues.filter((i) => !(i.bookId === parseInt(returnBookId) && i.memberId === parseInt(returnMemberId))));
    setBooks(
      books.map((b) =>
        b.bookId === parseInt(returnBookId) ? { ...b, isIssued: false } : b
      )
    );
    setReturnBookId(""); setReturnMemberId("");
  };

  return (
    <div className="App">
      <nav className="navbar">
        <h1>📚 Library Management System</h1>
      </nav>
      <div className="container">

        {/* Book Section */}
        <section className="card">
          <h2>Books</h2>
          <form onSubmit={addBook} className="form">
            <input type="number" placeholder="Book ID" value={bookId} onChange={(e) => setBookId(e.target.value)} required />
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
            <button type="submit">Add Book</button>
          </form>
          {books.length === 0 ? <p>No books available</p> : (
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Title</th><th>Author</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.bookId}>
                    <td>{b.bookId}</td>
                    <td>{b.title}</td>
                    <td>{b.author}</td>
                    <td>{b.isIssued ? "Issued" : "Available"}</td>
                    <td><button className="delete" onClick={() => removeBook(b.bookId)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        
        <section className="card">
          <h2>Members</h2>
          
          <form className="form" onSubmit={addMember}>
    <input
      type="text"
      placeholder="Member Name"
      value={memberName}
      onChange={(e) => setMemberName(e.target.value)}
      required
    />
    <button type="submit">Add Member</button>
  </form>
          {members.length === 0 ? <p>No members yet</p> : (
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.memberId}>
                    <td>{m.memberId}</td>
                    <td>{m.name}</td>
                    <td><button className="delete" onClick={() => removeMember(m.memberId)}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* Issue Section */}
        <section className="card">
          <h2>Issue Book</h2>
          <form onSubmit={issueBook} className="form">
            <input type="number" placeholder="Book ID" value={issueBookId} onChange={(e) => setIssueBookId(e.target.value)} required />
            <input type="number" placeholder="Member ID" value={issueMemberId} onChange={(e) => setIssueMemberId(e.target.value)} required />
            <button type="submit">Issue</button>
          </form>
          <h3>Issued Books</h3>
          {issues.length === 0 ? <p>No books issued</p> : (
            <table>
              <thead>
                <tr>
                  <th>Book ID</th><th>Member ID</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((i, idx) => (
                  <tr key={idx}>
                    <td>{i.bookId}</td>
                    <td>{i.memberId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* Return Section */}
        <section className="card">
          <h2>Return Book</h2>
          <form onSubmit={returnBook} className="form">
            <input type="number" placeholder="Book ID" value={returnBookId} onChange={(e) => setReturnBookId(e.target.value)} required />
            <input type="number" placeholder="Member ID" value={returnMemberId} onChange={(e) => setReturnMemberId(e.target.value)} required />
            <button type="submit">Return</button>
          </form>
        </section>

      </div>
    </div>
  );
}

export default App;
