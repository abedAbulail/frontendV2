"use client";

import { useState,useEffect } from "react";
import VirtualAssistantPage from "../ai/page";
export default function KnowledgeBaseFeeder() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.name.endsWith(".md")) {
      setSelectedFile(file);
      setUploadStatus(null);
    } else {
      setUploadStatus({
        type: "error",
        message: "Please select a valid .md file",
      });
    }
  };

useEffect(() => {
   const checkAuthAndFetchKey = async () => {
     const token = localStorage.getItem("token");

     // 🚫 No token → redirect to login
     if (!token) {
       window.location.href=("/login");
       return;
     }

 
   
   };

   checkAuthAndFetchKey();
 }, []);



  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith(".md")) {
        setSelectedFile(file);
        setUploadStatus(null);
      } else {
        setUploadStatus({
          type: "error",
          message: "Please select a valid .md file",
        });
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadStatus(null);

    try {
      // Get token from localStorage
      const token = localStorage.getItem("token");

      if (!token) {
        setUploadStatus({
          type: "error",
          message: "Authentication token not found. Please login again.",
        });
        setIsUploading(false);
        return;
      }

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("https://backendv2-1-dvj0.onrender.com/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Upload response:", data);

      setUploadStatus({
        type: "success",
        message: `Markdown file uploaded successfully! ${data.chunks} chunks created in collection: ${data.collection}`,
      });

      // Reset form
      setTimeout(() => {
        setSelectedFile(null);
        setUploadStatus(null);
      }, 3000);
    } catch (error) {
      setUploadStatus({
        type: "error",
        message: "Failed to upload file. Please try again.",
      });
      console.error("Error uploading file:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadStatus(null);
  };

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <style>{`
        body {
          background-color: #0d1117;
          color: #c9d1d9;
        }
        .bg-dark-custom {
          background-color: #161b22;
        }
        .card-dark {
          background-color: #161b22;
          border-color: #30363d;
        }
        .card-header-dark {
          background-color: #0d1117;
          border-bottom-color: #30363d;
        }
        .text-muted-dark {
          color: #8b949e !important;
        }
        .upload-zone {
          border: 2px dashed #30363d;
          border-radius: 8px;
          padding: 4rem 2rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          background-color: #0d1117;
        }
        .upload-zone:hover {
          border-color: #58a6ff;
          background-color: #161b22;
        }
        .upload-zone.active {
          border-color: #58a6ff;
          background-color: #161b22;
        }
        .file-preview {
          background-color: #0d1117;
          border: 1px solid #30363d;
          border-radius: 8px;
          padding: 2rem;
          text-align: center;
        }
        .md-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }
        .colorTheme{
        color : #EA7946
        }
        .alert-dark {
  background-color: #161b22 !important;
  border: 1px solid #30363d !important;
  color: #c9d1d9 !important;
}
      `}</style>

      <div className="min-vh-100 bg-dark-custom py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {/* Header */}
              <div className="text-center mb-5">
                <h2 className=" fw-bold colorTheme mb-3">
                  Knowledge Base Feeder
                </h2>
                <p className="lead text-muted-light">
                  Upload Markdown files to train your AI assistant
                </p>
              </div>
              <div
                className="alert alert-dark border-dark-custom mt-3"
                role="alert"
              >
                <h5 className="fw-semibold text-light mb-2">About This Page</h5>
                <p className="text-muted-dark mb-0">
                  This page allows developers to{" "}
                  <strong>feed the AI knowledge base</strong> with Markdown
                  files. Each file is automatically{" "}
                  <strong>processed and split into chunks</strong> that get
                  stored in the vector database for better question
                  understanding and retrieval.
                  <br />
                  <br />
                  <strong>Instructions:</strong>
                </p>
                <ul className="text-muted-dark mb-0">
                  <li>
                    Only <strong style={{ color: "white" }}>.md</strong>{" "}
                    (Markdown) files are accepted.
                  </li>
                  <li>You can drag and drop the file or click to browse.</li>
                  <li>After uploading, wait a few seconds for processing.</li>
                  <li>
                    The system will confirm the number of chunks created and the
                    target collection name.
                  </li>
                </ul>
              </div>

              {/* Upload Card */}
              <div className="card card-dark shadow-sm mb-4">
                <div className="card-header card-header-dark py-3">
                  <h5 className="mb-0 fw-semibold text-light">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      className="bi bi-cloud-upload me-2"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.406 1.342A5.53 5.53 0 0 1 8 0c2.69 0 4.923 2 5.166 4.579C14.758 4.804 16 6.137 16 7.773 16 9.569 14.502 11 12.687 11H10a.5.5 0 0 1 0-1h2.688C13.979 10 15 8.988 15 7.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 2.825 10.328 1 8 1a4.53 4.53 0 0 0-2.941 1.1c-.757.652-1.153 1.438-1.153 2.055v.448l-.445.049C2.064 4.805 1 5.952 1 7.318 1 8.785 2.23 10 3.781 10H6a.5.5 0 0 1 0 1H3.781C1.708 11 0 9.366 0 7.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"
                      />
                      <path
                        fillRule="evenodd"
                        d="M7.646 4.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V14.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708z"
                      />
                    </svg>
                    Upload Markdown File
                  </h5>
                </div>
                <div className="card-body p-4">
                  {!selectedFile ? (
                    <div
                      className={`upload-zone ${dragActive ? "active" : ""}`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() =>
                        document.getElementById("fileInput").click()
                      }
                    >
                      <div className="mb-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="80"
                          height="80"
                          fill="#58a6ff"
                          viewBox="0 0 16 16"
                        >
                          <path d="M14 4.5V14a2 2 0 0 1-2 2h-1v-1h1a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM3.517 14.841a1.13 1.13 0 0 0 .401.823q.195.162.478.252.284.091.665.091.507 0 .859-.158.354-.158.539-.44.187-.284.187-.656 0-.336-.134-.56a1 1 0 0 0-.375-.357 2 2 0 0 0-.566-.21l-.621-.144a1 1 0 0 1-.404-.176.37.37 0 0 1-.144-.299q0-.234.185-.384.188-.152.512-.152.214 0 .37.068a.6.6 0 0 1 .246.181.56.56 0 0 1 .12.258h.75a1.1 1.1 0 0 0-.2-.566 1.2 1.2 0 0 0-.5-.41 1.8 1.8 0 0 0-.78-.152q-.439 0-.776.15-.337.149-.527.421-.19.273-.19.639 0 .302.122.524.124.223.352.367.228.143.539.213l.618.144q.31.073.463.193a.39.39 0 0 1 .152.326.5.5 0 0 1-.085.29.56.56 0 0 1-.255.193q-.167.07-.413.07-.175 0-.32-.04a.8.8 0 0 1-.248-.115.58.58 0 0 1-.255-.384zM.806 13.693q0-.373.102-.633a.87.87 0 0 1 .302-.399.8.8 0 0 1 .475-.137q.225 0 .398.097a.7.7 0 0 1 .272.26.85.85 0 0 1 .12.381h.765v-.072a1.33 1.33 0 0 0-.466-.964 1.4 1.4 0 0 0-.489-.272 1.8 1.8 0 0 0-.606-.097q-.534 0-.911.223-.375.222-.572.632-.195.41-.196.979v.498q0 .568.193.976.197.407.572.626.375.217.914.217.439 0 .785-.164t.55-.454a1.27 1.27 0 0 0 .226-.674v-.076h-.764a.8.8 0 0 1-.118.363.7.7 0 0 1-.272.25.9.9 0 0 1-.401.087.85.85 0 0 1-.478-.132.83.83 0 0 1-.299-.392 1.7 1.7 0 0 1-.102-.627zm8.239 2.238h-.953l-1.338-3.999h.917l.896 3.138h.038l.888-3.138h.879z" />
                        </svg>
                      </div>
                      <h5 className="mb-2 text-light">
                        Drop your .md file here
                      </h5>
                      <p className="text-muted-dark mb-3">or click to browse</p>
                      <p className="small text-muted-dark">
                        Only Markdown (.md) files are accepted
                      </p>
                      <input
                        type="file"
                        id="fileInput"
                        className="d-none"
                        onChange={handleFileSelect}
                        accept=".md"
                      />
                    </div>
                  ) : (
                    <div className="file-preview">
                      <div className="md-icon">📝</div>
                      <h5 className="mb-2">{selectedFile.name}</h5>
                      <p className="text-muted-dark mb-4">
                        {(selectedFile.size / 1024).toFixed(2)} KB
                      </p>
                      <div className="d-flex gap-3 justify-content-center">
                        <button
                          className="btn btn-outline-danger"
                          onClick={handleRemoveFile}
                          disabled={isUploading}
                        >
                          Remove
                        </button>
                        <button
                          className="btn btn-primary px-5"
                          onClick={handleUpload}
                          disabled={isUploading}
                        >
                          {isUploading ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              ></span>
                              Uploading...
                            </>
                          ) : (
                            "Upload"
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {uploadStatus && (
                    <div
                      className={`alert ${
                        uploadStatus.type === "success"
                          ? "alert-success"
                          : "alert-danger"
                      } mt-4 mb-0`}
                      role="alert"
                    >
                      <strong>
                        {uploadStatus.type === "success"
                          ? "✓ Success!"
                          : "✗ Error!"}
                      </strong>{" "}
                      {uploadStatus.message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
            <VirtualAssistantPage/>
      
    </>
  );
}
