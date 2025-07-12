import React from 'react';


export const FreshersGuide = () => (
  <div className="freshers-page">
    <div className="navbar-spacer"></div>
    <div className="container py-5">
      <div className="text-center py-5">
        <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
        <h1>Freshers Zone</h1>
        <p className="text-muted">Guides, tips, and hacks for freshers.</p>
        <p className="text-muted">This page will be implemented with full freshers guide functionality.</p>
      </div>
    </div>
  </div>
);


export const Freelancer = () => (
  <div className="freelancer-page">
    <div className="navbar-spacer"></div>
    <div className="container py-5">
      <div className="text-center py-5">
        <i className="fas fa-user-tie fa-3x text-primary mb-3"></i>
        <h1>Campus Freelance</h1>
        <p className="text-muted">Find and offer freelance services within the campus.</p>
        <p className="text-muted">This page will be implemented with full freelance functionality.</p>
      </div>
    </div>
  </div>
);

export const Register = () => (
  <div className="register-page">
    <div className="navbar-spacer"></div>
    <div className="container py-5">
      <div className="text-center py-5">
        <i className="fas fa-user-plus fa-3x text-primary mb-3"></i>
        <h1>Register</h1>
        <p className="text-muted">Create your MNIT Hub account.</p>
        <p className="text-muted">This page will be implemented with full registration functionality.</p>
      </div>
    </div>
  </div>
);

export { default as ForgotPassword } from './ForgotPassword';
