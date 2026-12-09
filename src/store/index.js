const pokemons = [
    {
        id: 25,
        name: "Pikachu",
        category: "Pokémon Ratón",
        types: ["Eléctrico"],
        height: "0.4 m",
        weight: "6.0 kg",
        description: "Almacena electricidad en las bolsas de sus mejillas y la descarga cuando se siente amenazado."
    },
    {
        id: 252,
        name: "Treecko",
        category: "Pokémon Gecko",
        types: ["Planta"],
        height: "0.5 m",
        weight: "5.0 kg",
        description: "Vive en bosques densos. Se sujeta a los troncos con las garras de sus patas y vigila su territorio."
    },
    {
        id: 255,
        name: "Torchic",
        category: "Pokémon Polluelo",
        types: ["Fuego"],
        height: "0.4 m",
        weight: "2.5 kg",
        description: "Tiene una llama dentro del cuerpo que lo mantiene caliente. Abrazarlo es como abrazar una estufa."
    },
    {
        id: 258,
        name: "Mudkip",
        category: "Pokémon Pez Lodo",
        types: ["Agua"],
        height: "0.4 m",
        weight: "7.6 kg",
        description: "La aleta de su cabeza le sirve de radar para detectar cambios en el agua y el terreno."
    },
    {
        id: 263,
        name: "Zigzagoon",
        category: "Pokémon Mapachito",
        types: ["Normal"],
        height: "0.4 m",
        weight: "17.5 kg",
        description: "Camina en zigzag mientras husmea el suelo en busca de objetos que le interesan."
    },
    {
        id: 280,
        name: "Ralts",
        category: "Pokémon Sensitivo",
        types: ["Psíquico"],
        height: "0.4 m",
        weight: "6.6 kg",
        description: "Percibe las emociones de las personas. Se acerca a quienes están de buen humor."
    },
    {
        id: 333,
        name: "Swablu",
        category: "Pokémon Pajarito",
        types: ["Normal", "Volador"],
        height: "0.4 m",
        weight: "1.2 kg",
        description: "Sus alas parecen nubes de algodón. Suele posarse en la cabeza de las personas."
    },
    {
        id: 384,
        name: "Rayquaza",
        category: "Pokémon Cielo",
        types: ["Dragón", "Volador"],
        height: "7.0 m",
        weight: "206.5 kg",
        description: "Habita en la capa de ozono, por encima de las nubes. Casi nunca se le ve desde el suelo."
    }
];

let pokedexData = {
    caught: [],
    lastSync: null
}

const LOCALSTORAGEKEY = "pokedexdata";

function saveToLocalStorage(){
    pokedexData.lastSync = (new Date()).toISOString();
    window.localStorage.setItem(
        LOCALSTORAGEKEY,
        JSON.stringify(pokedexData)
    );
}

function loadFromLocalStorage(){
    const tmp = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (tmp) {
        pokedexData = JSON.parse(tmp);
    }
}

function getPokemons() {
    return [...pokemons];
}

function getPokemonById(id) {
    return pokemons.find(pkm => pkm.id === Number(id));
}

function getSpriteUrl(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/${id}.png`;
}

function isCaught(id) {
    return pokedexData.caught.includes(Number(id));
}

function getCaughtCount() {
    return pokedexData.caught.length;
}

function toggleCaught(id) {
    const numId = Number(id);
    if (pokedexData.caught.includes(numId)) {
        pokedexData.caught = pokedexData.caught.filter(pkmId => pkmId !== numId);
    } else {
        pokedexData.caught.push(numId);
    }
}

export {
    saveToLocalStorage,
    loadFromLocalStorage,
    getPokemons,
    getPokemonById,
    getSpriteUrl,
    isCaught,
    getCaughtCount,
    toggleCaught
}
