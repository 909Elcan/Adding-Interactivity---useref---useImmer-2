import React from "react";

export default function ConfirmModal({ name, onYes, onNo }) {
  return (
    <div className="overlay">
      <div className="modal">
        <p>Are you sure to delete "{name}" ?</p>
        <div className="modalButtons">
          <button className="yes" onClick={onYes}>YES</button>
          <button className="no" onClick={onNo}>NO</button>
        </div>
      </div>
    </div>
  );
}