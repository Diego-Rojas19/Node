function mostrarEnPantalla(pokemon) {
  const lista = document.getElementById('pokemon-list');

  pokemon.forEach(async (p) => {
    const id = p.url.split('/').filter(Boolean).pop();

    const item = document.createElement('li');
    item.textContent = p.name;
    lista.appendChild(item);

    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${image}" alt="${p.name}" loading="lazy">
      <h3>${p.name}</h3>
    `;

    try {
      const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const ability = await respuesta.json();

      const abilitiesList = document.createElement('ul');

      ability.abilities.forEach(a => {
        const abilityItem = document.createElement('li');
        abilityItem.textContent = a.ability.name;
        abilitiesList.appendChild(abilityItem);
      });

      card.appendChild(abilitiesList);
      lista.appendChild(card);

    } catch (error) {
      console.error("Error al obtener habilidades:", error);
    }
  });
}