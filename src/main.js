import afficherCard from "./js/afficherCard";
import addClickListenerForAdding from "./js/ajuterplant";
import addClickLsnerfordell from "./js/deleat";
import getData from "./js/httprequst/getData"


const main = async()=>{
const plants = await getData()
afficherCard(plants)
addClickLsnerfordell(plants)
addClickListenerForAdding(plants)
}
main()