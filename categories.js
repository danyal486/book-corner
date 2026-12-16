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
function renderList(list) {
  document.getElementById("categoryBooks").innerHTML = list.map((b) => `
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

function filterBooks(category, btn) {
  document.getElementById("categoryHeading").textContent = category === "All" ? "Book Categories" : `${category} Books`;
  document.querySelectorAll(".cat-btn").forEach((el) => el.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const list = category === "All" ? books : books.filter((b) => b.category === category);
  renderList(list);
}

function liveSearchCategories(q) {
  const query = q.trim().toLowerCase();
  const list = books.filter((b) =>
    b.title.toLowerCase().includes(query) ||
    b.author.toLowerCase().includes(query) ||
    b.category.toLowerCase().includes(query)
  );
  renderList(list);
}

function searchCategories(event) {
  event.preventDefault();
  liveSearchCategories(document.getElementById("catSearchInput").value);
}

function orderNow(title, price) {
  document.getElementById("orderNoticeText").textContent = `Ordered: ${title} (${price})`;
  document.getElementById("orderNotice").classList.remove("hidden");
}

function hideNotice() {
  document.getElementById("orderNotice").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  filterBooks("All", document.querySelector(".cat-btn"));
});