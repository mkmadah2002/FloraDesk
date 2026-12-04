import afficherCard from "./afficherCard"

const search =(e,plants)=>{
    if (e.target.value.toUpperCase().trim()) {
        const filterdplants = plants.filter((plant)=>plant.name.toUpperCase().includes(e.target.value.toUpperCase()))
        afficherCard(filterdplants)
    }else{
        afficherCard(plants)
    }

}

const addKeydownL = (plants)=>{
 const searchinput = document.getElementById("search")
 searchinput.addEventListener("keyup",(e)=>search(e,plants))
}

export {addKeydownL}