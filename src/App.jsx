import { useState } from "react";
// import "./styles.css";

export default function App() {
  const [AllData, setAllData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" },
  ]);

  const sortByDate = () => {
    const sorted = [...AllData].sort((a, b) => {
      const dateDiff = new Date(b.date) - new Date(a.date);
      return dateDiff !== 0 ? dateDiff : b.views - a.views;
    });
    setAllData(sorted);
  };
  const sortByViews = () => {
    const sorted = [...AllData].sort((a, b) => {
      const diff = b.views - a.views;
      return diff !== 0 ? diff : new Date(b.date) - new Date(a.date);
    });
    setAllData(sorted);
  };
  return (
    <>
      <div className="App">
        <h1>Date and Views Table</h1>
      </div>
      <div>
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={sortByViews}>Sort by views</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        {AllData.map(({ date, views, article }) => (
          <tbody>
            <tr>
              <td>{date}</td>
              <td>{views}</td>
              <td>{article}</td>
            </tr>
          </tbody>
        ))}
      </table>
    </>
  );
}
