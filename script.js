const events = [
  {
    title: "Hackathon",
    date: "2026-02-05",
    description: "36 hrs National level hackathon by CSE department",
    category: "Technical",
    image: "images/hackathon.jpg"
  },
  {
    title: "Ideathon",
    date: "2026-02-06",
    description: "Idea pitching competition for innovators",
    category: "Technical",
    image: "images/ideathon.png"
  },
  {
    title: "Non-Technical Fest",
    date: "2026-02-07",
    description: "Fun and cultural events for students",
    category: "Non-Technical",
    image: "images/non-tech.jpg"
  },
  {
    title: "Hackathon",
    date: "2026-02-05",
    description: "36 hrs National level hackathon by CSE department",
    category: "Technical",
    image: "images/hackathon.jpg"
  }
];

const eventsList = document.getElementById("eventsList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const pageInfo = document.getElementById("pageInfo");

let currentPage = 1;
const itemsPerPage = 2;

function renderEvents() {
  eventsList.innerHTML = "";

  let filtered = events.filter(e =>
    e.title.toLowerCase().includes(searchInput.value.toLowerCase()) &&
    (categoryFilter.value === "all" || e.category === categoryFilter.value)
  );

  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  paginated.forEach(e => {
    eventsList.innerHTML += `
      <section class="events">
        <img src="${e.image}">
        <h2 class="title">${e.title}</h2>
        <p class="date">${e.date}</p>
        <p class="para">${e.description}</p>
        <button class="view-detail">View Details</button>
      </section>
    `;
  });

  pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(filtered.length / itemsPerPage)}`;
}

document.getElementById("nextBtn").onclick = () => {
  currentPage++;
  renderEvents();
};

document.getElementById("prevBtn").onclick = () => {
  if (currentPage > 1) currentPage--;
  renderEvents();
};

searchInput.oninput = () => {
  currentPage = 1;
  renderEvents();
};

categoryFilter.onchange = () => {
  currentPage = 1;
  renderEvents();
};

renderEvents();
