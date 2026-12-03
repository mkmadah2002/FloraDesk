
const afficherCard = (plants)=>{
    const cardContner = document.getElementById("cardContner");
    cardContner.innerHTML=""
    if (plants.length>0) {
      plants.forEach(plant => {
      cardContner.appendChild(card(plant,plant.quantity<=5))      
    })
    }else{
      cardContner.appendChild(empty())
    }

}

const empty = ()=>{
      const emptyCard = document.createElement("div")
      emptyCard.className = "flex justify-center text-2xl items-center col-span-3 rounded-2xl bg-white h-84 "
      const div = document.createElement("div")
      div.textContent="no data found"


      emptyCard.appendChild(div)
      return emptyCard
}

const card = ({id,image,name,scientificName,price,category,quantity},isdone)=>{
    const article = document.createElement("article");
          article.className = "relative border border-gray-400 rounded-2xl bg-white";
          article.setAttribute("data-id",id)
          //imd card
    const cardImg = document.createElement("div");
          cardImg.className="h-50"
          const img = document.createElement("img")
                img.className = "w-full h-full rounded-t-2xl "
                img.src = image;
          cardImg.appendChild(img)
    const span = document.createElement("span");
    span.textContent = "Stock critique";
    span.className=" absolute top-4 right-2 text-white px-4 py-2 bg-red-500 rounded-2xl "
          
          

    const cardBody = document.createElement("div");
    cardBody.className = "p-4";
         const plantName = document.createElement("p");
               plantName.textContent = `name : ${name}`;
         const plantSinNma = document.createElement("p");
               plantSinNma.textContent = `scientificName : ${scientificName}`;

         const plantPrice = document.createElement("p");
               plantPrice.textContent = `prix : ${price} Dh`;
         const plantCat = document.createElement("p");
               plantCat.textContent = `category : ${category}`;
         const plantQuantity = document.createElement("p");
               plantQuantity.textContent = `Quantity : ${quantity}`;
    cardBody.append(plantName,plantSinNma,plantPrice,plantCat,plantQuantity);          
   
   
    const cardBtns= document.createElement("div");
    cardBtns.className="p-4 flex justify-around";
         const supBtn = document.createElement("button")
         supBtn.className="hover:text-red-500"
         supBtn.textContent = "supprimer";
         supBtn.id ="supprimer";


         const modBtn = document.createElement("button")
         modBtn.className="hover:text-yellow-500"
         modBtn.textContent = "modifier";
         modBtn.id ="modifier";
    cardBtns.append(modBtn,supBtn)

    if (isdone) {
      article.append(span,cardImg,cardBody,cardBtns)  
    }else{
      article.append(cardImg,cardBody,cardBtns)
    }

    return article;

}


export default afficherCard