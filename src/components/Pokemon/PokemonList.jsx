import { useState } from 'react';
import PokemonRow from './PokemonRow';
import PokemonPreview from './PokemonPreview';
import { getPokemons, getCaughtCount } from '../../store';

const PokemonList = ()=>{
    const pokemons = getPokemons();
    const [selectedId, setSelectedId] = useState(pokemons[0].id);
    const selected = pokemons.find(pkm => pkm.id === selectedId);
    return(
        <>
            <h2>Pokémon de Hoenn</h2>
            <section className="pokedex-counter">
                <div>VISTOS <span>{pokemons.length}</span></div>
                <div>CAPTURADOS <span>{getCaughtCount()}</span></div>
            </section>
            <section className="pokedex-screen">
                <PokemonPreview pokemon={selected} />
                <ul className="pokemon-list">
                    {
                        pokemons.map(
                            (pokemon) => (
                                <PokemonRow
                                    key={pokemon.id}
                                    id={pokemon.id}
                                    name={pokemon.name}
                                    selected={pokemon.id === selectedId}
                                    onSelect={()=>{setSelectedId(pokemon.id)}}
                                />
                            )
                        )
                    }
                </ul>
            </section>
        </>
    )
}

export default PokemonList;