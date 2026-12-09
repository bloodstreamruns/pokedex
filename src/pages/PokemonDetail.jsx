import { useState } from "react";
import { Link, useParams } from "react-router";
import ContentHeader from "../components/ContentHeader";
import {
    getPokemonById,
    getSpriteUrl,
    isCaught,
    toggleCaught,
    saveToLocalStorage
} from "../store";

const PokemonDetail = ()=>{
    const { id } = useParams();
    const pokemon = getPokemonById(id);
    const [caught, setCaught] = useState(isCaught(id));

    if (!pokemon) {
        return(
            <>
                <ContentHeader title="Pokémon no encontrado" />
                <Link to="/" className="pokedex-button">Volver</Link>
            </>
        )
    }

    return(
        <>
            <ContentHeader title={`N.º ${String(pokemon.id).padStart(3, "0")} ${pokemon.name}`} />
            <section className="pokemon-detail">
                <div className="pokemon-preview-screen">
                    <img
                        src={getSpriteUrl(pokemon.id)}
                        alt={pokemon.name}
                        className="pokemon-sprite"
                    />
                </div>
                <div className="pokemon-data">
                    <div className="pokemon-data-category">{pokemon.category}</div>
                    <div className="pokemon-data-row">
                        <span>TIPO</span>
                        <span>{pokemon.types.join(" / ")}</span>
                    </div>
                    <div className="pokemon-data-row">
                        <span>ALTURA</span>
                        <span>{pokemon.height}</span>
                    </div>
                    <div className="pokemon-data-row">
                        <span>PESO</span>
                        <span>{pokemon.weight}</span>
                    </div>
                    <p className="pokemon-data-description">{pokemon.description}</p>
                    <div className="pokemon-data-actions">
                        <button
                            type="button"
                            className="pokedex-button"
                            onClick={()=>{
                                toggleCaught(pokemon.id);
                                saveToLocalStorage();
                                setCaught(isCaught(pokemon.id));
                            }}
                        >
                            {caught ? "Liberar registro" : "Marcar capturado"}
                        </button>
                        <Link to="/" className="pokedex-button">Volver</Link>
                    </div>
                </div>
            </section>
        </>
    )
}

export default PokemonDetail;