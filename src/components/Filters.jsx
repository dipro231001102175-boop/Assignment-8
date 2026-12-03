function Filters({
  search,
  setSearch,
  category,
  setCategory,
  month,
  setMonth,
  exportCSV
}) {
  return (
    <div className="filters">
      <h2>Search & Filter</h2>

      <input
        type="text"
        placeholder="Search transaction..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Shopping">Shopping</option>
        <option value="Travel">Travel</option>
        <option value="Education">Education</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Health">Health</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
        <option value="Income">Income</option>
      </select>

      <input
        type="month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />

      <button onClick={exportCSV}>
        Export CSV
      </button>
    </div>
  );
}

export default Filters;