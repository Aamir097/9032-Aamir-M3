import React, { useState } from "react";
import Form from "./components/form";
import Table from "./components/table";

const App = () => {
  const [data, setData] = useState([]);

  const handleAdd = (formData) => {
    setData([...data, { id: Date.now(), ...formData }]);
  };

  return (
    <div className="container mt-4">
      <Form onSubmit={handleAdd} />
      <Table data={data} />
    </div>
  );
};

export default App;
