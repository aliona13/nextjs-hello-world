import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";

const STORAGE_KEY = "notes";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Читаємо збережені нотатки після відкриття сторінки у браузері
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setNotes(saved);
    } catch {
      // Сховище недоступне або пошкоджене: починаємо з порожнього списку
    }
    setLoaded(true);
  }, []);

  // Зберігаємо нотатки після кожної зміни
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Сховище недоступне: нотатки залишаться до закриття сторінки
    }
  }, [notes, loaded]);

  function addNote(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    setNotes([...notes, { id: Date.now(), text: value }]);
    setText("");
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  const visibleNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(query.trim().toLowerCase())
  );
  const totalWords = notes.reduce(
    (sum, note) => sum + note.text.split(/\s+/).length,
    0
  );
  const totalChars = notes.reduce((sum, note) => sum + note.text.length, 0);

  return (
    <div className="container">
      <Head>
        <title>Менеджер нотаток</title>
      </Head>
      <h1>Менеджер нотаток</h1>

      <form onSubmit={addNote}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Введіть нотатку"
          aria-label="Текст нотатки"
        />
        <button type="submit">Додати</button>
      </form>

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Пошук нотаток"
        aria-label="Пошук нотаток"
      />

      <ul>
        {visibleNotes.map((note) => (
          <li key={note.id}>
            <span>{note.text}</span>
            <button
              type="button"
              className="delete-btn"
              onClick={() => deleteNote(note.id)}
              aria-label="Видалити нотатку"
            >
              ✖
            </button>
          </li>
        ))}
      </ul>

      <div className="stats">
        <strong>Статистика:</strong>
        <p>
          Нотаток: <b>{notes.length}</b> | Слів: <b>{totalWords}</b> |
          Символів: <b>{totalChars}</b>
        </p>
      </div>

      <Link className="link" href="/about">
        Про додаток →
      </Link>
    </div>
  );
}
