import { useEffect, useRef, useState } from "react";
import { UploadFile } from "./service/api";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [res, setRes] = useState(null);
  const [copied, setCopied] = useState(false);

  const uploadRef = useRef();

  const handleUploadClick = () => {
    uploadRef.current.click();
  };

  const handleCopy = () => {
    if (res) {
      navigator.clipboard.writeText(res);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpen = () => {
    if (res) {
      window.open(res, "_blank");
    }
  };

  useEffect(() => {
    const uploadFile = async () => {
      if (file) {
        const data = new FormData();
        data.append("name", file.name);
        data.append("file", file);

        const response = await UploadFile(data);
        setRes(response?.path);
      }
    };
    uploadFile();
  }, [file]);

  return (
    <div className="background">
      <div className="card">
        <h1>File Sharing</h1>
        <p className="subtitle">Upload and share files instantly</p>

        <button className="upload-btn" onClick={handleUploadClick}>
          {file ? file.name : "Select File"}
        </button>

        <input
          type="file"
          ref={uploadRef}
          hidden
          onChange={(e) => setFile(e.target.files[0])}
        />

        {res && (
          <div className="result">
            <input type="text" value={res} readOnly />

            <div className="actions">
              <button onClick={handleCopy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <button onClick={handleOpen}>Download</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;