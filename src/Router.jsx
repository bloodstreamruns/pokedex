import {  Routes, Route } from "react-router";

import Page from "./components/Page";
import Home from "./pages/Home";
import PokemonDetail from "./pages/PokemonDetail";

const Router = ()=>{
    return(
        <Routes>
            <Route element={<Page/>} >
                <Route path="/" element={<Home/>} />
                <Route path="/pokemon/:id" element={<PokemonDetail/>} />
            </Route>
        </Routes>
    )
}

export default Router;