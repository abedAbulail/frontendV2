"use client";

import { useState, useEffect } from "react";
import VirtualAssistantPage from "../ai/page";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          window.location.href = "/login";
          return;
        }
        const my_key = localStorage.getItem("key");
        const res = await fetch("https://backendv2-1-dvj0.onrender.com/history", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: my_key }),
        });
        const data = await res.json();
        setHistory(data || []);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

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
          border: 1px solid #30363d;
          border-radius: 0.75rem;
        }
        .card-header-dark {
          background-color: #0d1117;
          border-bottom: 1px solid #30363d;
          font-weight: 500;
        }
        .text-muted-dark {
          color: #8b949e !important;
        }
        .colorTheme {
          color: #EA7946;
        }
        .section-box {
          background-color: #0d1117;
          border: 1px solid #30363d;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
        }
        .correct-box {
          background-color: #0f5132;
          border: 1px solid #0b2e1f;
          padding: 1rem;
          border-radius: 0.5rem;
          color: #d1e7dd;
          margin-bottom: 1rem;
        }
        .status-dot {
          width: 10px;
          height: 10px;
          display: inline-block;
          border-radius: 50%;
          margin-right: 8px;
        }
        .status-red { background-color: red; }
        .status-green { background-color: green; }
      `}</style>

      <div className="min-vh-100 bg-dark-custom py-5">
        <div className="container">
          {/* Header */}
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center mb-5">
              <h1 className="fw-bold colorTheme mb-3">History</h1>
              <p className="lead text-muted-dark">
                See all your previous questions and responses
              </p>
            </div>
          </div>

          {/* History Cards */}
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {isLoading ? (
                <div className="text-center text-muted-dark">
                  Loading history...
                </div>
              ) : history.length === 0 ? (
                <div className="text-center text-muted-dark py-4">
                  No history available.
                </div>
              ) : (
                history.map((item, index) => (
                  <div key={index} className="card card-dark shadow-sm mb-4">
                    <div className="card-header text-light card-header-dark py-2">
                      <span
                        className={`status-dot ${
                          item.corrected_response
                            ? "status-red"
                            : "status-green"
                        }`}
                      ></span>
                      Question #{index + 1}
                    </div>
                    <div className="card-body">
                      {/* Question */}
                      <div className="mt-4">
                        <h6 className="text-light mb-2">Question:</h6>
                        <div className="text-light">{item.question}</div>
                      </div>

                      {/* Response */}
                      <div className="mt-4">
                        <h6 className="text-light mb-2">Response:</h6>
                        <div className="text-light">{item.response}</div>
                      </div>

                      {/* Corrected Response */}
                      {item.corrected_response && (
                        <div className="mt-4">
                          <h6 className="mb-2 text-light">Correct Response:</h6>
                          <div className="text-light">
                            {item.corrected_response}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <VirtualAssistantPage/>
    </>
  );
}
