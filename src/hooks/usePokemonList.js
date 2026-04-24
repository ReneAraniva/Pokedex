import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://pokeapi.co/api/v2";
const DEFAULT_LIMIT = 151;

export const usePokemonList = () => {
    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedType, setSelectedType] = useState(null);

    const fetchList = useCallback(async (type) => {
        try {
            setLoading(true);
            setError(null);
            setPokemonList([]);

            let urls = [];
            if (type) {
                const res = await fetch(`${BASE_URL}/type/${type}`);
                if (!res.ok) throw new Error("Error al cargar tipo");
                const data = await res.json();
                urls = data.pokemon.slice(0, 100).map(p => p.pokemon.url);
            } else {
                const res = await fetch(`${BASE_URL}/pokemon?limit=${DEFAULT_LIMIT}&offset=0`);
                if (!res.ok) throw new Error("Error al cargar pokémon");
                const data = await res.json();
                urls = data.results.map(p => p.url);
            }

            const details = await Promise.all(
                urls.map(url => fetch(url).then(r => r.json()).catch(() => null))
            );
            setPokemonList(details.filter(Boolean));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchList(selectedType);
    }, [selectedType, fetchList]);

    return { pokemonList, loading, error, selectedType, setSelectedType };
};
