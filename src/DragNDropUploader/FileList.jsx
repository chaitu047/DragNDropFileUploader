export default function FileList({ files = [] }) {
  return (
    <div className="file-list">
      {files.map((file, index) => {
        return (
          <div className="file-item">
            <span>{file.name}</span>
            <span className="delete">-</span>
          </div>
        );
      })}
    </div>
  );
}
