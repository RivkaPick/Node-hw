class Book {
  static id = 1;

  constructor(title, category, moshal) {
    this.id = Book.id++;
    this.title = title;
    this.category = category;
    this.moshal = moshal;
  }
  getDescription() {
    return `kod:${this.id} | ${this.title} category:${this.category} moshal:${this.moshal}`;
  }
}
module.exports = Book;
