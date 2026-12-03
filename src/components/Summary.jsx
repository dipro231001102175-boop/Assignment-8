function Summary({ income, expense, balance }) {
  return (
    <div className="summary">
      <div className="summary-card income">
        <h3>Total Income</h3>
        <h2>₹{income.toFixed(2)}</h2>
      </div>

      <div className="summary-card expense">
        <h3>Total Expense</h3>
        <h2>₹{expense.toFixed(2)}</h2>
      </div>

      <div className="summary-card balance">
        <h3>Balance</h3>
        <h2>₹{balance.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Summary;