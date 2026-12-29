const books = [
  {
    name: "بين القصرين [Palace Walk]",
    author: "نجيب محفوظ [Naguib Mahfouz]",
    category: "روايات",
    description:
      "الجزء الأول من ثلاثية القاهرة، ويتناول حياة وتقاليد وصراعات عائلة مصرية في القاهرة في أوائل القرن العشرين.",
    image: "img/image1jpg.jpg",
    shelf: "A1",
    Status: "Available",
    Genre: "Literature",
  },
  {
    name: "1984",
    author: "George Orwell",
    category: "خيال علمي",
    description:
      "A chilling dystopian story set in a totalitarian society under constant government surveillance.",
    image: "img/image2 (2).jpg",
    shelf: "A2",
    Status: "Borrowed",
    Genre: null,
  },
  {
    name: "استعد قلبك [Reclaim Your Heart]",
    author: "ياسمين مجاهد [Yasmin Mogahed]",
    category: "تطوير الذات",
    description:
      "تأملات في الصلابة الروحية والتخلي عن التعلق بالدنيا والعثور على السلام الداخلي.",
    image: "img/image3.jpg",
    shelf: "A3",
    Status: "Available",
    Genre: null,
  },
  {
    name: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "روايات",
    description:
      "A tale of wealth, obsession, and the American Dream set in the Roaring Twenties.",
    image: "img/image4.jpg",
    shelf: "B1",
    Status: "Available",
    Genre: "History",
  },
  {
    name: "فرانكشتاين في بغداد [Frankenstein in Baghdad]",
    author: "أحمد سعداوي [Ahmed Saadawi]",
    category: "خيال علمي",
    description:
      "حكاية خيالية قاتمة عن بائع خردة في بغداد يجمع أشلاء ضحايا الحرب ليصنع كائناً يدبّ فيه الحياة.",
    image: "img/image5.jpg",
    shelf: "B2",
    Status: "Available",
    Genre: null,
  },
  {
    name: "Sapiens",
    author: "Yuval Noah Harari",
    category: "تاريخ",
    description:
      "A sweeping exploration of the history of humankind, from early evolution to the modern world.",
    image: "img/image6.jpg",
    shelf: "B3",
    Status: "Received",
    Genre: null,
  },
  {
    name: "رجال في الشمس [Men in the Sun]",
    author: "غسان كنفاني [Ghassan Kanafani]",
    category: "روايات",
    description:
      "قصة مؤثرة لثلاثة لاجئين فلسطينيين يبحثون عن حياة أفضل عبر الحدود تحت حرارة الصحراء الحارقة.",
    image: "img/image7.jpg",
    shelf: "C1",
    Status: "Available",
    Genre: "Science",
  },
  {
    name: "Atomic Habits",
    author: "James Clear",
    category: "تطوير الذات",
    description:
      "A practical guide to breaking bad routines and building good habits through small, consistent changes.",
    image: "img/image3 (2).jpg",
    shelf: "C2",
    Status: "Available",
    Genre: null,
  },
  {
    name: "أرض زيكولا [The Land of Zykola]",
    author: "عمرو عبد الحميد [Amr Abdel Hamid]",
    category: "فانتازيا",
    description:
      "شاب ينتقل إلى أرض غامضة يُستخدم فيها الذكاء بدلاً من المال كعملة للتعامل.",
    image: "img/image9.jpg",
    shelf: "C3",
    Status: "Available",
    Genre: null,
  },
];

function displayBooks(selectedCategory) {
  const divElement = document.getElementById("table_elemnt");
  if (!divElement) return;

  // 1. Clear the div first
  divElement.innerHTML = "";
  // 2. Filter the books by category or language
  let filteredBooks;
  if (selectedCategory === "All") {
    filteredBooks = books;
  } else if (selectedCategory === "Arabic") {
    filteredBooks = books.filter((book) => /[\u0600-\u06FF]/.test(book.name));
  } else if (selectedCategory === "English") {
    filteredBooks = books.filter((book) => !/[\u0600-\u06FF]/.test(book.name));
  } else {
    filteredBooks = books.filter((book) => book.category === selectedCategory);
  }

  // 3. Loop through the filtered books and display them
for (let i = 0; i < filteredBooks.length; i++) {
    divElement.innerHTML += `
      <tr>
        <td>${filteredBooks[i].Genre || ""}</td>
        <td>${filteredBooks[i].name}</td>
        <td><img src="${filteredBooks[i].image}" alt="${filteredBooks[i].name}" style="width: 120px; height: 120px; object-fit: cover;"></td>
        <td>${filteredBooks[i].author}</td>
        <td class="${filteredBooks[i].Status.toLowerCase()}">${filteredBooks[i].Status}</td>
        <td>${filteredBooks[i].shelf}</td>
      </tr>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Show all books when the page first loads


  // Listen for clicks on the category buttons
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;
      displayBooks(category);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const divElement = document.getElementById("table_elemnt");
  if (!divElement) return;
  const searchInput = document.getElementById("searchInput");

  // 1. Display all books initially using a for loop
  for (let i = 0; i < books.length; i++) {
    divElement.innerHTML += `
    <tr>
                    ${books[i].Genre ? `<th scope="row" rowspan="3">${books[i].Genre}</th>` : ""}
                    <td>${books[i].name}</td>
                    <td><img src="${books[i].image}" alt="${books[i].name}" style="width: 120px; height: 120px; object-fit: cover;"></td>
                    <td>${books[i].author}</td>
                    <td class="${books[i].Status.toLowerCase()}">${books[i].Status}</td>
                    <td>${books[i].shelf}</td>
                </tr>
  `;
  }

  // 2. Search as you type using a for loop (name, author, or category)
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    divElement.innerHTML = "";

    let found = false;

    for (let i = 0; i < books.length; i++) {
      if (
        books[i].name.toLowerCase().includes(searchText) ||
        books[i].author.toLowerCase().includes(searchText) ||
        books[i].category.toLowerCase().includes(searchText)
      ) {
        divElement.innerHTML += `
   <tr>
                    ${books[i].Genre ? `<th scope="row" rowspan="3">${books[i].Genre}</th>` : ""}
                    <td>${books[i].name}</td>
                    <td><img src="${books[i].image}" alt="${books[i].name}" style="width: 120px; height: 120px; object-fit: cover;"></td>
                    <td>${books[i].author}</td>
                    <td class="${books[i].Status.toLowerCase()}">${books[i].Status}</td>
                    <td>${books[i].shelf}</td>
                </tr>
        `;
        found = true;
      }
    }

    if (!found) {
      divElement.innerHTML = "<p>No books found.</p>";
    }
  });
});
