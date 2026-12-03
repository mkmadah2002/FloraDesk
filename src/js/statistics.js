const statistics = (plants)=>{
    const spinner = document.querySelectorAll(".spinner")
    spinner.forEach((sp)=> sp.classList.add("hidden"))
    const totalderéf = document.getElementById("totalderéf")
    totalderéf.textContent = plants.filter((plant)=>plant.quantity!=0).length
    const Quantitéglobale = document.getElementById("Quantitéglobale")
    Quantitéglobale.textContent = plants.reduce((acc,plant)=> acc+ plant.quantity, 0) + " plant"
    const totalelinventaire = document.getElementById("totalelinventaire")
    totalelinventaire.textContent = plants.filter((plant)=>plant.quantity!=0).reduce((acc,plant)=> acc+ (plant.quantity*plant.price), 0) +" DH"
}
export default statistics