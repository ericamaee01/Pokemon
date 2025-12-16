 // Get the container where Pokémon cards will be displayed
let display = document.getElementById('pokedex-container');

// Fetch the Pokémon data from index.json
fetch('index.json')
  .then(rawJson => rawJson.json()) // Convert raw JSON to JavaScript object
  .then(pokedex => {
    let cards = ''; // Store all the generated Pokémon cards
    
    // Loop through each Pokémon in the JSON
    pokedex.forEach(pokemon => {
      let id = pokemon.id;                
      let name = pokemon.name.english;     
      let image = pokemon.image.hires;    
      let types = pokemon.type;            
      let typesForCard = '';               

      // Loop through types and create styled <h5> tags
      types.forEach(type => {
        typesForCard += `<h5 class="type-${type.toLowerCase()}">${type}</h5>`;
      });

      // Create one Pokémon card with image, ID, name, and types
      cards += `
        <div class="pokemon-card">
          <img src="${image}" alt="${name}" />
          <h6>#${id}</h6>
          <h2>${name}</h2>
          <div class="types-box">
            ${typesForCard}
          </div>
        </div>
      `;
    });

    // Insert all cards into the container in the HTML
    display.innerHTML = cards;
  })
  // If something goes wrong, show the error in console
  .catch(error => console.error('Error loading Pokémon data:', error));


   