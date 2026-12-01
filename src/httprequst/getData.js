const getData = async () => {
   let res = await fetch('./plants.json');
   let data = await res.json();
   return data
}
export default getData;