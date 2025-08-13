import React, { useState } from 'react';
import './App.css';
import { formatCurrency } from './utils/currency';
import InputField from './components/InputField';

function App() {
  const [formData, setFormData] = useState({
    localSalesCount: '',
    foreignSalesCount: '',
    averageSaleAmount: ''
  });
  
  const [commissionResults, setCommissionResults] = useState({
    fcamaraCommission: null,
    competitorCommission: null
  });
  const [isCommissionDataLoading, setIsCommissionDataLoading] = useState(false);
  const [isCommissionDataError, setIsCommissionDataError] = useState(false);


 // Please note - if had more time, would have centralised theming and utilise a CSS/Component Library e.g. Tailwind CSS, MUI, Chakra UI etc. For speed, I have implemented inline styles.
  const styles = {
    container: {
      maxWidth: '400px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    inputGroup: {
      marginBottom: '15px'
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      color: '#333',
      fontSize: '14px',
      fontWeight: '500'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '16px',
      boxSizing: 'border-box'
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: isCommissionDataLoading ? '#ccc' : '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: isCommissionDataLoading ? 'not-allowed' : 'pointer',
      marginTop: '10px'
    },
    results: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: '#f8f9fa',
      borderRadius: '4px'
    },
    errorAlert: {
      marginTop: '10px',
      padding: '12px',
      backgroundColor: '#f8d7da',
      color: '#721c24',
      border: '1px solid #f5c6cb',
      borderRadius: '4px',
      fontSize: '14px'
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    setIsCommissionDataLoading(true);
    setIsCommissionDataError(false);
    
    // If more time, would have implemented Tanstack Query to handle the API call and API state management. This would have been centralised in a react-query.ts file, utilising client side cahching for server state. I would of made a custom hook for each api call e.g. useCalculateCommmission.
    // Also would of put base path into a .env file (as well as if there were API keys etc)
    try {
      const response = await fetch('http://localhost:5000/Commision', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          localSalesCount: parseInt(formData.localSalesCount),
          foreignSalesCount: parseInt(formData.foreignSalesCount),
          averageSaleAmount: parseFloat(formData.averageSaleAmount)
        })
      });
      
      const data = await response.json();
      setCommissionResults({
        fcamaraCommission: data.fCamaraCommissionAmount,
        competitorCommission: data.competitorCommissionAmount
      });
    } catch (error) {
      // If more time, would have implemented a toast notification to inform the user of the error
      // Also added error logging e.g. with Sentry
      setIsCommissionDataError(true);
      console.error('Error calculating commission:', error);
    } finally {
      setIsCommissionDataLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '20px' }}>
      <div style={styles.container}>
        <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>
          Commission Calculator
        </h1>
        
        <form onSubmit={handleCalculate}>
          <InputField
            label="Local Sales Count"
            name="localSalesCount"
            testId="local-sales-input"
            formData={formData}
            handleInputChange={handleInputChange}
            styles={styles}
          />
          <InputField
            label="Foreign Sales Count"
            name="foreignSalesCount"
            testId="foreign-sales-input"
            formData={formData}
            handleInputChange={handleInputChange}
            styles={styles}
          />
          <InputField
            label="Average Sale Amount (£)"
            name="averageSaleAmount"
            step="0.01"
            testId="average-sale-input"
            formData={formData}
            handleInputChange={handleInputChange}
            styles={styles}
          />
          
          <button 
            data-testid="calculate-button" 
            type="submit" 
            disabled={isCommissionDataLoading}
            style={styles.button}
          >
            {isCommissionDataLoading ? 'Calculating...' : 'Calculate'}
          </button>
          
          {isCommissionDataError && (
            <div style={styles.errorAlert}>
              ⚠️ Unable to calculate commission. Please check your connection and try again.
            </div>
          )}
        </form>

        {(commissionResults.fcamaraCommission || commissionResults.competitorCommission) && (
          <div style={styles.results}>
            <h3 style={{ color: '#333', marginTop: '0' }}>Results</h3>
            <p data-testid="fcamara-result" style={{ margin: '10px 0', color: '#333' }}>
              <strong>FCamara Commission:</strong> {formatCurrency(commissionResults.fcamaraCommission)}
            </p>
            <p data-testid="competitor-result" style={{ margin: '10px 0', color: '#333' }}>
              <strong>Competitor Commission:</strong> {formatCurrency(commissionResults.competitorCommission)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
