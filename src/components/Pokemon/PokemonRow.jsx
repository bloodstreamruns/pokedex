import { isCaught } from '../../store';

const PokemonRow = (
    {
        id,
        name,
        selected,
        onSelect
    }
)=>{
    return (
        <li
            className={selected ? "pokemon-row selected" : "pokemon-row"}
            onClick={onSelect}
        >
            <span className="pokemon-row-number">{String(id).padStart(3, "0")}</span>
            <span className="pokemon-row-name">{name}</span>
            <span className={isCaught(id) ? "pokeball caught" : "pokeball"} aria-label={isCaught(id) ? "Capturado" : "No capturado"} />
        </li>
    );
}

export default PokemonRow;