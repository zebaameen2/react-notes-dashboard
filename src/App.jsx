import { useState, useEffect, useContext, useRef, useMemo, createContext } from 'react'


const NotesContext = createContext()

function NotesProvider({ children }) {
 
  // const [notes, setNotes] = useState([])

  const [notes, setNotes] = useState(() => {
  const saved = localStorage.getItem('notes')
  return saved ? JSON.parse(saved) : []
})
  const [selectedNote, setSelectedNote] = useState(null)


  useEffect(() => {
    const saved = localStorage.getItem('notes')
    if (saved) setNotes(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = (text) => {
    const newNote = { id: Date.now(), text }
    setNotes((prev) => [...prev, newNote])
  }

  return (
    <NotesContext.Provider value={{ notes, addNote, selectedNote, setSelectedNote }}>
      {children}
    </NotesContext.Provider>
  )
}


function NoteInput() {

  const [input, setInput] = useState('')

 
  const inputRef = useRef(null)
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  const { addNote } = useContext(NotesContext)

  const handleAdd = () => {
    if (!input.trim()) return
    addNote(input.trim())
    setInput('')
    inputRef.current.focus()
  }

  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Type a new note..."
        style={{ padding: '8px', width: '300px', marginRight: '8px' }}
      />
      <button onClick={handleAdd} style={{ padding: '8px 16px' }}>
        Add Note
      </button>
    </div>
  )
}

function NotesList() {
  const { notes, selectedNote, setSelectedNote } = useContext(NotesContext)

 
  const totalNotes = useMemo(() => notes.length, [notes])

  return (
    <div>
      <p><strong>Total Notes: {totalNotes}</strong></p>
      {notes.length === 0 && <p style={{ color: 'gray' }}>No notes yet. Add one above!</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((note) => (
          <li
            key={note.id}
            onClick={() => setSelectedNote(note.id)}
            style={{
              padding: '10px 14px',
              marginBottom: '6px',
              cursor: 'pointer',
              borderRadius: '4px',
              border: '1px solid #ccc',
              // selected note highlight
              backgroundColor: selectedNote === note.id ? '#fef08a' : '#c43939',
              fontWeight: selectedNote === note.id ? 'bold' : 'normal',
            }}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  )
}


export default function App() {
  return (
    <NotesProvider>
      <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
        <h1>📝 Notes Dashboard</h1>
        <NoteInput />
        <NotesList />
      </div>
    </NotesProvider>
  )
}
