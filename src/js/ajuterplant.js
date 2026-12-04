
import afficherCard from "./afficherCard"
import setLocal from "./setLocal"
import statistics from "./statistics"

const ajuterPlant = (e,form,plants)=>{
    e.preventDefault()
    if (formValid(form)) {
        const newplant =plant(
            `plt-${crypto.randomUUID()}`,
            form.name.value,
            form.scientificName.value,
            form.category.value,
            form.exposition.value,
            form.watering.value,
            Number(form.quantity.value),
            Number(form.prix.value),
            "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
        )
        plants.push(newplant)
        afficherCard(plants)
        setLocal.setLocaldata(plants)
        statistics(plants)
        hideAjuterform()
        
    }
}

const plant = (id,name,scientificName,category,exposition,watering,quantity,price,image)=>{
    return{
      id:id,
      name:name,
      scientificName:scientificName,
      category:category,
      exposition:exposition,
      watering:watering,
      quantity:quantity,
      price:price,
      image:image
    }
}

const showAjuterform = ()=>{
const formdajute = document.getElementById("formdajute")
formdajute.classList.remove("hidden")
}
const hideAjuterform = ()=>{
    const formdajute = document.getElementById("formdajute")
    formdajute.classList.add("hidden")
}
 
const  addClickListenerForAdding=(plants)=>{
    const ajuterbtn = document.getElementById("ajuter")
    const removeForm = document.getElementById("removeForm")
    const form = document.forms["formdajute"]
    ajuterbtn.addEventListener("click",showAjuterform)
    removeForm.addEventListener("click",hideAjuterform)
    form.addEventListener("submit", (e)=> ajuterPlant(e,form,plants))
}

const formValid = (form) => {
    let isvalid = true
    const quantityrg = /^(?:0|[1-9]\d*)$/
    const prixrg = /^[1-9]\d*$/
    const category = /Plante ornementale|Succulente|Arbre fruitier|Plante d'intérieur|Aromatique/ 
    const exposition = /Plein soleil|Lumière indirecte|Mi-ombre|Ombre/
    const watering = /Fréquent|Modéré|Faible/

    if (form.name.value.trim() == "" || form.name.value.trim().length < 5 ) {
        form.name.nextElementSibling.textContent = "Name is not valid"
        isvalid = false
    }
    if (form.scientificName.value.trim() == "" || form.scientificName.value.trim().length < 5 ) {
        form.scientificName.nextElementSibling.textContent = "Scientific Name not valid"
        isvalid = false
    }
    if (!prixrg.test(form.prix.value.trim())) {
        form.prix.nextElementSibling.textContent = "prix is not valid"
        isvalid = false
    }
    if (!quantityrg.test(form.quantity.value.trim())) {
        form.quantity.nextElementSibling.textContent = "quantity is not valid"
        
    }
    if (!category.test(form.category.value.trim())) {
        form.category.nextElementSibling.textContent = "category is not valid"
        
    }
    if (!exposition.test(form.exposition.value.trim())) {
        form.exposition.nextElementSibling.textContent = "exposition is not valid"
        
    }
    if (!watering.test(form.watering.value.trim())) {
        form.watering.nextElementSibling.textContent = "watering is not valid"        
    }
    return isvalid
}
export {formValid}
export default addClickListenerForAdding;