
//sets the base -- information
async function setBasicInfo(pokemon, id) {
    let name = pokemon.name;
    document.getElementById("name").innerHTML =
        name.charAt(0).toUpperCase() + name.slice(1);

    var imgID = id < 10 ? "00" + id : id < 100 ? "0" + id : id;
    document.getElementById("num").innerHTML = "#" + imgID;
    var img = new Image();
    img.src = "https://www.serebii.net/pokemon/art/" + imgID + ".png";
    img.onload = () =>{
        document.getElementById("images").src = img.src;
    };
    img.onerror = () =>{
        console.error('Failed to load');
    }
        
}
//sets the types in pokedex
const setTypes = async(pokemon)=> {
    let c = await getColors('./colors.json');
    var types = pokemon.types[0].type.name;
    document.getElementById("types").innerHTML = types;
    document.getElementById("types").style.backgroundColor = c.colors[types].pokemon;
    document.getElementById("types").style.border = c.colors[types].pokemon;

    if (pokemon.types && pokemon.types.length > 1) {
        var type2 = pokemon.types[1].type.name;
        document.getElementById("type2").style.display = "block";
        document.getElementById("type2").innerHTML = type2;
        document.getElementById("type2").style.backgroundColor = c.colors[type2].pokemon;
        document.getElementById("type2").style.border = c.colors[type2].pokemon;
    } else {
        document.getElementById("type2").style.display = "none";
    }
     document.getElementById("container").style.backgroundColor = c.colors[types].body;
}
//sets the aboput details in pokedex
const setAbout = async (pokemon) => {
    var species = pokemon.species.name;
    document.getElementById("species").innerHTML = species;

    var height = (((pokemon.height) / 10) * 3.28084).toFixed(0) + "'0" + Math.round((((pokemon.height) / 10) * 3.28084 % 1) * 12) + '"' + '(' + (pokemon.height) / 10 + " m" + ')';
    document.getElementById("height").innerHTML = height;

    var weight = (((pokemon.weight) / 10) * 2.20462).toFixed(1) + " lbs" + '(' + (pokemon.weight) / 10 + " kg" + ')';
    document.getElementById("weight").innerHTML = weight;

    if (pokemon.abilities && pokemon.abilities.length > 1) {
        var abilities = pokemon.abilities[0].ability.name + " , " + pokemon.abilities[1].ability.name;
        document.getElementById("abilities").innerHTML = abilities;
    } else {
        var abilities = pokemon.abilities[0].ability.name;
        document.getElementById("abilities").innerHTML = abilities;
    }
    var base_exp = pokemon.base_experience;
    document.getElementById("base_exp").innerHTML = base_exp;

    var speciejson = await getRES(pokemon.species.url);

    var capture_rate = speciejson.capture_rate;
    document.getElementById("capture_rate").innerHTML = capture_rate;
    var growth_rate = speciejson.growth_rate.name;
    document.getElementById("growth_rate").innerHTML = growth_rate;
    var habitat = speciejson.habitat.name;
    if (habitat == "null") { habitat = "None"; }
    else { document.getElementById("habitat").innerHTML = habitat; }
    var gender_rate = speciejson.gender_rate;
    document.getElementById("gender_rate").innerHTML = gender_rate;
    var base_happiness = speciejson.base_happiness;
    document.getElementById("base_happiness").innerHTML = base_happiness;
}
// sets stats to the pokedex
const setStats = (pokemon) =>{
    var hp = pokemon.stats[0].base_stat;
    document.getElementById("hp").innerHTML = hp;
    document.getElementById("stats-hp-bar").style.width = hp + "%";
    if (hp < 40) { document.getElementById("stats-hp-bar").style.backgroundColor = "#FF0000"; }
    else if (hp < 70) { document.getElementById("stats-hp-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-hp-bar").style.backgroundColor = "#00fa9a"; }

    var attack = pokemon.stats[1].base_stat;
    document.getElementById("attack").innerHTML = attack;
    document.getElementById("stats-attack-bar").style.width = attack + "%";
    if (attack < 40) { document.getElementById("stats-attack-bar").style.backgroundColor = "#FF0000"; }
    else if (attack < 70) { document.getElementById("stats-attack-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-attack-bar").style.backgroundColor = "#00fa9a"; }

    var defense = pokemon.stats[2].base_stat;
    document.getElementById("defense").innerHTML = defense;
    document.getElementById("stats-defense-bar").style.width = defense + "%";
    if (defense < 40) { document.getElementById("stats-defense-bar").style.backgroundColor = "#FF0000"; }
    else if (defense < 70) { document.getElementById("stats-defense-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-defense-bar").style.backgroundColor = "#00fa9a"; }

    var special_attack = pokemon.stats[3].base_stat;
    document.getElementById("special_attack").innerHTML = special_attack;
    document.getElementById("stats-spattack-bar").style.width = special_attack + "%";
    if (special_attack < 40) { document.getElementById("stats-spattack-bar").style.backgroundColor = "#FF0000"; }
    else if (special_attack < 70) { document.getElementById("stats-spattack-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-spattack-bar").style.backgroundColor = "#00fa9a"; }

    var special_defense = pokemon.stats[4].base_stat;
    document.getElementById("special_defense").innerHTML = special_defense;
    document.getElementById("stats-spdefense-bar").style.width = special_defense + "%";
    if (special_defense < 40) { document.getElementById("stats-spdefense-bar").style.backgroundColor = "#FF0000"; }
    else if (special_defense < 70) { document.getElementById("stats-spdefense-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-spdefense-bar").style.backgroundColor = "#00fa9a"; }

    var speed = pokemon.stats[5].base_stat;
    document.getElementById("speed").innerHTML = speed;
    document.getElementById("stats-speed-bar").style.width = speed + "%";
    if (speed < 40) { document.getElementById("stats-speed-bar").style.backgroundColor = "#FF0000"; }
    else if (speed < 70) { document.getElementById("stats-speed-bar").style.backgroundColor = "#FF7F00"; }
    else { document.getElementById("stats-speed-bar").style.backgroundColor = "#00fa9a"; }

    var total = hp + attack + defense + special_attack + special_defense + speed;
    document.getElementById("total").innerHTML = total;
}