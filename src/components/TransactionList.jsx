function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="transaction-section">
      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="empty">No transactions found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>{item.type}</td>

                  <td className={item.type}>
                    {item.type === "income" ? "+" : "-"}
                    ₹{item.amount.toFixed(2)}
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionList;