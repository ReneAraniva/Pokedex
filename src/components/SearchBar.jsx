export function SearchBar({ value, onChange, onSearch }) {
    return (
        <form className="search-form" onSubmit={onSearch}>
            <input
                type="text"
                className="search-input"
                placeholder="Buscar por nombre o tipo..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <button type="submit" className="search-btn">Buscar</button>
        </form>
    );
}
