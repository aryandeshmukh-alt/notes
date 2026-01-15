import "./style.css"
import { router } from "../router/router"

/* ---------- NAVBAR ---------- */
document.body.innerHTML = `
  <nav>
    <div class="nav-left">
      <a href="/">Home</a>
      <a href="/create">Create</a>
    </div>

    <div class="nav-center">
      <span class="app-title">Notes</span>
    </div>

    <div class="nav-right">
      <button id="star-filter">Starred</button>
      <input id="nav-search" placeholder="Search notes..." />
    </div>
  </nav>

  <div id="app"></div>
`

/* ---------- STATE ---------- */
let showStarredOnly = false
let searchQuery = ""

/* ---------- STAR FILTER ---------- */
const starBtn = document.getElementById("star-filter") as HTMLButtonElement

starBtn.onclick = () => {
  showStarredOnly = !showStarredOnly

  // Always show notes list
  history.pushState({}, "", "/")

  starBtn.classList.toggle("active", showStarredOnly)

  setActiveNav()
  window.dispatchEvent(new CustomEvent("filter-change"))
  router()
}

/* ---------- SEARCH ---------- */
const searchInput = document.getElementById("nav-search") as HTMLInputElement

searchInput.oninput = e => {
  searchQuery = (e.target as HTMLInputElement).value.toLowerCase()
  window.dispatchEvent(new CustomEvent("filter-change"))
}

/* ---------- ACTIVE NAV ---------- */
export const setActiveNav = () => {
  document.querySelectorAll("nav a").forEach(link => {
    link.classList.remove("active")

    if ((link as HTMLAnchorElement).pathname === location.pathname) {
      link.classList.add("active")
    }
  })
}


/* ---------- LINK NAVIGATION ---------- */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault()

    // Reset starred filter on route change
    showStarredOnly = false
    starBtn.classList.remove("active")

    history.pushState({}, "", (e.target as HTMLAnchorElement).href)
    setActiveNav()
    router()
  })
})

/* ---------- BACK / FORWARD ---------- */
window.addEventListener("popstate", () => {
  setActiveNav()
  router()
})

setActiveNav()
router()

export { showStarredOnly, searchQuery }
