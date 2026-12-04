import afficherCard from "./afficherCard";
import setLocal from "./setLocal";
import statistics from "./statistics";
const showDeleat = (e)=>{
    if(e.target.id ==="supprimer"){
        const id = e.target.closest('[data-id]').dataset.id
        const modalsuppression = document.getElementById("modalsuppression");
        modalsuppression.classList.remove("hidden")
        modalsuppression.setAttribute("data-id",id)
        
    }    
}

const hideDeleat = ()=>{
    
    const modalsuppression = document.getElementById("modalsuppression");
    modalsuppression.setAttribute("data-id","")
    modalsuppression.classList.add("hidden")
}

const deletePlant =(e,plants)=>{
    const id = e.target.closest("[data-id]").dataset.id
    plants.splice(plants.findIndex((plant)=>plant.id ===id),1);
    afficherCard(plants)
    statistics(plants)
    setLocal.setLocaldata(plants)
    hideDeleat()
    
}

const addClickLsnerfordell = (plants)=>{

    const cardContner = document.getElementById("cardContner")
    const cancleBtn = document.getElementById("canclebtn")
    const confirmer = document.getElementById("confirmer")
    cardContner.addEventListener('click',showDeleat)
    cancleBtn.addEventListener('click',hideDeleat)
    confirmer.addEventListener('click',(e)=> deletePlant(e,plants))
}

export default addClickLsnerfordell