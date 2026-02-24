

const myLibrary = []

class Book {
    constructor(title, author, releaseDate) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.releaseDate = releaseDate;
    }

    toString() {
        return `id: ${this.id}, title: ${this.title}, author: ${this.author}, date: ${this.releaseDate}.`;
    };
}


function createBook(title, author, releaseDate) {
    // Create a book
    // Store in a array
    let book = new Book(title, author, releaseDate);

    myLibrary.push(book);
}

function displayBooks(libraryArray) {
    const cardContainer = document.querySelector(".cards-container");

    for (const book of libraryArray) {
        const card = document.createElement("div");
        const title = document.createElement("p");
        const author = document.createElement("p");
        const date = document.createElement("p");

        title.textContent = book.title;
        author.textContent = book.author;
        date.textContent = book.releaseDate;

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(date);

        card.classList.add("card")

        cardContainer.appendChild(card);
    }

    
}





// -------------- TESTING --------------

createBook("Initial D", "Shuichi Shigeno", 1995);
createBook("Moby Dick", "Herman Melville", 1851);

displayBooks(myLibrary);

console.log("Livros:");

for (const book of myLibrary) {
    console.log(`${book}`);
}


