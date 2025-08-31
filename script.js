const myLibrary = []

function Book(title, author, pages, status) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
    Object.defineProperty(this, "id", {
        value: self.crypto.randomUUID(),
        enumerable: false,
    })
}

function addBookToLibrary(title, author, pages, status) {
    myLibrary.push(new Book(title, author, pages, status));
}

const table = document.querySelector("#table_body")
let displayedBooks = []

function displayBooks() {
    myLibrary.forEach((book) => {
        if(!(displayedBooks.includes(book))) {
        displayedBooks.push(book);
        let row = document.createElement("tr");
        row.setAttribute("data-id", book.id);
        let properties = Object.values(book);
        properties.forEach((data) => {
            let dataCell = document.createElement("td");
            dataCell.textContent = data;
            row.appendChild(dataCell);
        })

        let toggleStatusButton = document.createElement("button");
        toggleStatusButton.textContent = "Toggle Status";
        dataCell = document.createElement("td");
        dataCell.appendChild(toggleStatusButton);
        row.appendChild(dataCell);
        toggleStatusButton.addEventListener("click", () => {
            book.toggleStatus();
            let statusDataCell = document.querySelector(`tr[data-id="${book.id}"] td:nth-child(4)`);
            statusDataCell.textContent = book.status;
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete"
        dataCell.appendChild(deleteButton);
        row.appendChild(dataCell);
        deleteButton.addEventListener("click", () => {
            myLibrary.splice(myLibrary.findIndex(item => item.id === row.getAttribute("data-id")), 1);
            displayedBooks.splice(displayedBooks.findIndex(item => item.id === row.getAttribute("data-id")), 1);
            deleteButton.parentNode.parentNode.remove();
        })

        table.appendChild(row);
        }
    })
}

const dialog = document.querySelector("dialog")
const showButton = document.querySelector("dialog + button")
const form = document.querySelector("form")

showButton.addEventListener("click", () => {
    dialog.showModal();
})

let title = document.querySelector("#title")
let author = document.querySelector("#author")
let pages = document.querySelector("#pages")
let bookStatus = document.querySelector("#status")


form.addEventListener("submit", (event) => {
    event.preventDefault();
    addBookToLibrary(title.value, author.value, pages.value, bookStatus.value);
    displayBooks();
    dialog.close();
})

Book.prototype.toggleStatus = function() {
    switch (this.status) {
        case "Planning":
            this.status = "Reading";
            break;
        case "Reading":
            this.status = "Read";
            break;
        case "Read":
            this.status = "Planning";
            break;
    }
}


