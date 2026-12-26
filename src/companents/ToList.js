import React, { useState, useRef } from "react";
import HandleClick, { handleDelete, handleDone } from "./handleClick";
import ConfirmModal from "./ConfirmModal";
import "./ToList.css";

export default function ToList() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [deleteItem, setDeleteItem] = useState(null);

  const id = useRef(1);
  const input = useRef(null);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const ListAdd = () => {
    if (name.trim() !== "") {
      setList([...list, { id: id.current, name: name, done: false }]);
      id.current += 1;
      setName("");
      input.current.focus();
    }
  };

  return (
    <div className="container">
      <div className="WriteAdd">
        <section>
          <input ref={input} value={name} placeholder="Search" onChange={handleNameChange} />
          <button onClick={ListAdd}>Add List</button>
        </section>
      </div>

      <div className="TableList">
        {list.map((item, index) => (
          <div className="List" key={item.id}>
            <HandleClick icon="❌" label="Sil" onClick={() => setDeleteItem(item)} />
            <p className={item.done ? "done" : ""}>
              {index + 1}. {item.name}
            </p>
            <HandleClick id={item.id} setList={setList} icon="✅" label="Hazırdır" onClick={handleDone} />
          </div>
        ))}
      </div>

      {deleteItem && (
        <ConfirmModal
          name={deleteItem.name}
          onYes={() => {
            handleDelete(deleteItem.id, setList);
            setDeleteItem(null);
          }}
          onNo={() => setDeleteItem(null)}
        />
      )}
    </div>
  );
}