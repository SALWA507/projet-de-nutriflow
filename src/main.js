import { getRecipes } from "./api.js";
const app =document.getElementById("app");
const loader = document.getElementById("loader");
function displayRecipes(recipes){
    app.innerHTML="";
    recipes.forEach((recipe, index) => {
  const card = document.createElement("div");

  card.classList.add("card");

  if (index % 2 === 0) {
    card.classList.add("green");
  } else {
    card.classList.add("yellow");
  }
  const calories = recipe.caloriesPerServing;
        let badgeColor="";
        if( recipe.caloriesPerServing< 400 ){
          badgeColor ="vert"
          }
        else if (recipe.caloriesPerServing <= 800){
          badgeColor ="orange";
          }
        else { 
          badgColor="rouge";
        }
        card.classList.add("card");

card.innerHTML = `
    <div class="card-text">
      <h3>${recipe.name}</h3>
      <p> ${recipe.prepTimeMinutes} min</p>
        <span class="calorie-text">
        ${recipe.caloriesPerServing} kcal
      </span>
    </div>

    <img src="${recipe.image}" alt="${recipe.name}">
    
  `;

  app.appendChild(card);
});
}
 
async function init() {

  loader.style.display = "block";  

  const recipes = await getRecipes(); 
  await new Promise(resolve => setTimeout(resolve, 2000));

  loader.style.display = "none";   

  displayRecipes(recipes);         
}
init();   


    

