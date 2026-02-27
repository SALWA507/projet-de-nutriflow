export async function getRecipes() {
    try {
        const response = await fetch('https://dummyjson.com/recipes');
        const data = await response.json();
        console.log(data);
        return data.recipes;
    }
    catch (error) {
        console.error(error);
    }
   
}
