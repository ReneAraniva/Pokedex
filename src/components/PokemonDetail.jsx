import { useEffect, useState } from 'react';
import { TYPE_COLORS, getTypeLabelEs } from './TypeFilter';

const STAT_COLORS = {
    'hp': '#ff5959',
    'attack': '#f5ac78',
    'defense': '#fae078',
    'special-attack': '#9db7f5',
    'special-defense': '#a7db8d',
    'speed': '#fa92b2',
};

const STAT_LABELS = {
    'hp': 'HP',
    'attack': 'ATK',
    'defense': 'DEF',
    'special-attack': 'Sp.ATK',
    'special-defense': 'Sp.DEF',
    'speed': 'VEL',
};

function formatLabel(value) {
    if (!value) return '-';
    return value.replace(/-/g, ' ');
}

function yesNoLabel(value) {
    if (value === undefined || value === null) return '-';
    return value ? 'Sí' : 'No';
}

export function PokemonDetail({ pokemon, onClose }) {
    const [species, setSpecies] = useState(null);

    useEffect(() => {
        setSpecies(null);
        fetch(pokemon.species.url)
            .then(r => r.json())
            .then(setSpecies)
            .catch(() => {});
    }, [pokemon]);

    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    const types = pokemon.types.map(t => t.type.name);
    const mainColor = TYPE_COLORS[types[0]] || '#A8A878';
    const sprite =
        pokemon.sprites?.other?.['official-artwork']?.front_default ||
        pokemon.sprites?.front_default;

    const description = species?.flavor_text_entries
        ?.find(e => e.language.name === 'es' || e.language.name === 'en')
        ?.flavor_text.replace(/\f|\n/g, ' ') || '';

    const genus = species?.genera?.find(g => g.language.name === 'es' || g.language.name === 'en')?.genus || '';
    const growthRate = species?.growth_rate?.name?.replace(/-/g, ' ') || '-';
    const captureRate = species?.capture_rate ?? '-';
    const happiness = species?.base_happiness ?? '-';
    const eggGroups = species?.egg_groups?.map(g => formatLabel(g.name)) ?? [];
    const habitat = formatLabel(species?.habitat?.name);
    const shape = formatLabel(species?.shape?.name);
    const color = formatLabel(species?.color?.name);
    const genderRate = species?.gender_rate;

    const totalStats = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>

                <div
                    className="detail-header"
                    style={{ background: `linear-gradient(160deg, ${mainColor}55 0%, #161b22 100%)` }}
                >
                    <span className="detail-id">#{String(pokemon.id).padStart(3, '0')}</span>
                    {genus && <span className="detail-genus">{genus}</span>}
                    <img className="detail-img" src={sprite} alt={pokemon.name} />
                    <h2 className="detail-name">{pokemon.name}</h2>
                    <div className="types">
                        {types.map(type => (
                            <span key={type} className="type-badge" style={{ backgroundColor: TYPE_COLORS[type] }}>
                                {getTypeLabelEs(type)}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="detail-body">
                    {description && (
                        <p className="detail-description">{description}</p>
                    )}

                    <div className="detail-info-grid">
                        <div className="info-item">
                            <span className="info-label">Altura</span>
                            <span className="info-value">{(pokemon.height / 10).toFixed(1)} m</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Peso</span>
                            <span className="info-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Exp. Base</span>
                            <span className="info-value">{pokemon.base_experience ?? '-'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Movimientos</span>
                            <span className="info-value">{pokemon.moves.length}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Orden</span>
                            <span className="info-value">{pokemon.order}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Captura</span>
                            <span className="info-value">{captureRate}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Felicidad</span>
                            <span className="info-value">{happiness}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Crecimiento</span>
                            <span className="info-value" style={{ fontSize: '0.72rem' }}>{growthRate}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Generación</span>
                            <span className="info-value" style={{ fontSize: '0.72rem' }}>
                                {species?.generation?.name?.replace('generation-', '').toUpperCase() ?? '-'}
                            </span>
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Especie</h3>
                        <div className="detail-info-grid">
                            <div className="info-item">
                                <span className="info-label">Color</span>
                                <span className="info-value">{color}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Forma</span>
                                <span className="info-value">{shape}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Hábitat</span>
                                <span className="info-value">{habitat}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Ratio género</span>
                                <span className="info-value">
                                    {genderRate === -1 ? 'Sin género' : genderRate}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Legendario</span>
                                <span className="info-value">{yesNoLabel(species?.is_legendary)}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Mítico</span>
                                <span className="info-value">{yesNoLabel(species?.is_mythical)}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Bebé</span>
                                <span className="info-value">{yesNoLabel(species?.is_baby)}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Formas</span>
                                <span className="info-value">{pokemon.forms.length}</span>
                            </div>
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Habilidades</h3>
                        <div className="abilities-list">
                            {pokemon.abilities.map(a => (
                                <span
                                    key={a.ability.name}
                                    className={`ability-badge${a.is_hidden ? ' hidden' : ''}`}
                                >
                                    {a.ability.name.replace(/-/g, ' ')}
                                    {a.is_hidden && <small> (oculta)</small>}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Grupos Huevo</h3>
                        <div className="abilities-list">
                            {eggGroups.length > 0 ? eggGroups.map(group => (
                                <span key={group} className="ability-badge">{group}</span>
                            )) : <span className="detail-empty">Sin datos</span>}
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Objetos Equipables</h3>
                        <div className="abilities-list">
                            {pokemon.held_items.length > 0 ? pokemon.held_items.map(item => (
                                <span key={item.item.name} className="ability-badge">
                                    {formatLabel(item.item.name)}
                                </span>
                            )) : <span className="detail-empty">No tiene objetos listados</span>}
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Movimientos</h3>
                        <div className="moves-list">
                            {pokemon.moves.map(m => (
                                <span key={m.move.name} className="move-badge">
                                    {formatLabel(m.move.name)}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Estadísticas Base</h3>
                        {pokemon.stats.map(s => (
                            <div key={s.stat.name} className="stat-row">
                                <span className="stat-label">{STAT_LABELS[s.stat.name] || s.stat.name}</span>
                                <span className="stat-value">{s.base_stat}</span>
                                <div className="stat-bar-bg">
                                    <div
                                        className="stat-bar-fill"
                                        style={{
                                            width: `${(s.base_stat / 255) * 100}%`,
                                            backgroundColor: STAT_COLORS[s.stat.name] || mainColor,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                        <div className="stat-row total-row">
                            <span className="stat-label">TOTAL</span>
                            <span className="stat-value">{totalStats}</span>
                            <div className="stat-bar-bg">
                                <div
                                    className="stat-bar-fill"
                                    style={{
                                        width: `${Math.min((totalStats / 720) * 100, 100)}%`,
                                        backgroundColor: mainColor,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
