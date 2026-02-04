const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const booksContainer = document.getElementById("booksContainer");
const noResults = document.getElementById("noResults");

const books = [
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", available: true },
  { title: "Brief History of Time", author: "Stephen Hawking", category: "Science", available: false },
  { title: "Clean Code", author: "Robert C. Martin", category: "Technology", available: true },
  { title: "World War Two", author: "Winston Churchill", category: "History", available: false },
  { title: "JavaScript Basics", author: "John Doe", category: "Technology", available: true },
  { title: "Physics for Beginners", author: "Albert Ray", category: "Science", available: true }
];
function displayBooks(list, keyword = "") {
  booksContainer.innerHTML = "";
  if (list.length === 0) {
    noResults.style.display = "block";
    return;
  }
  noResults.style.display = "none";
  list.forEach(book => {
    let title = book.title;
    if (keyword) {
      const regex = new RegExp(`(${keyword})`, "gi");
      title = title.replace(regex, "<mark>$1</mark>");
    }
    const card = `
      <div class="book-card">
        <h3>${title}</h3>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Category:</strong> ${book.category}</p>
        <span class="badge ${book.available ? "available" : "issued"}">
          ${book.available ? "Available" : "Issued"}
        </span>
      </div>
    `;
    booksContainer.innerHTML += card;
  });
}
function filterBooks() {
  const searchText = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const filtered = books.filter(book => {
    const matchesTitle = book.title.toLowerCase().includes(searchText);
    const matchesCategory =
      category === "all" || book.category === category;
    return matchesTitle && matchesCategory;
  });
  displayBooks(filtered, searchText);
}
searchInput.addEventListener("input", filterBooks);
categorySelect.addEventListener("change", filterBooks);
displayBooks(books);