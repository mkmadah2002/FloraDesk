import getData from "./httprequst/getData"
export default class setLocal {
     static localData = localStorage.getItem("data")
     static setLocaldata(data){
         localStorage.setItem("data",
            JSON.stringify(data)
         )
     }

     static async getLocalData(){
        if (this.localData) {
            return JSON.parse(this.localData)
        }else{
            const data = await getData()
            this.setLocaldata(data)
            return data
            
        }
     }

}