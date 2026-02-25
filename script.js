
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

createBook("The Great Gatsby", "F. Scott Fitzgerald", 1925, true);
createBook("To Kill a Mockingbird", "Harper Lee", 1960, true);
createBook("Brave New World", "Aldous Huxley", 1932, true);
createBook("The Catcher in the Rye", "J.D. Salinger", 1951, true);
createBook("The Lord of the Rings", "J.R.R. Tolkien", 1954, true);
createBook("Pride and Prejudice", "Jane Austen", 1813);
createBook("Animal Farm", "George Orwell", 1945);
createBook("The Picture of Dorian Gray", "Oscar Wilde", 1890);
createBook("Wuthering Heights", "Emily Brontë", 1847);

displayBooks(myLibrary);