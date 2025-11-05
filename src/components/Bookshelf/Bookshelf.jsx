import { useState } from 'react';

const Bookshelf = () => {
const [newBooks, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);
// const [title,setTitle] = useState("");
// const [author,setAuthor] = useState("");

  
const [data, setData] = useState ({
     title: "",
    author  : ""
})
const handleInputChange = (event) => {
    const {name,value} = event.target;
    setData((f )=> ({ ...f ,[name]: value }));
  };

 const handleSubmit = (event) => {
  event.preventDefault();
  setBooks((f) => [...newBooks, { title: data.title, author: data.author}]);
  setData({title: "", author: "" });
 };


  return (
    <>




    
    <div className="formDiv">
    <h3>Add a Book</h3>

    <label htmlFor='title'>Title:</label>
    <form onSubmit={handleSubmit}>
      <input type="text"
      name="title"
      value={data.title}
      onChange={handleInputChange}
      placeholder="Book Title"
      />
      <label htmlFor='author'>Author:</label>
      <input type="text"
      name="author"
      value={data.author}
      onChange={handleInputChange}
      placeholder="Author"
      />
      <button type="submit">Add Book</button>
    </form>
        

</div>
<div className="bookCardsDiv">{/* Book cards will display here */}
  <ul>
    {newBooks.map((book, index) => (
      <div className='bookCardsDiv' key={index}>
        <li>{book.title} by {book.author}</li>
        <h5>{book.title}</h5>
        <h6>By {book.author}</h6>
      </div>
    ))}
  </ul>

  
  </div>
  
  
  


    </>
     )};
export default Bookshelf





