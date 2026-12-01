import afficherCard from "./afficherCard"

const ajuterPlant = (e,form,plants)=>{
    e.preventDefault()
    if (formValid()) {
        const newplant =plant(
            `plt-${crypto.randomUUID()}`,
            form.name.value,
            form.scientificName.value,
            form.category.value,
            form.exposition.value,
            form.watering.value,
            form.quantity.value,
            form.prix.value,
            "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
        )
        plants.push(newplant)
        afficherCard(plants)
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

const formValid = () => {
    let isvalid = true
    return isvalid
}
export {formValid}
export default addClickListenerForAdding;