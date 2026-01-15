import { notes } from "../store/notesStore"
import { NoteItem } from "./NoteItem"
import { showStarredOnly, searchQuery } from "../src/main"

export function NoteList(): HTMLElement {
  const container = document.createElement("div")

  const list = document.createElement("div")

  const render = () => {
    list.innerHTML = ""

    let filtered = notes.filter(n =>
  n.title.toLowerCase().includes(searchQuery)
)


    if (showStarredOnly) {
      filtered = filtered.filter(n => n.starred)
    }

    if (filtered.length === 0) {
      list.innerHTML = "<p>No notes found.</p>"
      return
    }

    filtered.forEach(note => list.appendChild(NoteItem(note)))
  }

  window.addEventListener("route-change", render)
    window.addEventListener("filter-change", render)

  render()
  container.appendChild(list)

  return container
}
