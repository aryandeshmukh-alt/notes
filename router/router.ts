import { NoteList } from "../components/NoteList"
import { CreateNote } from "../components/CreateNote"

export function router() {
  const app = document.getElementById("app")!
  app.innerHTML = ""

  if (location.pathname === "/create") {
    app.appendChild(CreateNote())
  } else {
    // "/" OR anything else
    app.appendChild(NoteList())
  }
}
