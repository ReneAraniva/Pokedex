import { TYPE_COLORS, getTypeLabelEs } from './TypeFilter';

function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '168, 168, 120';
}

export function PokemonCard({ pokemon, onClick }) {
    const types = pokemon.types.map(t => t.type.name);
    const mainColor = TYPE_COLORS[types[0]] || '#A8A878';
    const sprite =
        pokemon.sprites?.other?.['official-artwork']?.front_default ||
        pokemon.sprites?.front_default ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;

    return (
        <div
            className="pokemon-card"
            style={{ '--card-rgb': hexToRgb(mainColor) }}
            onClick={onClick}
        >
            <span className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</span>
            <img src={sprite} alt={pokemon.name} loading="lazy" />
            <h3>{pokemon.name}</h3>
            <div className="types">
                {types.map(type => (
                    <span
                        key={type}
                        className="type-badge"
                        style={{ backgroundColor: TYPE_COLORS[type] }}
                    >
                        {getTypeLabelEs(type)}
                    </span>
                ))}
            </div>
        </div>
    );
}
