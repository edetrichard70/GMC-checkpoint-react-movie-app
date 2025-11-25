function Filter({ setSearch, setRating }) {
  return (
    <div className="filter">
      <input
        placeholder="Search movie..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min Rating"
        onChange={(e) => setRating(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;
