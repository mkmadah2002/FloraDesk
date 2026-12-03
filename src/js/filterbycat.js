import afficherCard from "./afficherCard"

const filterbycat =(e,plants)=>{
    if(e.target.value){
        const filterd = plants.filter((plant)=> plant.category==e.target.value)
        afficherCard(filterd)
    }else{
        afficherCard(plants)
    }
}



const addonChangeliforcat = (plants)=>{
    const catigory = document.getElementById("catigory")
   catigory.addEventListener("change", (e)=> filterbycat(e,plants))
    
}

export {addonChangeliforcat}