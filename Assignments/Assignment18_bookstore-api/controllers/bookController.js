let books = [
  { id: 1, title: "Atomic Habits", authorId: 1 },
  { id: 2, title: "Rich Dad Poor Dad", authorId: 2 }
];

exports.getAllBooks = (req, res) => {
  res.json(books);
};

exports.getBookById = (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).send("Book not found");
  res.json(book);
};

exports.createBook = (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId
  };
  books.push(newBook);
  res.status(201).json(newBook);
};

exports.updateBook = (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).send("Book not found");

  book.title = req.body.title || book.title;
  book.authorId = req.body.authorId || book.authorId;

  res.json(book);
};

exports.deleteBook = (req, res) => {
  books = books.filter(b => b.id != req.params.id);
  res.send("Book deleted");
};