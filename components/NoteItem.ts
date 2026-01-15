import type { Note } from "../store/notesStore"

export function NoteItem(note: Note): HTMLElement {
  const card = document.createElement("div")
  if (note.starred) card.classList.add("starred")
  card.className = "note-card"

  const content = document.createElement("div")
  content.innerHTML = note.content
  content.style.display = "none"

  const starBtn = document.createElement("span")
  starBtn.textContent = note.starred ? "⭐" : "☆"
  starBtn.className = "star"

  starBtn.onclick = e => {
  e.stopPropagation()
  note.starred = !note.starred
  starBtn.textContent = note.starred ? "⭐" : "☆"
  card.classList.toggle("starred", note.starred)
}


  card.innerHTML = `
    <h3>${note.title}</h3>
    <small>${note.createdAt}</small>
  `

  card.appendChild(starBtn)
  card.appendChild(content)

  card.onclick = () => {
    content.style.display =
      content.style.display === "none" ? "block" : "none"
  }

  return card
}
