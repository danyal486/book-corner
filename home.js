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

function renderHomeBooks(list) {
  document.getElementById("homeBooks").innerHTML = list.map((b) => `
    <div class="card">
      <div>
        <img src="${b.cover}" alt="${b.title}" />
        <span class="badge-cat">${b.category}</span>
        <h3>${b.title}</h3>
        <p>${b.author} • <strong>${b.price}</strong></p>
      </div>
      <div class="card-actions">
        <a href="bookdetails.html?id=${b.id}" class="btn">Details</a>
        <button type="button" class="btn-light" onclick="orderNow('${b.title}', '${b.price}')">Order</button>
      </div>
    </div>
  `).join("");
}

function searchFromHome(event) {
  event.preventDefault();
  const q = document.getElementById("homeSearchInput").value.trim().toLowerCase();
  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(q) ||
    b.author.toLowerCase().includes(q) ||
    b.category.toLowerCase().includes(q)
  );
  renderHomeBooks(filtered);
}

function orderNow(title, price) {
  document.getElementById("orderNoticeText").textContent = `Ordered: ${title} (${price})`;
  document.getElementById("orderNotice").classList.remove("hidden");
}

function hideNotice() {
  document.getElementById("orderNotice").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => renderHomeBooks(books));