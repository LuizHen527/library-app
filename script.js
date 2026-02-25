
const newBookForm = document.getElementById("form-new-book");
let myLibrary = []

class Book {
    constructor(title, author, releaseDate, haveRead) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.releaseDate = releaseDate;
        this.haveRead = haveRead;
    }

    toggleHaveRead() {
        if (this.haveRead) {
            this.haveRead = false;
        } else {
            this.haveRead = true;
        }
    }

    toString() {
        return `id: ${this.id}, title: ${this.title}, author: ${this.author}, date: ${this.releaseDate}.`;
    };
}


function createBook(title, author, releaseDate, haveRead) {

    let book = new Book(title, author, releaseDate, haveRead);

    myLibrary.unshift(book);
}

function displayBooks(libraryArray) {
    const cardContainer = document.querySelector(".cards-container");

    cardContainer.innerHTML = "";

    for (const book of libraryArray) {
        const card = document.createElement("div");
        const infoDiv = document.createElement("div");
        const buttonDiv = document.createElement("div");
        const title = document.createElement("p");
        const author = document.createElement("p");
        const date = document.createElement("p");
        const buttonDelete = document.createElement("img");
        const buttonUnread = document.createElement("button");

        buttonUnread.classList = "unread-button";

        buttonDelete.classList = "button-delete";
        buttonDelete.src = "./assets/delete.svg";
        buttonDelete.dataset.id = book.id;
        buttonUnread.dataset.id = book.id;

        buttonDelete.addEventListener("click", (event) => {
            let id = event.currentTarget.dataset.id;

            deleteBook(id);
        })

        buttonDiv.appendChild(buttonDelete);
        buttonDiv.id = book.id;

        title.textContent = book.title;
        author.textContent = book.author;
        date.textContent = book.releaseDate;

        infoDiv.appendChild(title);
        infoDiv.appendChild(author);
        infoDiv.appendChild(date);


        if (book.haveRead) {
            const haveRead = document.createElement("p");

            buttonUnread.innerText = "Unread";

            haveRead.textContent = "I have read this book.";
            haveRead.classList.add("have-read");

            infoDiv.appendChild(haveRead);
            
        } else {
            buttonUnread.innerText = "Read";
        }

        buttonUnread.addEventListener("click", (event) => {
            let id = event.currentTarget.dataset.id;

            toggleHaveRead(id);
        })

        buttonDiv.appendChild(buttonUnread);
        
        card.appendChild(infoDiv);
        card.appendChild(buttonDiv);

        card.classList.add("card")

        cardContainer.appendChild(card);
    }

    
}

function showForm() {
    const formContainer = document.getElementById("form-container");

    if (formContainer.style.display != "none") {
        formContainer.style.display = "none";
    } else {
        formContainer.style.display = "flex";
    }
}

newBookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(newBookForm);

    let title = formData.get("title");
    let author = formData.get("author");
    let year = formData.get("release-date");
    let haveRead = formData.get("have-read");

    if (haveRead == null) {
        haveRead = false;
    } else {
        haveRead = true;
    }
    
    createBook(title, author, year, haveRead)

    showForm();

    displayBooks(myLibrary);
});

function deleteBook(id) {

    myLibrary = myLibrary.filter(book => book.id !== id);    

    displayBooks(myLibrary);
}

function toggleHaveRead(id) {
    
    for (const book of myLibrary) {
        if (book.id == id) {
            book.toggleHaveRead();
        }
    }

    displayBooks(myLibrary);
}



// -------------- TESTING --------------

createBook("Initial D", "Shuichi Shigeno", 1995, false);
createBook("Moby Dick", "Herman Melville", 1851, true);
createBook("Dom Casmurro", "Machado de Assis", 1899, false);
createBook("1984", "George Orwell", 1949, true);
createBook("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943, false);
createBook("Orgulho e Preconceito", "Jane Austen", 1813, true);
createBook("Cem Anos de Solidão", "Gabriel García Márquez", 1967, false);
createBook("O Hobbit", "J.R.R. Tolkien", 1937, true);
createBook("Grande Sertão: Veredas", "João Guimarães Rosa", 1956, false);
createBook("O Alquimista", "Paulo Coelho", 1988, true);
createBook("Crime e Castigo", "Fiódor Dostoiévski", 1866, false);

displayBooks(myLibrary);