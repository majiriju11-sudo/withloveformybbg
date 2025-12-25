const PASSWORD = "sanscore";

function unlock() {
  if (document.getElementById("pass").value === PASSWORD) {
    document.getElementById("lock").classList.add("hidden");
    document.getElementById("content").classList.remove("hidden");
    load();
  } else {
    alert("Wrong password");
  }
}

function send() {
  const name = document.getElementById("name").value;
  const msg = document.getElementById("msg").value;
  const file = document.getElementById("photo").files[0];

  if (!name || !msg) return alert("Please write something");

  const reader = new FileReader();
  reader.onload = () => {
    const data = JSON.parse(localStorage.getItem("msgs") || "[]");
    data.push({ name, msg, img: reader.result });
    localStorage.setItem("msgs", JSON.stringify(data));
    show(data[data.length - 1]);
  };

  file ? reader.readAsDataURL(file) : reader.onload();
  document.getElementById("name").value = "";
  document.getElementById("msg").value = "";
  document.getElementById("photo").value = "";
}

function load() {
  const data = JSON.parse(localStorage.getItem("msgs") || "[]");
  data.forEach(show);
}

function show(m) {
  const d = document.createElement("div");
  d.className = "card";
  d.innerHTML = `<h3>${m.name}</h3><p>${m.msg}</p>${m.img ? `<img src="${m.img}">` : ""}`;
  document.getElementById("messages").appendChild(d);
}
