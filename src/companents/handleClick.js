import React from "react";

export function handleDelete(id, setList) {
  setList(prev => prev.filter(item => item.id !== id));
}

export function handleDone(id, setList) {
  setList(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, done: !item.done }
        : item
    )
  );
}

export default function HandleClick(props) {
  return (
    <button
      onClick={() => props.onClick(props.id, props.setList)}
      aria-label={props.label}
      title={props.label}
    >
      {props.icon}
    </button>
  );
}