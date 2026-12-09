import ContentHeader from "../components/ContentHeader";
import PokemonList from "../components/Pokemon/PokemonList";
const Home = ()=>{
    return(
        <>
            <ContentHeader title="Pokédex" />
            <PokemonList />
        </>
    )
}

export default Home;