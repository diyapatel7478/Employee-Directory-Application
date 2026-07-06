import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import UserProfileCard from "./components/UserProfileCard";
import employees from "./data/employees";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <SearchBar search={search} setSearch={setSearch} />

      <div className="card-container">
        {filteredEmployees.map((employee) => (
          <UserProfileCard key={employee.id} employee={employee} />
        ))}
      </div>
    </div>
  );
}

export default App;