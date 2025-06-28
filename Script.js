const api = "https://pokeapi.co/api/v2/pokemon/";

var id = 1, lastID;

let pokemon = {};//current pokemon :)

window.onload = async function () {
    lastID = await LastId();
    getInfo(1);
    toggleDivider('divider1');
    console.log(lastID);
}

async function LastId() {
    let res = await fetch(api);
    let data = await res.json();
    return data.count;
}
async function getInfo(num) {
    let url = api + num;
    let res = await fetch(url);
    pokemon = await res.json();
    printInfo();
}
//onload END :()
async function printInfo() {
    document.getElementById("search").value = id;
    setBasicInfo(pokemon, id);
    setTypes(pokemon);
    //about-details:)
    setAbout(pokemon);
    setStats(pokemon);

    //stats:)
    

    //evolutions:)

}

async function next() {
    if (id < (lastID - 277)) {
        id++;
        getInfo(id);
    }
}
async function prev() {
    if (id > 1) {
        id--;
        getInfo(id);
    }
}
function searchn() {
    let n = document.getElementById("search").value;
    id = n;
    getInfo(id);
}

//styling
function toggleDivider(dividerId) {
    const dividers = ["divider1", "divider2", "divider3", "divider4"];
    const sections = ["about", "stats", "evolutions", "moves"];

    const divider = document.getElementById(dividerId);

    if (!divider) {
        console.error("Element with id '" + dividerId + "' not found.");
        return;
    }

    dividers.forEach((divId, index) => {
        const currentDivider = document.getElementById(divId);
        const currentSection = document.getElementById(sections[index]);

        const isCurrent = divId === dividerId;

        currentDivider.style.display = isCurrent ? "block" : "none";
        currentSection.style.color = isCurrent ? "black" : "#a0a0a0";

        const detailsElement = document.getElementById(`${sections[index]}-details`);
        detailsElement.style.display = isCurrent ? "block" : "none";
    });
}





























// function toggleDivider(dividerId) {
//     var divider = document.getElementById(dividerId);

//     if (divider) {
//         // Check if the element with the specified id exists
//         if (divider.style.display === "block") {
//             divider.style.display = "none";
//         } else {
//             if (dividerId == "divider1") {
//                 divider.style.display = "block";
//                 document.getElementById("divider2").style.display = "none";
//                 document.getElementById("divider3").style.display = "none";
//                 document.getElementById("divider4").style.display = "none";
//                 document.getElementById("about").style.color = "black";
//                 document.getElementById("stats").style.color = "#a0a0a0";
//                 document.getElementById("evolutions").style.color = "#a0a0a0";
//                 document.getElementById("moves").style.color = "#a0a0a0";
//                 document.getElementById("about-details").style.display = "block";
//                 document.getElementById("stats-details").style.display = "none";
//                 document.getElementById("evolutions-details").style.display = "none";
//                 document.getElementById("moves-details").style.display = "none";
//             } if (dividerId == "divider2") {
//                 document.getElementById("about").style.color = "#a0a0a0";
//                 document.getElementById("stats").style.color = "black";
//                 document.getElementById("evolutions").style.color = "#a0a0a0";
//                 document.getElementById("moves").style.color = "#a0a0a0";
//                 divider.style.display = "block";
//                 document.getElementById("divider1").style.display = "none";
//                 document.getElementById("divider3").style.display = "none";
//                 document.getElementById("divider4").style.display = "none";
//                 document.getElementById("about-details").style.display = "none";
//                 document.getElementById("stats-details").style.display = "block";
//                 document.getElementById("evolutions-details").style.display = "none";
//                 document.getElementById("moves-details").style.display = "none";
//             } if (dividerId == "divider3") {
//                 document.getElementById("about").style.color = "#a0a0a0";
//                 document.getElementById("stats").style.color = "#a0a0a0";
//                 document.getElementById("evolutions").style.color = "black";
//                 document.getElementById("moves").style.color = "#a0a0a0";
//                 divider.style.display = "block";
//                 document.getElementById("divider2").style.display = "none";
//                 document.getElementById("divider1").style.display = "none";
//                 document.getElementById("divider4").style.display = "none";
//                 document.getElementById("about-details").style.display = "none";
//                 document.getElementById("stats-details").style.display = "none";
//                 document.getElementById("evolutions-details").style.display = "block";
//                 document.getElementById("moves-details").style.display = "none";
//             } if (dividerId == "divider4") {
//                 document.getElementById("about").style.color = "#a0a0a0";
//                 document.getElementById("stats").style.color = "#a0a0a0";
//                 document.getElementById("evolutions").style.color = "#a0a0a0";
//                 document.getElementById("moves").style.color = "black";
//                 divider.style.display = "block";
//                 document.getElementById("divider2").style.display = "none";
//                 document.getElementById("divider3").style.display = "none";
//                 document.getElementById("divider1").style.display = "none";
//                 document.getElementById("about-details").style.display = "none";
//                 document.getElementById("stats-details").style.display = "none";
//                 document.getElementById("evolutions-details").style.display = "none";
//                 document.getElementById("moves-details").style.display = "block";
//             }
//         }
//     } else {
//         console.error("Element with id '" + dividerId + "' not found.");
//     }
// }