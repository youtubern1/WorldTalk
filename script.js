// Elementlar
const loginPage = document.getElementById("loginPage");
const chatPage = document.getElementById("chatPage");

const loginForm = document.getElementById("loginForm");
const nicknameInput = document.getElementById("nickname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const chatTitle = document.getElementById("chatTitle");
const messages = document.getElementById("messages");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const fileBtn = document.getElementById("fileBtn");
const fileInput = document.getElementById("fileInput");
const logoutBtn = document.getElementById("logoutBtn");
const onlineCount = document.getElementById("onlineCount");

let currentUser = null;

// ---------------- LOGIN ----------------
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nickname = nicknameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!nickname || !email || !password) {
    alert("Iltimos, barcha maydonlarni to‘ldiring!");
    return;
  }

  // oddiy email tekshirish
  if (!email.includes("@") || !email.includes(".")) {
    alert("Iltimos, haqiqiy email kiriting!");
    return;
  }

  currentUser = nickname;

  loginPage.classList.add("hidden");
  chatPage.classList.remove("hidden");

  chatTitle.textContent = "🌍 Ommaviy Chat";

  // Online odamlarni update qilish
  updateOnlineUsers();
});

// ---------------- ONLINE USERS COUNTER ----------------
function updateOnlineUsers() {
  // Hozircha random (backend qo‘shilganda haqiqiy bo‘ladi)
  const randomUsers = Math.floor(Math.random() * 200) + 50;
  onlineCount.textContent = `Online: ${randomUsers}`;
  setTimeout(updateOnlineUsers, 5000); // har 5 sek. yangilanadi
}

// ---------------- SEND MESSAGE ----------------
function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;

  const msg = document.createElement("div");
  msg.classList.add("message", "user");
  msg.textContent = `${currentUser}: ${text}`;
  messages.appendChild(msg);

  msgInput.value = "";
  messages.scrollTop = messages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);
msgInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// ---------------- FILE UPLOAD (IMAGE/VIDEO) ----------------
fileBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;

  const msg = document.createElement("div");
  msg.classList.add("message", "user");

  if (file.type.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    msg.appendChild(img);
  } else if (file.type.startsWith("video/")) {
    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    video.controls = true;
    video.width = 250;
    msg.appendChild(video);
  } else {
    msg.textContent = `${currentUser} fayl yubordi: ${file.name}`;
  }

  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
  fileInput.value = "";
});

// ---------------- LOGOUT ----------------
logoutBtn.addEventListener("click", () => {
  chatPage.classList.add("hidden");
  loginPage.classList.remove("hidden");

  nicknameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
  messages.innerHTML = "";
  currentUser = null;
});
