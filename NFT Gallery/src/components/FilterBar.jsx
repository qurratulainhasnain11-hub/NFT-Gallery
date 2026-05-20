// src/components/FilterBar.jsx

function FilterBar({ search, setSearch, filter, setFilter, sortPrice }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search NFT..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Art">Art</option>
        <option value="Pixel">Pixel</option>
        <option value="Animals">Animals</option>
      </select>

      <button onClick={sortPrice}>Sort by Price</button>
    </div>
  );
}

export default FilterBar;
