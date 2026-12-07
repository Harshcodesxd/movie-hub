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

let data =[
    {
        "Title": "The Raid: Redemption",
        "Year": "2012",
        "imdbID": "tt1899353",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOGUxM2Q0MzItZDRmYy00ZWY1LWFiNzctNmY3Njg2ODJjZWNmXkEyXkFqcGc@._V1_QL75_UY562_CR1,0,380,562_.jpg"
    },
    {
        "Title": "The Raid 2",
        "Year": "2014",
        "imdbID": "tt2265171",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMDMyNTMzZmYtNDIxYi00YTNkLWE2ZTMtM2M4ZGQwYTFjZTEyXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg"
    },
    {
        "Title": "Raid 2",
        "Year": "2025",
        "imdbID": "tt28089700",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOTI4YWMzOGYtODkzYS00NTEyLWFmMzYtMzJkOGZmOWZlNThhXkEyXkFqcGc@._V1_QL75_UY562_CR5,0,380,562_.jpg"
    },
    {
        "Title": "The Great Raid",
        "Year": "2005",
        "imdbID": "tt0326905",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjExMTEzODI3Nl5BMl5BanBnXkFtZTcwNjA1NzAzMQ@@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
        "Title": "Raid",
        "Year": "2018",
        "imdbID": "tt7363076",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZDcwMWZiYjgtYWE5Zi00NDk0LTkyMDctYzgzMzA4YTZlZjBlXkEyXkFqcGc@._V1_QL75_UY562_CR5,0,380,562_.jpg"
    },
    {
        "Title": "Ulzana's Raid",
        "Year": "1972",
        "imdbID": "tt0069436",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMmZiNDM0OTYtODU1OS00MjRmLWI3NWYtOGRiMTc4YWEyZmY0XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "R.A.I.D. Special Unit",
        "Year": "2020",
        "imdbID": "tt5736696",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMGI5ZDJhN2YtM2ZiYy00MDQ1LWFiY2UtMmJkZjQ0YzdkMzZhXkEyXkFqcGc@._V1_QL75_UY562_CR17,0,380,562_.jpg"
    },
    {
        "Title": "Raid on Entebbe",
        "Year": "1976",
        "imdbID": "tt0076594",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYjA3NWIxMWItZTQxNS00ZGU1LTk4ODgtYjgyMDg1YzhhMjA3XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Raid on Rommel",
        "Year": "1971",
        "imdbID": "tt0067650",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZjQxOTM3NDItODlhYS00YjA0LWFlODAtODVlNDk5NTBkNDU1XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "The Great Northfield Minnesota Raid",
        "Year": "1972",
        "imdbID": "tt0068661",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNDBlOTZhMzItOTYyNi00M2QzLWFmMzQtYzFiODExOGUzZTdmXkEyXkFqcGc@._V1_SX300.jpg"
    }
]
displayMovies(data) // for rendering some  movies on page load 



hamburger.addEventListener("click", (e) => {
    e.stopPropagation();

    options.classList.toggle("hidden")
    options.classList.toggle("flex")

})
