"use client";

import { useEffect, useState } from "react";

type RequestItem = {
  id: string;
  status: string;
  requestedLevel?: string | null;
  submittedAt?: string;
  reviewerNote?: string | null;

  user?: {
    id?: string;
    email?: string;
    profile?: {
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      username?: string | null;
    } | null;
  } | null;

  juryProfile?: {
    expertise?: string | null;
    bio?: string | null;
    verificationStatus?: string | null;
  } | null;

  professionalProfile?: {
    professionalTitle?: string | null;
    summary?: string | null;
    yearsOfExperience?: number | null;
  } | null;
};

export default function JuryVerificationAdminPage() {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const loadRequests = async () => {
    try {
      const response = await fetch(
        "/api/admin/jury-verification",
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to load jury verification requests."
        );
      }

      setRequests(data?.requests ?? []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load jury verification requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void Promise.resolve().then(() => loadRequests());
  }, []);

  const handleAction = async (
    requestId: string,
    action: "REVIEW" | "APPROVE" | "REJECT"
  ) => {
    if (actionLoading) return;

    const actionKey = `${requestId}-${action}`;
    setActionLoading(actionKey);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/jury-verification",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            requestId,
            action,
            reviewerNote: notes[requestId] || "",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "Unable to update verification request."
        );
      }

      setLoading(true);
      await loadRequests();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update verification request."
      );
    } finally {
      setActionLoading("");
    }
  };

  const getName = (item: RequestItem) => {
    const profile = item.user?.profile;

    const fullName = [
      profile?.firstName,
      profile?.lastName,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      profile?.displayName ||
      fullName ||
      profile?.username ||
      item.user?.email ||
      "Unknown user"
    );
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "PENDING":
        return "Pending";
      case "UNDER_REVIEW":
        return "Under review";
      case "APPROVED":
        return "Approved";
      case "REJECTED":
        return "Rejected";
      default:
        return status;
    }
  };

  const statusStyle = (status: string) => {
    if (status === "APPROVED") {
      return {
        background: "#111",
        color: "#fff",
      };
    }

    if (status === "REJECTED") {
      return {
        background: "#fff1f1",
        color: "#a12a2a",
      };
    }

    if (status === "UNDER_REVIEW") {
      return {
        background: "#fff8e6",
        color: "#8a6200",
      };
    }

    return {
      background: "#f1f1f1",
      color: "#555",
    };
  };

  return (
    <main className="page">
      <div className="container">
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "45px 0 90px",
          }}
        >
          <div
            style={{
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                padding: "7px 12px",
                borderRadius: "999px",
                background: "#111",
                color: "#fff",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "14px",
              }}
            >
              ARCH.WORLD · ADMIN
            </div>

            <h1
              style={{
                margin: "0 0 10px",
                fontSize: "38px",
                lineHeight: 1.2,
              }}
            >
              Jury Verification
            </h1>

            <p
              style={{
                margin: 0,
                color: "#666",
                fontSize: "16px",
                lineHeight: 1.8,
              }}
            >
              Review professional jury applications before granting
              verified status.
            </p>
          </div>

          {error && (
            <div
              style={{
                marginBottom: "20px",
                padding: "14px 16px",
                borderRadius: "12px",
                background: "#fff1f1",
                color: "#a12a2a",
                border: "1px solid #f0cccc",
              }}
            >
              {error}
            </div>
          )}

          {loading ? (
            <div
              style={{
                padding: "50px",
                textAlign: "center",
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "20px",
              }}
            >
              Loading verification requests...
            </div>
          ) : requests.length === 0 ? (
            <div
              style={{
                padding: "50px",
                textAlign: "center",
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "20px",
                color: "#666",
              }}
            >
              No pending jury verification requests.
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: "18px",
              }}
            >
              {requests.map((item) => (
                <section
                  key={item.id}
                  style={{
                    background: "#fff",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "20px",
                    padding: "25px",
                    boxShadow:
                      "0 8px 30px rgba(0,0,0,0.03)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "20px",
                      marginBottom: "20px",
                    }}
                  >
                    <div>
                      <h2
                        style={{
                          margin: "0 0 7px",
                          fontSize: "22px",
                        }}
                      >
                        {getName(item)}
                      </h2>

                      <div
                        style={{
                          color: "#777",
                          fontSize: "13px",
                        }}
                      >
                        {item.user?.email || "No email"}
                      </div>
                    </div>

                    <span
                      style={{
                        ...statusStyle(item.status),
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {statusLabel(item.status)}
                    </span>
                  </div>

                  <div
                    className="admin-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "1fr 1fr 1fr",
                      gap: "12px",
                      marginBottom: "18px",
                    }}
                  >
                    <div className="info-box">
                      <span>Professional title</span>
                      <strong>
                        {item.professionalProfile
                          ?.professionalTitle ||
                          "Not provided"}
                      </strong>
                    </div>

                    <div className="info-box">
                      <span>Jury expertise</span>
                      <strong>
                        {item.juryProfile?.expertise ||
                          "Not provided"}
                      </strong>
                    </div>

                    <div className="info-box">
                      <span>Requested level</span>
                      <strong>
                        {item.requestedLevel ||
                          "BASIC"}
                      </strong>
                    </div>
                  </div>

                  <div
                    style={{
                      marginBottom: "18px",
                    }}
                  >
                    <div className="section-label">
                      Jury bio
                    </div>

                    <div className="bio-box">
                      {item.juryProfile?.bio ||
                        "No jury biography provided."}
                    </div>
                  </div>

                  <div
                    style={{
                      marginBottom: "18px",
                    }}
                  >
                    <div className="section-label">
                      Reviewer note
                    </div>

                    <textarea
                      value={notes[item.id] ?? ""}
                      onChange={(e) =>
                        setNotes((current) => ({
                          ...current,
                          [item.id]: e.target.value,
                        }))
                      }
                      rows={3}
                      placeholder="Add an internal review note..."
                      className="review-input"
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleAction(
                          item.id,
                          "REVIEW"
                        )
                      }
                      disabled={
                        Boolean(actionLoading)
                      }
                      className="action-button review"
                    >
                      {actionLoading ===
                      `${item.id}-REVIEW`
                        ? "Updating..."
                        : "Under Review"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleAction(
                          item.id,
                          "APPROVE"
                        )
                      }
                      disabled={
                        Boolean(actionLoading)
                      }
                      className="action-button approve"
                    >
                      {actionLoading ===
                      `${item.id}-APPROVE`
                        ? "Approving..."
                        : "Approve"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleAction(
                          item.id,
                          "REJECT"
                        )
                      }
                      disabled={
                        Boolean(actionLoading)
                      }
                      className="action-button reject"
                    >
                      {actionLoading ===
                      `${item.id}-REJECT`
                        ? "Rejecting..."
                        : "Reject"}
                    </button>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .info-box {
          padding: 15px;
          border-radius: 14px;
          background: #f8f8f8;
          border: 1px solid rgba(0, 0, 0, 0.06);
        }

        .info-box span {
          display: block;
          margin-bottom: 7px;
          color: #777;
          font-size: 11px;
          font-weight: 600;
        }

        .info-box strong {
          display: block;
          color: #222;
          font-size: 14px;
          line-height: 1.5;
        }

        .section-label {
          margin-bottom: 8px;
          font-size: 13px;
          font-weight: 700;
          color: #333;
        }

        .bio-box {
          padding: 15px;
          border-radius: 14px;
          background: #fafafa;
          border: 1px solid rgba(0, 0, 0, 0.06);
          color: #555;
          font-size: 14px;
          line-height: 1.8;
          white-space: pre-wrap;
        }

        .review-input {
          width: 100%;
          box-sizing: border-box;
          resize: vertical;
          border: 1px solid rgba(0, 0, 0, 0.12);
          border-radius: 12px;
          padding: 12px 14px;
          font-family: inherit;
          font-size: 14px;
          outline: none;
        }

        .review-input:focus {
          border-color: #111;
          box-shadow:
            0 0 0 3px rgba(0, 0, 0, 0.05);
        }

        .action-button {
          border: 0;
          border-radius: 11px;
          padding: 11px 17px;
          cursor: pointer;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          transition: 0.2s;
        }

        .action-button:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .action-button.review {
          background: #f0f0f0;
          color: #333;
        }

        .action-button.approve {
          background: #111;
          color: #fff;
        }

        .action-button.reject {
          background: #fff1f1;
          color: #a12a2a;
          border: 1px solid #f0cccc;
        }

        @media (max-width: 750px) {
          .admin-grid {
            grid-template-columns: 1fr !important;
          }

          h1 {
            font-size: 30px !important;
          }
        }
      `}</style>
    </main>
  );
}
