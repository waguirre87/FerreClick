function SearchBar({ search, setSearch, className }) {
  return (
    <input
      type="text"
      placeholder="Buscar por nombre, categoría, marca..."
      className={className}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;