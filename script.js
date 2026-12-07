const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const hamburger = document.querySelector("#hamburger");
const options = document.querySelector("#options");

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim() // for removing extra space we added trim

    if (!query) {
        return
    }
    console.log(query)
    searchMovies(query)
})

async function searchMovies(movieName) {

    movieHub.innerHTML = `<div class="col-span-full flex justify-center py-20"><div class="loader"></div></div>`
    let response = await fetch(`https://www.omdbapi.com/?apikey=1b645df8&s=${encodeURIComponent(movieName)}`)
    let data = await response.json()

    console.log(data);

    if (data.Response === "True") {
        displayMovies(data.Search)
    } else {
        movieHub.innerHTML = `<p class="col-span-full text-center text-zinc-400 py-16 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20 animate-fade-up">${data.Error}</p>`
    }
}


function displayMovies(movies) {

    movieHub.innerHTML = ""

    movies.forEach((movie, index) => {
        const div = document.createElement("div")

        div.dataset.imdbID = movie.imdbID
        div.setAttribute("class", "movie-card group flex flex-col rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-600 overflow-hidden cursor-pointer animate-fade-up")
        div.style.animationDelay = `${Math.min(index * 45, 360)}ms`

        div.innerHTML = `
      <div class="aspect-[2/3] w-full bg-zinc-900 overflow-hidden relative">
        <img
          src="${movie.Poster}"
          alt="${movie.Title}"
          loading="lazy"
          class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 450%22><rect width=%22300%22 height=%22450%22 fill=%22%2318181b%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%2352525b%22 font-family=%22sans-serif%22 font-size=%2216%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>No Poster</text></svg>';"
        />
      </div>

      <div class="p-3 flex flex-col justify-between flex-grow gap-1.5">
        <p class="text-sm font-semibold text-zinc-100 group-hover:text-white line-clamp-1 leading-snug">${movie.Title}</p>
        <div class="flex items-center justify-between text-xs font-mono-meta text-zinc-500">
          <p>${movie.Year}</p>
          <span class="px-1.5 py-0.5 text-[10px] uppercase rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/60">${movie.Type || "movie"}</span>
        </div>
      </div>`

        movieHub.append(div)
    });

}


movieHub.addEventListener("click", (e) => {
    e.stopPropagation();

    const movieCard = e.target.closest(".movie-card")
    if (!movieCard) return;

    const imdbID = movieCard.dataset.imdbID
    console.log(imdbID);

    location.href = `movie-details.html?id=${imdbID}` // for making this page redirect to movie-details.html

})

let data = [
    {
        "Title": "Tell Me What You Want",
        "Year": "2025",
        "imdbID": "tt31723358",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNWE0OTZkMjItNTU5MS00ZGRjLThkOTEtMjdjZGJjZjUxOTVkXkEyXkFqcGc@._V1_QL75_UY562_CR21,0,380,562_.jpg"
    },
    {
        "Title": "Just Tell Me What You Want",
        "Year": "1980",
        "imdbID": "tt0080975",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjcxNzk0Y2UtOTk0Ny00NTE1LTk0NDAtMDg4MTI4ZDI4NTQwXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want, Really",
        "Year": "2023",
        "imdbID": "tt23777188",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjIyZmFmN2ItMjVjNy00MDJjLThkNDYtMzQxY2FlMzE4ZDQ3XkEyXkFqcGdeQXVyMjMyNjExODg@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2026–",
        "imdbID": "tt39375744",
        "Type": "series",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTU2MTllZmItOTVlZC00NDc0LWE3MjItNTBkNDdmMTEyN2JhXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tevin Campbell: Tell Me What You Want Me to Do, Version 2",
        "Year": "1992",
        "imdbID": "tt8694046",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZTRiYzRhNGQtZTRlOC00Y2JhLWJkOGYtNDc1ZDU1ZmMxMzczXkEyXkFqcGdeQXVyOTc5MDI5NjE@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2024",
        "imdbID": "tt33040390",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYTlhNzkwODctNzcwZi00ZGQwLTlkOGMtMGUwYTMxMDg2MmY3XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2024",
        "imdbID": "tt39094444",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNGI4MDJhYjgtYTBjYi00Yzg4LTg2YTQtN2I0ZTA5MjhiOWJlXkEyXkFqcGc@._V1_SX300.jpg"
    }
]
displayMovies(data) // for rendering some  movies on page load 



hamburger.addEventListener("click", (e) => {
    e.stopPropagation();

    options.classList.toggle("hidden")
    options.classList.toggle("flex")

})
