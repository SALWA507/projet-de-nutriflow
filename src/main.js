import { getRecipes } from "./api.js";
const app =document.getElementById("app");
function displayRecipes(recipes){
    app.innerHTML="";
    recipes.forEach(recipe =>{
        const card =document.createElement("div");
        card.classList.add("card");
        let badgeColor="";
        let badgeText =recipe.caloriesPerServing + "kcal";
        if( recipe.caloriesPerServing< 400 ){
          badgeColor ="green"
          }
        else if (recipe.caloriesPerServing <= 800){
          badgeColor ="orange";
          }
        else { 
          badgColor="red";
        }
        card.innerHTML =`
          <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
      <p> ${recipe.prepTimeMinutes} min</p>
    `;
 app.appendChild(card);
  });
}
   async function init() {
  const recipes = await getRecipes();
  displayRecipes(recipes);
}

init();     
        
    

