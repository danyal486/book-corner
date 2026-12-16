const books = [
  { id: 1, title: "Atomic Habits", author: "James Clear", category: "Self-Help", price: "Rs. 1,650", cover: "AtomicHabits.jpg" },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", category: "Computer Science", price: "Rs. 2,950", cover: "CleanCode.jpg" },
  { id: 3, title: "Sapiens", author: "Yuval Noah Harari", category: "History", price: "Rs. 2,200", cover: "Sapiens.jpg" },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: "Rs. 1,350", cover: "AlKemist.jpg" },
  { id: 5, title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", price: "Rs. 1,750", cover: "BriefHistoryOfTime.jpg" },
  { id: 6, title: "1984", author: "George Orwell", category: "Literature", price: "Rs. 1,400", cover: "GeorgeOrwell.jpg" },
  { id: 7, title: "The Psychology of Money", author: "Morgan Housel", category: "Finance", price: "Rs. 1,850", cover: "PsychologyOfMoney.jpg" },
  { id: 8, title: "Deep Work", author: "Cal Newport", category: "Self-Help", price: "Rs. 1,700", cover: "DeepWork.jpg" }
];

function loadBookDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const book = books.find((b) => b.id === id) || books[0];

  document.getElementById("bookDetailsArea").innerHTML = `
    <img src="${book.cover}" alt="${book.title}" />
    <div>
      <span class="badge-cat">${book.category}</span>
      <h3 style="margin: 8px 0; font-size: 21px; color: #0b4f5c;">${book.title}</h3>
      <p style="margin-bottom: 6px;"><strong>Author:</strong> ${book.author}</p>
      <p style="margin-bottom: 6px;"><strong>Price:</strong> ${book.price}</p>
      <p style="margin: 10px 0 14px; line-height: 1.5; color: #364e54;">${book.desc}</p>
      <button type="button" class="btn" onclick="orderNow('${book.title}', '${book.price}')">Order Book</button>
    </div>
  `;
}

function orderNow(title, price) {
  document.getElementById("orderNoticeText").textContent = `Ordered: ${title} (${price})`;
  document.getElementById("orderNotice").classList.remove("hidden");
}

function hideNotice() {
  document.getElementById("orderNotice").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", loadBookDetails);