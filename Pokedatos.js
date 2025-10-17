const imgElement =  document.getElementById("PokemonSprite");

const bgTipos = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#825ae7ff',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD'
}

async function Encontra() {

    try {
        
        const PokemonName = document.getElementById("PokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${PokemonName}`);

        if(!response.ok){
            throw new Error("NO SE ENCONTRO");
        }

        const data = await response.json();
        console.log(data);

        document.getElementById("nombre").textContent = `${PokemonName}`;
        const PokemonID = data.id;
        const PokeID = document.getElementById("PokemonID");
        PokeID.textContent = `ID: ${PokemonID}`;
        const Peso = data.weight;
        const weigh = document.getElementById("Peso");
        weigh.textContent = `Peso: ${Peso}` ;

        const PokeType = data.types[0]?.type.name;
        const segtype = data.types[1]?.type.name;
        const PokeTipo = document.getElementById("PokeType");
        const container = document.getElementById("container")
        if (segtype == null){
            PokeTipo.textContent = `Tipo de pokemon: ${PokeType}` 
            container.style.backgroundColor = bgTipos[PokeType]
            container.style.backgroundImage = '';
        }
        else {
            PokeTipo.textContent = `Tipo de pokemon: ${PokeType} ${segtype}` 
            container.style.backgroundImage = segtype && bgTipos[segtype]
            ? `linear-gradient(to right, ${bgTipos[PokeType]}, ${bgTipos[segtype]})`: bgTipos[PokeType]; 
            
        }
        console.log(PokeType)
        /* PokeTipo.textContent = `Tipo de pokemon: ${PokeType} ${data.types[1] ? ' ' + data.types[1].type.name : ''}`; */
        
        
        const checkbox = document.getElementById("PokeFases");
        if (checkbox.checked) {
            console.log("IT WORKS")
            PokemonSprite.src = data.sprites.front_shiny;
        } else {
            PokemonSprite.src = data.sprites.front_default;
        }
        

        /* Utilizar toggle para cambiar entre forma shiny y default */
        
    } catch (error) {
        console.error(error);

    }
    
    
    
}




    