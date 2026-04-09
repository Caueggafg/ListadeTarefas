import { useState, useRef } from "react";

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Courier New', monospace;
    background: #f5f5f0;
    display: flex;
    justify-content: center;
    padding: 40px 16px;
    min-height: 100vh;
  }

  .container {
    width: 100%;
    max-width: 480px;
  }

  h1 {
    font-size: 1.4rem;
    font-weight: bold;
    letter-spacing: 0.05em;
    margin-bottom: 20px;
    border-bottom: 2px solid #111;
    padding-bottom: 8px;
    text-transform: uppercase;
  }

  .input-row {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
  }

  .input-row input {
    flex: 1;
    padding: 8px 10px;
    border: 1px solid #aaa;
    background: #fff;
    font-family: inherit;
    font-size: 0.95rem;
    outline: none;
  }

  .input-row input:focus {
    border-color: #111;
  }

  .input-row button {
    padding: 8px 14px;
    background: #111;
    color: #fff;
    border: none;
    font-family: inherit;
    font-size: 0.9rem;
    cursor: pointer;
    letter-spacing: 0.05em;
  }

  .input-row button:hover {
    background: #333;
  }

  .filters {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .filters span {
    cursor: pointer;
    color: #888;
    border-bottom: 1px solid transparent;
    padding-bottom: 2px;
  }

  .filters span.active {
    color: #111;
    border-bottom-color: #111;
  }

  ul {
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-bottom: 1px solid #ddd;
    font-size: 0.95rem;
  }

  li input[type="checkbox"] {
    accent-color: #111;
    width: 16px;
    height: 16px;
    cursor: pointer;
    flex-shrink: 0;
  }

  li span {
    flex: 1;
  }

  li.done span {
    text-decoration: line-through;
    color: #aaa;
  }

  li button.del {
    background: none;
    border: none;
    color: #bbb;
    font-size: 1rem;
    cursor: pointer;
    padding: 0 2px;
  }

  li button.del:hover {
    color: #111;
  }

  .empty {
    color: #aaa;
    font-size: 0.85rem;
    padding: 12px 0;
  }

  .footer {
    margin-top: 16px;
    font-size: 0.75rem;
    color: #aaa;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer button {
    background: none;
    border: none;
    color: #aaa;
    font-family: inherit;
    font-size: 0.75rem;
    cursor: pointer;
    text-decoration: underline;
  }

  .footer button:hover { color: #111; }
`;

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Comprar pão", done: false },
    { id: 2, text: "Fazer exercício", done: true },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("todas");
  const nextId = useRef(3);

  function add() {
    const t = input.trim();
    if (!t) return;
    setTasks((prev) => [
      ...prev,
      { id: nextId.current++, text: t, done: false },
    ]);
    setInput("");
  }

  function toggle(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function remove(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  const visible = tasks.filter((t) =>
    filter === "todas" ? true : filter === "pendentes" ? !t.done : t.done,
  );

  const pending = tasks.filter((t) => !t.done).length;

  return (
    <>
      <style>{styles}</style>
      <div className="container">
        <h1>📋 Lista de Tarefas</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Nova tarefa..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <button onClick={add}>+ Add</button>
        </div>

        <div className="filters">
          {["todas", "pendentes", "feitas"].map((f) => (
            <span
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </span>
          ))}
        </div>

        <ul>
          {visible.length === 0 ? (
            <p className="empty">Nenhuma tarefa aqui.</p>
          ) : (
            visible.map((t) => (
              <li key={t.id} className={t.done ? "done" : ""}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggle(t.id)}
                />
                <span>{t.text}</span>
                <button className="del" onClick={() => remove(t.id)}>
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="footer">
          <span>
            {pending} pendente{pending !== 1 ? "s" : ""}
          </span>
          <button onClick={clearDone}>Limpar feitas</button>
        </div>
      </div>
    </>
  );
}
