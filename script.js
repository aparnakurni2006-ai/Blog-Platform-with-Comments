const API = "http://localhost:5000/api";

// REGISTER
async function register() {
  await fetch(API + "/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: regUser.value,
      password: regPass.value
    })
  });

  alert("Registered");
}

// LOGIN
async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: logUser.value,
      password: logPass.value
    })
  });

  const data = await res.json();

  localStorage.setItem("username", data.username);

  window.location = "dashboard.html";
}

// LOAD POSTS
async function loadPosts() {
  const res = await fetch(API + "/posts");

  const posts = await res.json();

  postsDiv.innerHTML = "";

  posts.forEach(post => {
    postsDiv.innerHTML += `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <small>By ${post.author}</small>

        <br><br>

        <input id="c${post._id}"
          placeholder="Comment">

        <button onclick="addComment('${post._id}')">
          Comment
        </button>

        <div id="comments-${post._id}"></div>
      </div>
    `;

    loadComments(post._id);
  });
}

// CREATE POST
async function createPost() {
  await fetch(API + "/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title.value,
      content: content.value,
      author: localStorage.getItem("username")
    })
  });

  loadPosts();
}

// ADD COMMENT
async function addComment(postId) {
  const text = document.getElementById(
    "c" + postId
  ).value;

  await fetch(API + "/comments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      postId,
      username: localStorage.getItem("username"),
      text
    })
  });

  loadComments(postId);
}

// LOAD COMMENTS
async function loadComments(postId) {
  const res = await fetch(
    API + "/comments/" + postId
  );

  const comments = await res.json();

  document.getElementById(
    "comments-" + postId
  ).innerHTML =
    comments.map(c =>
      `<p><b>${c.username}:</b> ${c.text}</p>`
    ).join("");
}

// AUTO LOAD
if (window.location.pathname.includes(
  "dashboard.html"
)) {
  const postsDiv =
    document.getElementById("posts");

  loadPosts();
}