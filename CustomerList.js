import React from 'react';

function CustomerList({ customers, onSelectCustomer }) {
  return (
    <div className="mb-4">
      <h3 className="mb-3">Customers List</h3>
      <table className="table table-bordered table-hover">
        <thead className="thead-dark">
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((cust) => (
            <tr key={cust.id} onClick={() => onSelectCustomer(cust)} style={{ cursor: 'pointer' }}>
              <td>{cust.id}</td>
              <td>{cust.firstName}</td>
              <td>{cust.lastName}</td>
              <td>{cust.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerList;
