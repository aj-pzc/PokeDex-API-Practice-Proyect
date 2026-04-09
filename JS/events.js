const createPokeCard = (pokemon) => {
    const card = document.createElement("div");
    card.classList.add("pokeCard");

    const infoBox = document.createElement("div");
    infoBox.classList.add("pokeInfo");

    const name = document.createElement("h2");
    name.classList.add("pokeName");
    name.textContent = pokemon.name;

    const typesDiv = document.createElement("div");
    typesDiv.classList.add("typesDiv");

    pokemon.types.forEach((type) => {
        const typeSpan = document.createElement("span");
        typeSpan.classList.add("pokeType", type.type.name);

        typeSpan.textContent = type.type.name;
        typesDiv.appendChild(typeSpan);
    });

    infoBox.appendChild(name);
    infoBox.appendChild(typesDiv);

    const imgContainer = document.createElement("div");
    imgContainer.classList.add("pokePic-container")

    const image = document.createElement("img");

    image.classList.add("pokePic");
    image.src = pokemon.sprites.front_default;
    image.alt = pokemon.name;

    imgContainer.appendChild(image);

    card.appendChild(infoBox);
    card.appendChild(imgContainer);   

    return card;
}

/*
fetch version
document.addEventListener("DOMContentLoaded", () => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=1350")

        .then((response) => response.json())

        .then((data) => {
            const pokeGrid = document.getElementById("pokeGrid");
            data.results.forEach((pokemon) => {
                fetch(pokemon.url)
                    .then((response) => response.json())
                    .then((pokemonData) => {
                        const pokeCard = createPokeCard(pokemonData);
                        pokeGrid.appendChild(pokeCard);
                    });
            })
        })
        
        .catch((error) => {
            console.error("Error fetching Pokémon data:", error)
        });
});


AXIOS VERSION
document.addEventListener("DOMContentLoaded", () => {
    axios.get("https://pokeapi.co/api/v2/pokemon", { params: {limit: 1350}})
    .then((response) => {
        const pokeGrid = document.getElementById("pokeGrid");
        const {data} = response;

        data.results.forEach((pokemon) => {
            fetch(pokemon.url)
                .then((response) => response.json())
                .then((pokemonData) => {
                    const pokeCard = createPokeCard(pokemonData);
                    pokeGrid.appendChild(pokeCard);
                });
        })
    })
        
    .catch((error) => {
        console.error("Error fetching Pokémon data:", error)
    });
}); */

const loadPokemon = async () => {
    try {
        const response = await axios.get("https://pokeapi.co/api/v2/pokemon", { params: {limit: 1350}});
        const pokemons = response.data.results;

        pokeGrid.innerHTML = '';

        for (const pokemon of pokemons) {
            const pokemonResponse = await axios.get(pokemon.url);        
            const pokeCard = createPokeCard(pokemonResponse.data);
            pokeGrid.appendChild(pokeCard);
        }

    } catch (error) {
        console.error("Error fetching Pokémon data:", error);
    }

}
document.addEventListener("DOMContentLoaded", loadPokemon);

const searchPokemon = async () => {
    const pokeSearch = document.getElementById("pokeSearch").value.toLowerCase();
    if (pokeSearch) { 
        try {
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokeSearch}`);
            const pokeCard = createPokeCard(response.data);
            pokeGrid.innerHTML = '';
            pokeGrid.appendChild(pokeCard);
        } catch (error) {
            console.error("Error fetching Pokémon data:", error);
            pokeGrid.innerHTML = '<p class="error-message">Busqueda no encontrada. Por favor, inténtalo de nuevo.</p>';
        }
    }

}

document.getElementById("pokeSearch").addEventListener('click', searchPokemon);
document.getElementById("pokeSearch").addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchPokemon();
    }
});
