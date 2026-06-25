import { useState, useRef } from "react";
import "./FileUpload.css";

export default function FileUpload({ onFileSelect }) {
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    if (onFileSelect) onFileSelect(selected);
  };

  const resetFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (onFileSelect) onFileSelect(null);
  };

  return (
    <div className="upload-wrapper">
      {!file ? (
        <label className="upload-box">
          <input
            type="file"
            accept="image/*"
            className="fileinput"
            ref={fileInputRef}
            onChange={handleFileChange}
          />

          <div className="upload-content">
            <span className="upload-icon">📤</span>
            <p>Click to upload X-ray</p>
            <span className="upload-sub">PNG, JPG, JPEG</span>
          </div>
        </label>
      ) : (
        <div className="uploaded-box">
          <span className="file-name">{file.name}</span>
          <button className="reupload-btn" onClick={resetFile}>
            reupload
          </button>
        </div>
      )}
    </div>
  );
}
