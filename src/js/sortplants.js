import afficherCard from "./afficherCard"

const sortPlants = (e,plants)=>{
    const sortedPlants = [...plants]
    if (e.target.value=="A - Z") {
        afficherCard(sortedPlants.sort((a,z)=>a.name.localeCompare(z.name)))
    }
    if(e.target.value=="Z - A"){
        afficherCard(sortedPlants.sort((a,z)=>z.name.localeCompare(a.name)))

    }
    if (e.target.value=="par prix croissant") {
        afficherCard(sortedPlants.sort((a,z)=>a.price - z.price))
    }
    if (e.target.value=="par prix décroissant") {
        afficherCard(sortedPlants.sort((a,z)=>z.price - a.price))
    }
    if (e.target.value=="quantité") {
        afficherCard(sortedPlants.sort((a,z)=>z.quantity - a.quantity))
    }
    if(e.target.value==""){
        afficherCard(plants)
    }
}

const addonChangeliforsort = (plants)=>{
    const tri = document.getElementById("tri")
    tri.addEventListener("change",(e)=>sortPlants(e,plants))
}

export {addonChangeliforsort}