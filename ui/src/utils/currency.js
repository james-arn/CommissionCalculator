/**
 * Formats a number as GBP currency
 * Shows pence only when needed (£77.50 vs £370)
 * @param {number} amount - The amount to format
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) {
    return 'Not calculated';
  }
  
  const num = parseFloat(amount);
  
  // If it's a whole number, don't show .00
  if (num % 1 === 0) {
    return `£${num}`;
  }
  
  // Otherwise show 2 decimal places
  return `£${num.toFixed(2)}`;
};