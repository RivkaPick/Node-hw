const Book = require("./book.model");
class LibraryService {
  constructor() {
    this.Books = [];
  }
  getallbooks() {
    return this.Books;
  }
  getbookid(id) {
    return this.Books.find((book) => book.id === id);
  }
  addbook(title, category, moshal) {
    const newbook = new Book(title, category, moshal);
    this.Books.push(newbook);
    return newbook;
  }
  deletebookid(id) {
    const book = this.getbookid(id);
    if (!book) return false;
    this.Books = this.Books.filter((b) => b.id !== id);
    return true;
  }
  updatebook(id, updeteDate) {
    const book = this.getbookid(id);
    if (!book) return null;
    if (updeteDate.title) book.title = updeteDate.title;
    if (updeteDate.category) book.category = updeteDate.category;
    if (updeteDate.moshal) book.moshal = updeteDate.moshal;
    return book;
  }
}
module.exports = LibraryService;
