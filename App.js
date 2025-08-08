import React, { useState, useEffect } from 'react';
import CustomerList from './components/customers/CustomerList';
import CustomerForm from './components/customers/CustomerForm';
import CustomerDetails from './components/customers/CustomerDetails';
import customersData from './data/customers.json';
import './App.css';

function App() {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    setCustomers(customersData);
  }, []);

  const addCustomer = (newCust) => {
    const newId = customers.length + 1;
    setCustomers([...customers, { id: newId, ...newCust }]);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left Panel */}
        <div className="col-md-8">
          <CustomerList customers={customers} onSelectCustomer={setSelectedCustomer} />
          <CustomerForm onAddCustomer={addCustomer} />
        </div>

        {/* Right Panel */}
        <div className="col-md-4">
          <CustomerDetails customer={selectedCustomer} />
        </div>
      </div>
    </div>
  );
}

export default App;
