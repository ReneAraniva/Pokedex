import { useState, useMemo } from 'react'
import { usePokemonList } from './hooks/usePokemonList'
import { usePokemon } from './hooks/usePokemon'
import { SearchBar } from './components/SearchBar'
import { TypeFilter, normalizeTypeQuery, getTypeLabelEs } from './components/TypeFilter'
import { PokemonCard } from './components/PokemonCard'
import { PokemonDetail } from './components/PokemonDetail'
import './App.css'

function App() {
    const [searchTerm, setSearchTerm] = useState('')
    const [inputValue, setInputValue] = useState('')
    const [selectedPokemon, setSelectedPokemon] = useState(null)
    const [inputError, setInputError] = useState('')
    const { pokemonList, loading, error, selectedType, setSelectedType } = usePokemonList()
    const { pokemon: searchedPokemon, loading: searching, error: searchError, fetchPokemon } = usePokemon()

    const filteredByName = useMemo(() => {
        if (!searchTerm.trim()) return pokemonList
        const term = searchTerm.toLowerCase().trim()
        return pokemonList.filter(p => p.name.includes(term))
    }, [pokemonList, searchTerm])

    const displayList = useMemo(() => {
        if (searchedPokemon && searchTerm && !selectedType) return [searchedPokemon]
        return filteredByName
    }, [filteredByName, searchedPokemon, searchTerm, selectedType])

    const handleSearch = async (e) => {
        e.preventDefault()
        const rawValue = inputValue.trim().toLowerCase()
        setInputError('')

        if (!rawValue) {
            setSearchTerm('')
            return
        }

        if (/^\d+$/.test(rawValue)) {
            setSearchTerm('')
            setSelectedType(null)
            setInputError('La búsqueda es solo por nombre, no por número.')
            return
        }

        const normalizedType = normalizeTypeQuery(rawValue)
        if (normalizedType) {
            setSelectedType(normalizedType)
            setSearchTerm('')
            return
        }

        setSelectedType(null)
        setSearchTerm(rawValue)
        await fetchPokemon(rawValue)
    }

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-brand">
                    <span className="pokeball-icon">⬤</span>
                    <h1 className="app-title">Pokédex</h1>
                </div>
                <SearchBar value={inputValue} onChange={setInputValue} onSearch={handleSearch} />
            </header>

            <TypeFilter selected={selectedType} onSelect={(type) => {
                setSelectedType(type)
                setSearchTerm('')
                setInputValue('')
                setInputError('')
            }} />

            {(loading || searching) && (
                <div className="loading">
                    <div className="spinner" />
                    <p>{searching ? 'Buscando Pokémon...' : 'Cargando Pokémon...'}</p>
                </div>
            )}
            {error && <div className="error">⚠ {error}</div>}
            {inputError && <div className="error">⚠ {inputError}</div>}
            {searchError && searchTerm && !searchedPokemon && (
                <div className="error">⚠ {searchError}</div>
            )}

            {!loading && !searching && !error && (
                <p className="pokemon-count">
                    {displayList.length} Pokémon
                    {selectedType ? ` de tipo ${getTypeLabelEs(selectedType)}` : ''}
                </p>
            )}

            {!loading && !searching && (
                <div className="pokemon-grid">
                    {displayList.map(pokemon => (
                        <PokemonCard
                            key={pokemon.id}
                            pokemon={pokemon}
                            onClick={() => setSelectedPokemon(pokemon)}
                        />
                    ))}
                </div>
            )}

            {!loading && !searching && displayList.length === 0 && !error && (
                <div className="no-results">No se encontraron Pokémon para "{searchTerm}"</div>
            )}

            {selectedPokemon && (
                <PokemonDetail
                    pokemon={selectedPokemon}
                    onClose={() => setSelectedPokemon(null)}
                />
            )}
        </div>
    )
}

export default App
