import { useState } from 'react';

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]);

  const [form, setForm] = useState({ title: '', author: '' });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddBook = (event) => {
    event.preventDefault();
    if (form.title.trim() && form.author.trim()) {
      setBooks(prev => [...prev, { title: form.title, author: form.author }]);
      setForm({ title: '', author: '' });
    }
  };

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleAddBook}>
          <div>
            <label>
              Title
              <input name="title" value={form.title} onChange={handleInputChange} />
            </label>
          </div>
          <div>
            <label>
              Author
              <input name="author" value={form.author} onChange={handleInputChange} />
            </label>
          </div>
          <button type="submit">Add</button>
        </form>
      </div>

      <div className="bookCardsDiv">
        {books.map((book, idx) => (
          <div key={idx} className="bookCard">
            <h4>{book.title}</h4>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;






