let authors = [
  { id: 1, name: "James Clear" },
  { id: 2, name: "Robert Kiyosaki" }
];

exports.getAllAuthors = (req, res) => {
  res.json(authors);
};

exports.getAuthorById = (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Author not found");
  res.json(author);
};

exports.createAuthor = (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name
  };
  authors.push(newAuthor);
  res.status(201).json(newAuthor);
};

exports.updateAuthor = (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).send("Author not found");

  author.name = req.body.name || author.name;
  res.json(author);
};

exports.deleteAuthor = (req, res) => {
  authors = authors.filter(a => a.id != req.params.id);
  res.send("Author deleted");
};