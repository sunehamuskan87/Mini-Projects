const express = require('express');
const app = express()
const fs = require('fs')
const cors = require('cors');
const { error } = require('console');

app.use(express.json());
// app.use(cors ({
//     origin: 'http://localhost:5173'
// }));

const FILE_PATH = './bookverse.json'

function readBooks() {
    try{
        const data = fs.readFileSync(FILE_PATH, 'utf-8')
        return JSON.parse(data);
    }
    catch(err) {
        console.log(err);
        return [];
    }
}

function saveBooks(books) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(books))
}

//validation middleware
const checkPublishedYear = (req, res, next) => {
    const {title, author, publishedYear} = req.body;
    if(typeof title!== "string" || title === '' || typeof author !== 'string' || author === ''){
        res.status(400).json({
            message: "Required"
        })
    }
    const year = new Date().getFullYear();
    if(publishedYear < 1000 && publishedYear > year){
        res.status(400).json({
            message: "Published Year must be in between 1000 and current year"
        })
    }
    next();
}

//Create a book
app.post('/books', checkPublishedYear, async (req,res) => {
    try {
        let books = readBooks();
        const {title, author, publishedYear} = req.body;

        if(!title || !author || !publishedYear) {
            return res.status(400).json ({
                message: "All fields are required"
            })
        }

        const newBook = {
            id: books.length+1,
            title,
            author,
            publishedYear
        }
        
        books.push(newBook);
        
        res.status(201).json({
            message: "Book created successfully",
        })

        saveBooks(books);
    }
    catch (error) {
        res.status(500).json({
            message: "Server error"
        })
    }
})

//Fetch all the books
app.get('/books', (req,res) => {
    //filter and search feature
    const {author, publishedYear} = req.query;

    let books = readBooks();
    if(author){
        books = books.filter(book => book.author.toLowerCase().includes(author.toLocaleLowerCase()))
    }

    if(publishedYear){
        const year = Number(publishedYear);
        books = books.filter(book => book.publishedYear === year)
    }

    if(books.length === 0){
        res.status(400).json({
            message: "No books found",
            books: books
        })  
    }else{
        res.status(200).json({
            message: "Books fetched successfully",
            books: books
        })  
    }

})

//Fetch a single book by id
app.get('/books/:id', (req,res) => {
    const bookId = Number(req.params.id);

    const book = books.find(book => book.id === bookId);
    if(!book) {
        res.status(404).json({
            message: "Book not found"
        })
    }
    res.json(book);
})

//Update a book by its id
app.patch('/books/:id', (req,res) => {
    let books = readBooks()
    const bookId = Number(req.params.id);

    const book = books.find(book => book.id === bookId);
    if(!book) {
        res.status(404).json({
            message: "Book not found"
        })
    }

    book.title = req.body.title ? req.body.title : book.title;
    book.author = req.body.author ?? book.author;
    book.publishedYear = req.body.publishedYear ?? book.publishedYear;

    res.status(200).json({
        message: "Book Updated successfully",
        books: books
    });
})

//Delete a book by its id
app.delete('/books/:id', (req, res) => {
    let books = readBooks();

    const bookId = Number(req.params.id);

    const bookIdx = books.findIndex(book => book.id === bookId);
    if(bookIdx === -1) {
        res.status(404).json({
            message: "Book not found"
        })
    }
    // books.splice(bookIdx, 1);
    
    books = books.filter(book => book.id !== bookId);
    res.json({
        message: "Book successfully deleted"
    });
})

//error handling middleware
app.use ((error, req, res, next) =>{
    console.log(error);
    res.status(500).json({
        message: "Internal server error"
    })
})

app.listen(3000, () => {
    console.log("Server is running")
})


