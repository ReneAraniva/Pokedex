import { useState, useCallback } from "react";

const BASE_URL = "https://pokeapi.co/api/v2";

export const usePokemon = () => {
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPokemon = useCallback(async (nameOrId) => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
            if (!res.ok) throw new Error("Pokémon no encontrado");
            const data = await res.json();
            setPokemon(data);
        } catch (err) {
            setError(err.message);
            setPokemon(null);
        } finally {
            setLoading(false);
        }
    }, []);

    return { pokemon, loading, error, fetchPokemon };
};
