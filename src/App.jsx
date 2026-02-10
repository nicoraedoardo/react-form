import { useState } from "react";

function App() {
  const [articles, setArticles] = useState([
    { id: 1, title: "Introduzione a React" },
    { id: 2, title: "useState spiegato semplice" },
    { id: 3, title: "Come funziona il JSX" },
  ]);

  const [newArticle, setNewArticle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newArticle.trim() === "") return;

    const newItem = {
      id: Date.now(),
      title: newArticle,
    };

    setArticles([...articles, newItem]);
    setNewArticle("");
  };

  return (
    <div>
      <h1>Articoli del blog</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Titolo articolo"
          value={newArticle}
          onChange={(e) => setNewArticle(e.target.value)}
        />
        <button type="submit">Aggiungi</button>
      </form>

      <ul>
        {articles.map((article) => (
          <li key={article.id}>{article.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
