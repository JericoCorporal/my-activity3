
import './BillingDetails.css';

const BillingDetails = ({ data }) => {
  if (!data) {
    return (
      <div className="waiting-state">
        <p>✨ Enter details above to generate receipt</p>
      </div>
    );
  }

  const subtotal = data.qty * data.price;
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  return (
    <div className="billing-container">
      <div className="receipt-header">
        <h3>🧾 Invoice</h3>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          {new Date().toLocaleDateString()}
        </span>
      </div>

      <div className="billing-row item-name">
        <span>{data.name}</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      
      <div className="billing-row" style={{ fontSize: '0.9rem' }}>
        <span>Unit Price: ${data.price.toFixed(2)}</span>
        <span>Qty: {data.qty}</span>
      </div>

      <div className="divider"></div>

      <div className="billing-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="billing-row">
        <span>Tax (15%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      <div className="total-section">
        <span className="total-label">Total Amount</span>
        <span className="total-amount">${total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default BillingDetails;

