
let myLibrary = [];

const container = document.querySelector(".container");
const dialog = document.querySelector("dialog");

function Book(title, author, pages, read){
    if (!new.target){
        throw Error("please use new!");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read === "true";
    this.info = function() {
        return`${this.title} by ${this.author}, ${this.pages} pages`;
    }
}

function addBookToLibrary(title, author, pages, read){
    let book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks(){
    container.innerHTML = "";
    for(let book of myLibrary){
        let card = document.createElement("div");
        card.classList.add("card");
        let title = book.title;
        let author = book.author;
        let pages = book.pages;
        let read = book.read;
        const deleteButton = document.createElement("button");
        const readToggleButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        readToggleButton.type = "button";
        readToggleButton.textContent = "Read";
        card.innerHTML = `
            <h2>${title}</h2>
            <h2>${author}</h2>
            <h2>${pages}</h2>
            <h2>${(read === true) ? "True" : "False"}</h2>
        `;
        deleteButton.addEventListener("click", ()=> {
            deleteBook(book.id);
        })
        readToggleButton.addEventListener("click", ()=> {
            toggleRead(book.id);
        })
        card.append(deleteButton, readToggleButton);
        container.appendChild(card);
    }
}

function deleteBook(bookId){
    console.log(bookId);
    let index = myLibrary.findIndex((book) => book.id === bookId);
    myLibrary.splice(index, 1);
    displayBooks();
}

function toggleRead(bookId){
    let book = myLibrary.find((book) => book.id === bookId);
    book.read = (book.read == true)? false : true;
    displayBooks();
}

let deleteBookButtons = document.querySelectorAll(".delete-btn");
deleteBookButtons.forEach((button) => {
    button.addEventListener("click", () => {
        let bookId = button;
        console.log(bookId);
    });
});

function clearForm() {
    let title = document.querySelector("#title");
    let author = document.querySelector("#author");
    let pages = document.querySelector("#pages");
    title.value = "";
    author.value = "";
    pages.value = "";

}

let addButton = document.querySelector(".add-btn");
addButton.addEventListener("click", ()=> {
    dialog.showModal();
})

const submit = document.querySelector("#submit");
submit.addEventListener("click", (event) => {
    event.preventDefault();
    let title = document.querySelector("#title").value;
    let author = document.querySelector("#author").value;
    let pages = document.querySelector("#pages").value;
    let read = document.querySelector("#read").value;
    addBookToLibrary(title,author,pages,read);
    clearForm();
    dialog.close();
    displayBooks();
})

addBookToLibrary("The Hobbit", "J. R Tolkein", 600, "true");
displayBooks();