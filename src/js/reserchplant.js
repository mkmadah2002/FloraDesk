import afficherCard from "./afficherCard"

const search =(e,plants)=>{
    if (e.target.value.toUpperCase()) {
        const filterdplants = plants.filter((plant)=>plant.name.toUpperCase().includes(e.target.value.toUpperCase()))
        afficherCard(filterdplants)
    }else{
        afficherCard(plants)
    }

}

const addKeydownL = (plants)=>{
 const searchinput = document.getElementById("search")
 searchinput.addEventListener("keydown",(e)=>search(e,plants))
}

export {addKeydownL}