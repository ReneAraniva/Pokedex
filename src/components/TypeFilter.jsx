export const TYPE_COLORS = {
    normal: "#A8A878", fire: "#F08030", water: "#6890F0",
    electric: "#F8D030", grass: "#78C850", ice: "#98D8D8",
    fighting: "#C03028", poison: "#A040A0", ground: "#E0C068",
    flying: "#A890F0", psychic: "#F85888", bug: "#A8B820",
    rock: "#B8A038", ghost: "#705898", dragon: "#7038F8",
    dark: "#705848", steel: "#B8B8D0", fairy: "#EE99AC",
};

export const TYPE_LABELS_ES = {
    normal: "normal",
    fire: "fuego",
    water: "agua",
    electric: "eléctrico",
    grass: "planta",
    ice: "hielo",
    fighting: "lucha",
    poison: "veneno",
    ground: "tierra",
    flying: "volador",
    psychic: "psíquico",
    bug: "bicho",
    rock: "roca",
    ghost: "fantasma",
    dragon: "dragón",
    dark: "siniestro",
    steel: "acero",
    fairy: "hada",
};

const TYPE_ALIASES = {
    normal: "normal",
    fuego: "fire",
    fire: "fire",
    agua: "water",
    water: "water",
    electrico: "electric",
    eléctrico: "electric",
    electric: "electric",
    planta: "grass",
    grass: "grass",
    hielo: "ice",
    ice: "ice",
    lucha: "fighting",
    fighting: "fighting",
    veneno: "poison",
    poison: "poison",
    tierra: "ground",
    ground: "ground",
    volador: "flying",
    flying: "flying",
    psiquico: "psychic",
    psíquico: "psychic",
    psychic: "psychic",
    bicho: "bug",
    bug: "bug",
    roca: "rock",
    rock: "rock",
    fantasma: "ghost",
    ghost: "ghost",
    dragon: "dragon",
    dragón: "dragon",
    dark: "dark",
    siniestro: "dark",
    steel: "steel",
    acero: "steel",
    fairy: "fairy",
    hada: "fairy",
};

const TYPES = Object.keys(TYPE_COLORS);

export function normalizeTypeQuery(rawValue) {
    if (!rawValue) return null;
    const normalized = rawValue.trim().toLowerCase();
    return TYPE_ALIASES[normalized] || null;
}

export function getTypeLabelEs(type) {
    return TYPE_LABELS_ES[type] || type;
}

export function TypeFilter({ selected, onSelect }) {
    return (
        <div className="type-filter">
            <button
                className={`type-btn${!selected ? ' active all-btn' : ' all-btn'}`}
                onClick={() => onSelect(null)}
            >
                Todos
            </button>
            {TYPES.map(type => (
                <button
                    key={type}
                    className={`type-btn${selected === type ? ' active' : ''}`}
                    style={{
                        '--type-color': TYPE_COLORS[type],
                        borderColor: TYPE_COLORS[type],
                        backgroundColor: selected === type ? TYPE_COLORS[type] : 'transparent',
                        color: selected === type ? '#111' : TYPE_COLORS[type],
                    }}
                    onClick={() => onSelect(selected === type ? null : type)}
                >
                    {getTypeLabelEs(type)}
                </button>
            ))}
        </div>
    );
}
