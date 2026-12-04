import afficherCard from "./afficherCard"
import { formValid } from "./ajuterplant"
import setLocal from "./setLocal"
import statistics from "./statistics"


const showmodform = (e,plants)=>{
    if(e.target.id ==="modifier"){
        const formod = document.getElementById("formod")
        formod.classList.remove("hidden")
        const plantId = e.target.closest("[data-id]").dataset.id
        const plant = plants.find((plant)=> plant.id === plantId )
        fillform(plant)
        }
}

const hidemodeform = ()=>{
    const formdajute = document.getElementById("formod")
    formdajute.classList.add("hidden")
}

const fillform=({id,name,scientificName,price,category,quantity,watering,exposition})=>{
     const form = document.forms["formod"];
     form.setAttribute('data-id',id);
     form.name.value = name;
     form.scientificName.value=scientificName;
     form.prix.value=price;
     form.category.value=category;
     form.quantity.value=quantity;
     form.watering.value=watering;
     form.exposition.value=exposition;
}

const modifierplant = (e,plants,form)=>{
    e.preventDefault()
    if(formValid(form)){
        const modplant = plants.find((plant)=> plant.id === form.dataset.id )
    modplant.name = form.name.value;
    modplant.scientificName = form.scientificName.value
    modplant.price = Number(form.prix.value);
    modplant.category = form.category.value;
    modplant.quantity = Number(form.quantity.value);
    modplant.watering = form.watering.value;
    modplant.exposition = form.exposition.value;
    hidemodeform()
    afficherCard(plants)
    statistics(plants)
    setLocal.setLocaldata(plants)
    }
}





const addClickListenerFormodification = (plants)=>{
    const cardContaner = document.getElementById("cardContner")
    const removemodForm = document.getElementById("removemodForm")
    const form = document.forms["formod"]
    removemodForm.addEventListener("click",hidemodeform)
    cardContaner.addEventListener("click",(e)=>showmodform(e,plants))
    form.addEventListener("submit",(e)=>modifierplant(e,plants,form))
}

export default addClickListenerFormodification;