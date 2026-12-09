import { Link } from 'react-router';
import { getSpriteUrl } from '../../store';

const PokemonPreview = ({ pokemon })=>{
    return (
        <section className="pokemon-preview">
            <div className="pokemon-preview-screen">
                <img
                    src={getSpriteUrl(pokemon.id)}
                    alt={pokemon.name}
                    className="pokemon-sprite"
                />
            </div>
            <div className="pokemon-preview-name">{pokemon.name}</div>
            <div className="pokemon-preview-category">{pokemon.category}</div>
            <Link to={`/pokemon/${pokemon.id}`} className="pokedex-button">
                Ver datos
            </Link>
        </section>
    );
}

export default PokemonPreview;