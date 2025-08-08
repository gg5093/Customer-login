import React from 'react';

function CustomerDetails({ customer }) {
  if (!customer) {
    return <div className="alert alert-info">Select a customer to view details</div>;
  }

  return (
    <div className="card">
      <div className="card-header">
        <h4>Customer Details</h4>
      </div>
      <div className="card-body">
        <p><strong>ID:</strong> {customer.id}</p>
        <p><strong>First Name:</strong> {customer.firstName}</p>
        <p><strong>Last Name:</strong> {customer.lastName}</p>
        <p><strong>Email:</strong> {customer.email}</p>
      </div>
    </div>
  );
}

export default CustomerDetails;
