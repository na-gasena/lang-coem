import {EditorState} from "@codemirror/state"
import {EditorView, basicSetup} from "@codemirror/basic-setup"
import {coem} from "../dist/index.js"

const doc = `† coem language demo

let greeting be “hello”

if—true—:
  print—greeting—
  print—greeting—
.

while—true—:
  print—greeting—
.

to greet—name—:
  print—name—
.
`

new EditorView({
  state: EditorState.create({
    doc,
    extensions: [basicSetup, coem()]
  }),
  parent: document.getElementById("editor")
})
