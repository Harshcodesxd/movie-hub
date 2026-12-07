const movieDetail = document.querySelector("#movie-detail")
const hamburger = document.querySelector("#hamburger")
const options = document.querySelector("#options")
const params = new URLSearchParams(location.search)
const imdbID = params.get("id");


if (imdbID) {
    searchMovie(imdbID.trim())
}


async function searchMovie(imdbID) {

    let response = await fetch(`https://www.omdbapi.com/?apikey=1b645df8&i=${imdbID}&plot=full`);
    let data = await response.json();
    console.log(data);

    if (data.Response === "True") {
        displayMovie(data)
    } else {
        console.log(data.Error);
        movieDetail.innerHTML = `<p class="text-center text-zinc-400 py-16 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/20 animate-fade-up">${data.Error}</p>`
    }
}


function displayMovie(data) {
    document.title = `${data.Title} — MovieHub`;

    movieDetail.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-start">
      <div class="w-full max-w-[280px] mx-auto md:mx-0 md:sticky md:top-24 animate-fade-up">
        <div class="aspect-[2/3] w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800/90 shadow-lg">
          <img
            src="${data.Poster}"
            alt="${data.Title}"
            class="w-full h-full object-cover"
            onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 450%22><rect width=%22300%22 height=%22450%22 fill=%22%2318181b%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%2352525b%22 font-family=%22sans-serif%22 font-size=%2216%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>Poster Unavailable</text></svg>';"
          />
        </div>
      </div>

      <div class="space-y-6 animate-fade-up" style="animation-delay: 80ms">
        <div class="space-y-3">
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">${data.Title}</h2>
          <section class="flex flex-wrap items-center gap-2.5 font-mono-meta text-xs text-zinc-400">
            <p class="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">${data.Released}</p>
            <p class="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">${data.Rated}</p>
            <p class="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">${data.Runtime}</p>
            <p class="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">${data.Genre}</p>
            <p class="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">★ IMDb: ${data.imdbRating} / 10</p>
          </section>
        </div>

        <div class="pt-4 border-t border-zinc-800/80">
          <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-2">PLOT OVERVIEW</p>
          <p class="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">${data.Plot}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          <section class="pt-3 border-t border-zinc-800/80">
            <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-1">DIRECTOR</p>
            <p class="text-sm text-zinc-200 leading-relaxed">${data.Director}</p>
          </section>
          <section class="pt-3 border-t border-zinc-800/80">
            <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-1">WRITER</p>
            <p class="text-sm text-zinc-200 leading-relaxed">${data.Writer}</p>
          </section>
        </div>

        <div class="pt-3 border-t border-zinc-800/80">
          <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-1">ACTORS</p>
          <p class="text-sm text-zinc-200 leading-relaxed">${data.Actors}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          <section class="pt-3 border-t border-zinc-800/80">
            <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-1">LANGUAGE</p>
            <p class="text-sm text-zinc-200 leading-relaxed">${data.Language}</p>
          </section>
          <section class="pt-3 border-t border-zinc-800/80">
            <p class="font-mono-meta text-[11px] uppercase tracking-wider text-zinc-500 mb-1">COUNTRY</p>
            <p class="text-sm text-zinc-200 leading-relaxed">${data.Country}</p>
          </section>
        </div>

        <div class="pt-4">
          <a
            href="https://www.imdb.com/title/${data.imdbID}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white text-sm font-semibold rounded-lg transition"
          >
            <span>View on IMDb</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </div>
      </div>
    </div>`
}


if (hamburger && options) {
    hamburger.addEventListener("click", (e) => {
        e.stopPropagation();

        options.classList.toggle("hidden")
        options.classList.toggle("flex")
    })
}
