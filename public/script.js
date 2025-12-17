document.getElementById('get-recipe').addEventListener('click', () => {
    const mood = document.getElementById('mood').value;

    fetch(`/api/recipe?mood=${mood}`)
        .then(response => response.json())
        .then(data => {
            const recipeElement = document.getElementById('recipe');
            recipeElement.textContent = data.recipe;

            document.getElementById('new-recipe').classList.remove('hidden');
        })
        .catch(error => {
            document.getElementById('recipe').textContent = 'No recipes found!';
        });
});

document.getElementById('new-recipe').addEventListener('click', () => {
    document.getElementById('get-recipe').click();
});