

const myLibrary = []

class Book {
    constructor(title, author, genre) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.genre = genre;
    }

    toString() {
        return `id: ${this.id}, title: ${this.title}, author: ${this.author}, genre: ${this.genre}.`;
    };
}


function createBook(title, author, genre) {
    // Create a book
    // Store in a array
    let book = new Book(title, author, genre);

    myLibrary.push(book);
}

createBook("Initial D", "Shuichi Shigeno", "Action");
createBook("Moby Dick", "Herman Melville", "Action");

console.log(myLibrary);


console.log("Livros:");

for (const book of myLibrary) {
    console.log(`${book}`);
}


