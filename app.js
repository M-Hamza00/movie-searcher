const API_KEY = "895bf455";

const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieList = document.getElementById("movieList");
const errorMsg = document.getElementById("errorMsg");
const movieModal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");
const movieDetails = document.getElementById("movieDetails");

searchBtn.addEventListener("click", () => {
    const query = movieInput.value.trim();
    if(query){
        fetchMovies(query);
    }
});

async function fetchMovies(query) {
    try{
        const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
        const data = await res.json();

        if(data.Response === "False"){
            showError("No Movie found!");
            return;
        }
        displayMovies(data.Search)
    }catch(err){
        showError("Something went wrong Try again!")
    }
}

function displayMovies(movies){
    errorMsg.classList.add("hidden");
    movieList.innerHTML  = "";

    movies.forEach(movie => {
        const div = document.createElement("div");
        div.className = "movie-card";
        div.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200'}" alt="${movie.Title}"/>
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
            <button onclick = "viewDetails('${movie.imdbID}')"><strong>View Details</strong></button>
        `;
        movieList.appendChild(div);
    });
}

async function viewDetails(id) {
    const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
    const data = await res.json();
    
    movieDetails.innerHTML = `
        <h2>${data.Title}</h2>
        <img src="${data.Poster !== "N/A" ? data.Poster : 'https://via.placeholder.com/200'}" alt="${data.Title}"/>`;

    movieDet.innerHTML = `
        <p><strong>Genre: </strong> ${data.Genre}</p>
        <p><strong>Rating: </strong>⭐ ${data.imdbRating}</p>
        <p><strong>Year:</strong> ${data.Year}</p>
        <p><strong>Director:</strong> ${data.Director}</p>
        <p><strong>Actors:</strong> ${data.Actors}</p>
        <p><strong>Runtime:</strong> ${data.Runtime}</p>
        <p><strong>Plot: </strong> ${data.Plot}</p>
        <div class="t"><a style="color: white;"href="https://www.youtube.com/results?search_query=${data.Title + ' trailer'}">
         🎬 Watch Trailer
        </a></div>
    `;
    movieModal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => {
    movieModal.classList.add("hidden");
});

function showError(message){
    errorMsg.textContent = message;
    errorMsg.classList.remove("hidden");
}