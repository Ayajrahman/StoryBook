// src/App.tsx
import { useState } from "react";
import {InputField} from "./components/InputField";
import {DataTable} from "./components/DataTable";

function App() {
  const [value, setValue] = useState("");

  // Sample table columns
  const columns: Column<{ id: number; name: string; email: string }>[] = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ];

  // Sample table data
  const data = [
    { id: 1, name: "Ayaj Rahman", email: "ayaj@example.com" },
    { id: 2, name: "John Doe", email: "john@example.com" },
    { id: 3, name: "Jane Smith", email: "jane@example.com" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">My App</h1>

      <div>
        <InputField
          label="Enter Name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type here..."
        />
        <p className="mt-2 text-gray-600">You typed: {value}</p>
      </div>


      <div>
        <h2 className="text-xl font-semibold mb-2">Users Table</h2>
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}

export default App;
