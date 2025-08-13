class Book {
  id: number;
  title: string;
  author: string;
  year: number;
  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }
}
class Library<T> {
  private books: T[] = [];
  addBook(book: T): void {
    this.books.push(book);
  }
  getBookById(id: number): T | undefined{
    return this.books.find((book: T) => (book as Book).id === id);
  }
  remove(id: number){
    this.books = this.books.filter((book: T) => {
      (book as Book).id != id;
    })
  }
  updateBook(id: number | string, newBook: T){
    const index = this.books.findIndex((book : T) => (book as Book).id == id);
    if(index !== -1){
      this.books[index] = newBook;
    }
  }
  listBooks(): T[]{
    return this.books;
  }
  findBooksByTitleOrAuthor(randomInput: string) {
    this.books = this.books.filter((book: T) => (book as Book).title == randomInput || (book as Book).author == randomInput)
  }
  findBooksByYear(year: number){
    return this.books.filter((book: T) => (book as Book).year == year);
  }
}
const library = new Library();

const book1 = new Book(0, "sach1", "Nguyen Van A", 2025);
const book2 = new Book(1, "sach2", "Nguyen Van B", 2023);
const book3 = new Book(2, "sach3", "Nguyen Van C", 2024);
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log(library.listBooks());