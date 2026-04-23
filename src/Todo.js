import React, { useState } from "react";

function Todo() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  function handleAdd() {
    if (input === "") return;

    if (editIndex === -1) {
      setList([...list, input]);
    } else {
      let newList = [...list];
      newList[editIndex] = input;
      setList(newList);
      setEditIndex(-1);
    }

    setInput("");
  }

  function handleDelete(index) {
    let newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  }

  function handleEdit(index) {
    setInput(list[index]);
    setEditIndex(index);
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "15px" }}>
        
        <h3 className="text-center text-primary mb-4">
          📝 Todo App
        </h3>

        {/* Input */}
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="btn btn-primary" onClick={handleAdd}>
            {editIndex === -1 ? "Add" : "Update"}
          </button>
        </div>

        {/* List */}
        {list.length === 0 ? (
          <p className="text-center text-muted">No tasks yet</p>
        ) : (
          <ul className="list-group">
            {list.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>{item}</span>

                <div>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(index)}
                  >
                    ✏️
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(index)}
                  >
                    ❌
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
}

export default Todo;