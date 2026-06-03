function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="mb-3">
      <input
        type="search"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
