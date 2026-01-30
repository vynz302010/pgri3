const app = document.getElementById("app");

const routes = {
  home,
  program,
  tentang,
  kontak,
  login
};

function render() {
  const page = location.hash.replace("#", "") || "home";
  app.innerHTML = "";
  routes[page]?.();
  pageTransition();
}

window.addEventListener("hashchange", render);
render();
