import { notes } from "../store/notesStore"
import { router } from "../router/router"
import { setActiveNav } from "../src/main"

export function CreateNote(): HTMLElement {
  const container = document.createElement("div")
  container.className = "create-note"

  let title = ""
  let content = ""

  container.innerHTML = `
    <h2>Create Note</h2>

    <input id="title" placeholder="Title" />
    <textarea id="content" placeholder="Write your note..."></textarea>

    <p id="error" class="error"></p>

    <button id="save">Save Note</button>
  `

  const titleInput = container.querySelector("#title") as HTMLInputElement
  const contentInput = container.querySelector("#content") as HTMLTextAreaElement
  const errorText = container.querySelector("#error") as HTMLParagraphElement
  const saveBtn = container.querySelector("#save") as HTMLButtonElement

  titleInput.oninput = e =>
    (title = (e.target as HTMLInputElement).value.trim())

  contentInput.oninput = e =>
    (content = (e.target as HTMLTextAreaElement).value.trim())

  saveBtn.onclick = () => {
    if (!title || !content) {
      errorText.textContent = "Title and content cannot be empty"
      return
    }

    notes.push({
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toLocaleString(),
      starred: false
    })

    // ✅ HARD REDIRECT INSIDE SPA
    history.pushState({}, "", "/")
    setActiveNav()
    router()
  }

  return container
}
