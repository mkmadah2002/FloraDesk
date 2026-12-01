import afficherCard from "./js/afficherCard";
import addClickL from "./js/deleat";
import getData from "./js/httprequst/getData"


const main = async()=>{
const plants = await getData()
afficherCard(plants)
addClickL(plants)
}
main()