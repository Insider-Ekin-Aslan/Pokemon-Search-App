const $section = document.querySelector("section");
const $input = document.querySelector("#search-input");
const $button = document.querySelector("#search-button");

const $name = document.querySelector("#creature-name");
const $id = document.querySelector("#creature-id");
const $weight = document.querySelector("#weight");
const $height = document.querySelector("#height");
const $types = document.querySelector("#types");
const $special = document.querySelector("#special");
const $hp = document.querySelector("#hp");
const $attack = document.querySelector("#attack");
const $defense = document.querySelector("#defense");
const $specialAttack = document.querySelector("#special-attack");
const $specialDefense = document.querySelector("#special-defense");
const $speed = document.querySelector("#speed");

const getStat = (stats, name) => {
  return stats.filter((stat) => stat?.name === name)?.[0]?.base_stat;
};

const setPokemon = ({ name, id, weight, height, types, special, stats }) => {
  $name.textContent = name;
  $id.textContent = `#${id}`;
  $weight.textContent = `Weight: ${weight}`;
  $height.textContent = `Height: ${height}`;
  $types.innerHTML = types.reduce(
    (string, type) => string + `<span>${type.name}</span>`,
    "",
  );
  $special.innerHTML = `<p>${special.name}</p><p>${special.description}</p>`;
  $hp.textContent = getStat(stats, "hp");
  $attack.textContent = getStat(stats, "attack");
  $defense.textContent = getStat(stats, "defense");
  $specialAttack.textContent = getStat(stats, "special-attack");
  $specialDefense.textContent = getStat(stats, "special-defense");
  $speed.textContent = getStat(stats, "speed");
};

const clearSection = () => {
  [
    $name,
    $id,
    $weight,
    $height,
    $types,
    $special,
    $hp,
    $attack,
    $defense,
    $specialAttack,
    $specialDefense,
    $speed,
  ].map((element) => (element.innerHTML = ""));

  $input.value = "";
};

$input.addEventListener("input", () => {
  $section.classList.remove("move");
  void $section.offsetWidth;
  $section.classList.add("move");
});

$button.addEventListener("click", () =>
  fetch(
    `https://rpg-creature-api.freecodecamp.rocks/api/creature/${$input.value}`,
  )
    .then((response) => response.json())
    .then((pokemon) => {
      $input.value = "";
      setPokemon(pokemon);
    })
    .catch(() => {
      clearSection();
      setTimeout(() => alert("Pokémon not found."), 10);
    }),
);
