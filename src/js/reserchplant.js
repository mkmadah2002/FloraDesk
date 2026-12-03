import afficherCard from "./afficherCard"

const search =(e,plants)=>{
    const filterdplants = plants.filter((plant)=>plant.name.toUpperCase().includes(e.target.value.toUpperCase()))
    afficherCard(filterdplants)


}

const addKeydownL = (plants)=>{
 const searchinput = document.getElementById("search")
 searchinput.addEventListener("keydown",(e)=>search(e,plants))
}

export {addKeydownL}