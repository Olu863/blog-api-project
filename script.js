const container = document.getElementById("blog-container");

const images = [
  "images/goat.jpg",
  "images/rice.jpg",
  "images/masa.jpg",
];

fetch("https://jsonplaceholder.typicode.com/posts?")
  .then(res => res.json())
  .then(posts => {

    container.addEventListener("click", (e) => {
  if (e.target.classList.contains("read-more-btn")) {
    const id = e.target.getAttribute("data-id");

    const post = posts.find(p => p.id == id);
    const bodyText = document.getElementById(`body-${id}`);

    if (e.target.textContent === "more details") {
      bodyText.textContent = post.body;
      e.target.textContent = "show less";
    } else {
      bodyText.textContent = post.body.substring(0, 100) + "...";
      e.target.textContent = "more details";
    }
  }
});

    posts.forEach((post, index) => {

      const card = document.createElement("div");
      card.classList.add("blog-card");

      card.innerHTML = `
  <img src="${images[index % images.length]}" alt="blog image">
  <h3 class="blog-title">${post.title}</h3>

  <p class="blog-body" id="body-${post.id}">
    ${post.body.substring(0, 100)}...
  </p>

  <button class="read-more-btn" data-id="${post.id}">
    more details
  </button>

  <p>author: olu florence</p>
`;


      container.appendChild(card);
    });

  })
  .catch(err => console.log(err));

