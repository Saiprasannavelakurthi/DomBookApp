let books = [];

const bookForm = document.getElementById("bookForm");
const bookContainer = document.getElementById("bookContainer");
const sortAZ = document.getElementById("sortAZ");
const sortZA = document.getElementById("sortZA");
const filterCategory = document.getElementById("filterCategory");

// Add Book
bookForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = {
    title,
    author,
    category,
    imageUrl: "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg"
  };

  books.push(book);
  renderBooks(books);
  bookForm.reset();
});

// Render Books
function renderBooks(bookArray) {
  bookContainer.innerHTML = "";
  bookArray.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="Book Image" width="100">
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Category: ${book.category}</p>
      <button onclick="deleteBook(${index})">Delete</button>
    `;
    bookContainer.appendChild(card);
  });
}

// Delete Book
function deleteBook(index) {
  books.splice(index, 1);
  renderBooks(books);
}

// Sort A → Z
sortAZ.addEventListener("click", () => {
  books.sort((a, b) => a.title.localeCompare(b.title));
  renderBooks(books);
});

// Sort Z → A
sortZA.addEventListener("click", () => {
  books.sort((a, b) => b.title.localeCompare(a.title));
  renderBooks(books);
});

// Filter by Category
filterCategory.addEventListener("change", () => {
  const selected = filterCategory.value;
  if (selected === "All") {
    renderBooks(books);
  } else {
    const filtered = books.filter(book => book.category === selected);
    renderBooks(filtered);
  }
});
