import React from "react";
import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center p-5">
              <div style={{ fontSize: 72 }}>🧞‍♂️✨</div>
              <h1 className="mt-3">404 — Aaj nahi, kal pakka aaunga!</h1>
              <p className="text-muted mt-2">
                The page you are looking for is bunking class today. It might be moved, the link could be broken,
                or you may not have access. Try heading back or explore another section.
              </p>
              <div className="d-flex gap-2 justify-content-center mt-3">
                <button className="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
                <Link className="btn btn-outline-primary" to="/">Go Home</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;


