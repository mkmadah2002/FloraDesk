import afficherCard from "./js/afficherCard";
import addClickListenerForAdding from "./js/ajuterplant";
import addClickLsnerfordell from "./js/deleat";
import { addonChangeliforcat } from "./js/filterbycat";
import getData from "./js/httprequst/getData"
import addClickListenerFormodification from "./js/modification";
import { addKeydownL } from "./js/reserchplant";
import { addonChangeliforsort } from "./js/sortplants";
import statistics from "./js/statistics";
import {  addonChangelis, fillselectWithCitis,} from "./js/weather";

const main = async()=>{
const plants = await getData()
afficherCard(plants)
addClickLsnerfordell(plants)
addClickListenerForAdding(plants)
addClickListenerFormodification(plants)
statistics(plants)
fillselectWithCitis()
addonChangelis()
addKeydownL(plants)
addonChangeliforcat(plants)
addonChangeliforsort(plants)
}
main()