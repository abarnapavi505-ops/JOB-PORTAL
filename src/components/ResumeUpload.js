import { useState } from "react";

function ResumeUpload() {
  const [file, setFile] =
    useState(null);

  return (
    <div className="resume-box">

      <h2>Upload Resume</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      {file && (
        <div className="uploaded-file">
          {file.name}
        </div>
      )}

    </div>
  );
}

export default ResumeUpload;