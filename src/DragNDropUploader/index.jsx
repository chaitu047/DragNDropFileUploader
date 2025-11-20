import { useState } from "react";
import FileList from "./FileList";
export default function DragNDropUploader() {
  const [active, setActive] = useState(false);
  const [files, setFiles] = useState([]);
  const handleDragEnter = () => {
    setActive(true);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    setActive(true);
  };
  const handleDrop = (e) => {
    setFiles(e.dataTransfer.files);
    setActive(false);
  };
  const handleDragLeave = () => {
    setActive(false);
  };
  console.log(files);
  return (
    <div className="container">
      <div
        className={`dropzone ${active ? "active" : ""}`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <h2>Choose files to upload....</h2>
        <input
          type="file"
          className="file-input"
          multiple
          onChange={(e) => setFiles(e.target.files)}
        />
      </div>
      <FileList files={Array.from(files)} />
    </div>
  );
}
