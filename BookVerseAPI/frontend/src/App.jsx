import axios from 'axios';
import React from 'react'
import { useState } from 'react';

const API_URL = 'http://localhost:3000/books';
const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publishedYear: ""
  })

  const fetchBooks = async () => {
    try{
      setLoading(true);
      setError(""),
      const response = await axios.get(API_URL);
      if(!response.ok){
        throw new Error("Something went wrong");
      }
      setBooks(response.data)
    }
    catch (err) {
      console.log(err);
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
  }

  
  if(loading){
    <p>Loading...</p>
  }
  if(error){
    <p>{error}</p>
  }
  return (
    <>
      <h1>BooksVerse API</h1>
      <h2>Total Books:</h2>

      <input type="text" placeholder='Enter Book title'/>
      <br></br><br></br>
      <input type="text" placeholder='Enter Book Author'/>
      <br></br><br></br>
      <input type="date" placeholder='Enter Published year'/>
      <br></br><br></br>
      <button>Add Book</button>

    </>
    
  )
}

export default App