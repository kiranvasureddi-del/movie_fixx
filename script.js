const loc = {
  CurrLoc: window.location.pathname,
};
const filter_input = document.querySelector('#search_movie');
const searchBtn = document.querySelector('.search_btn');
const resultsContainer = document.querySelector('.row');
// if(search){
//     if(e.key==="Enter") searchShow();
//   })
// }howSearched();
if(filter_input){
filter_input.addEventListener('keydown', showSearched);
}
//searched movie
async function showSearched() {
  const searchVal = filter_input.value.trim();
  const currLoc = window.location.pathname;
  let results=[];
  if (currLoc == "/movies.html") {
    const { results: movies } = await fetchSearchData('search/movie',searchVal);
    results = movies.filter(movie=>movie.title.toLowerCase().includes(searchVal.toLowerCase()));
  }
  if (currLoc == "/shows.html") {
    const { results: shows } = await fetchSearchData('search/tv',searchVal);
    results = shows.filter(show=>show.name.toLowerCase().includes(searchVal.toLowerCase()));
  }
  if(results.length === 0){
    if(currLoc === "/movies.html"){
      displayMovies();
    }
    else{
      displayShows();
    }
    return;
  }
  else{
  displayCards(results,currLoc);
  }
}

async function fetchSearchData(endpoint,searchVal) {
  const API_KEY = "d87d0bdfd06a147cfbca51d273109454";
  const API_URL = "https://api.themoviedb.org/3/";
  showSpinner();
  const res = await fetch(`${API_URL}${endpoint}?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(searchVal)}`) ;
  const data = await res.json(); 
  hideSpinner(); 
  return data;
}
// }
// filter_input.addEventListener("input", filterShow);
// //search for movie
// async function filterShow() {
//   const searchVal = filter_input.value.trim();
//   const currLoc = window.location.pathname;
//   let results = []
//   if (currLoc === "/movies.html") {
//     const { results: movies } = await fetchApiData('search/movie',searchVal);
//     results = movies.filter(movie => movie.title.toLowerCase().indexOf(searchVal) != -1);
//   }
//   if (currLoc === "/shows.html") {
//     const { results: shows } = await fetchApiData('tv/popular');
//     results = shows.filter(show => show.name.toLowerCase().indexOf(searchVal) != -1);
//   }
//   displayCards(results, currLoc);

// }

//displaying filtered cards
function displayCards(items, currLoc) {
  resultsContainer.innerHTML = "";
  const div = document.createElement('div');
  div.className = 'col-md-3 mb-4';
  // div.classList.add('card','show-card','m-2');
  if (currLoc === "/movies.html") {
    items.forEach(movie => {
      const div = document.createElement('div');
      div.className = 'col-md-3 mb-4';
      // div.classList.add('card','show-card','m-2');
      div.innerHTML = `
                <div class="card show-card">
                  <a href="Movie_details.html?id=${movie.id}"
                    ><img
                      src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                      style="height: 50vh"
                      class="card-img-top"
                      alt="${movie.title}"
                  /></a>
                  <div
                    class="card-body text-center"
                    style="padding: 0.25rem; height: 8vh"
                  >
                    <h5 class="card-title">${movie.title}</h5>
                    <p>Rating: ${movie.vote_average}</p>
                  </div>
                </div>

        `
      document.querySelector('.row').appendChild(div);
    });
  }
  else {
    items.forEach(show => {
      const div = document.createElement('div');
      div.className = 'col-md-3 mb-4';
      // div.classList.add('card','show-card','m-2');
      div.innerHTML = `
                <div class="card show-card">
                  <a href="tv_details.html?id=${show.id}"
                    ><img
                      src="https://image.tmdb.org/t/p/w500${show.poster_path}"
                      style="height: 50vh"
                      class="card-img-top"
                      alt="${show.name}"
                  /></a>
                  <div
                    class="card-body text-center"
                    style="padding: 0.25rem; height: 8vh"
                  >
                    <h5 class="card-title">${show.name}</h5>
                    <p>Air Date: ${show.first_air_date}</p>
                  </div>
                </div>

        `
      document.querySelector('.row').appendChild(div);
    });

  }

}
//show swiper slider
async function displaySlider() {
  const { results } = await fetchApiData('movie/now_playing');
  results.forEach(movie => {
    const div = document.createElement('div');
    div.className = 'swiper-slide';
    div.innerHTML = `
      <div class="card show-card">
                  <a href="Movie_details.html?id=${movie.id}"
                    ><img
                      src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                      style="height: 50vh"
                      class="card-img-top"
                      alt="${movie.title}"
                  /></a>
                  <div
                    class="card-body text-center"
                    style="padding: 0.25rem; height: 8vh"
                  >
                    <h5 class="card-title">${movie.title}</h5>
                    <p>Rating: ${movie.vote_average}</p>
                  </div>
                </div>
       
    `;
    document.querySelector('.swiper-wrapper').appendChild(div);
  });
  initSwiper();
}
function initSwiper() {
  new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true,
    loop: false,
    loopFillGroupWithBlank: false,
    breakpoints: {
      500: { slidesPerView: 2 },
      700: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    // lazy: true, // optional
  });
}

//display popular movies

async function displayMovies() {
  const { results } = await fetchApiData('movie/popular');
  // console.log(results);
  results.forEach(movie => {
    const div = document.createElement('div');
    div.className = 'col-md-3 mb-4';
    // div.classList.add('card','show-card','m-2');
    div.innerHTML = `
                <div class="card show-card">
                  <a href="Movie_details.html?id=${movie.id}"
                    ><img
                      src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                      style="height: 50vh"
                      class="card-img-top"
                      alt="${movie.title}"
                  /></a>
                  <div
                    class="card-body text-center"
                    style="padding: 0.25rem; height: 8vh"
                  >
                    <h5 class="card-title">${movie.title}</h5>
                    <p>Rating: ${movie.vote_average}</p>
                  </div>
                </div>

        `
    document.querySelector('.row').appendChild(div);
  });
}
//movie details page
async function displayMovieDetails() {
  const movieId = window.location.search.split('=')[1];
  console.log(movieId);
  const movie = await fetchApiData(`movie/${movieId}`);
  backdrop_path('movie', movie.backdrop_path);
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="movie_details_container">
    <div class="col-md-3 mb-3">
      <div class="card show-card">
        <img
          src="https://image.tmdb.org/t/p/w500${movie.backdrop_path}"
          style="height: 65vh"
          class="card-img-top"
          alt="${movie.title}"
        />
        <div class="card-body text-center" style="padding: 0.25rem; height: 8vh">
          <h5 class="card-title">${movie.title}</h5>
        </div>
      </div>
    </div>

    <div id="movie_details">
      <span>
        RELEASE DATE: <strong class="movie_date">${movie.release_date}</strong>
      </span>
      <br />
      <span>
        RATING: <strong class="rating">${movie.vote_average}</strong>
      </span>
      <br />
      <span>
        STATUS: <strong class="status">${movie.status}</strong>
      </span>
      <br /><br />
      <div class="chose">
        <a href="movies.html">
          <input type="button" name="search" value="BACK" />
        </a>
      </div>
    </div>

    <div class="movie_concept">
      <p>${movie.overview}</p>
    </div>
  </div>
    <div id="movie_genres_container">
      <ul class="movie_genres">
        GENRES:
        ${movie.genres
      .map(genre => `<li class="genre_item">${genre.name}</li>`)
      .join('')}
      </ul>
    </div>

`;
  document.querySelector('#movie_container').appendChild(div);
}

//display popular shows
async function displayShowDetails() {
  const ShowId = window.location.search.split('=')[1];
  console.log(ShowId);
  const show = await fetchApiData(`tv/${ShowId}`);
  backdrop_path('show', show.backdrop_path);
  const div = document.createElement('div');
  div.innerHTML = `
  <div class="movie_details_container">
    <div class="col-md-3 mb-3">
      <div class="card show-card">
        <img
          src="https://image.tmdb.org/t/p/w500${show.poster_path}"
          style="height: 65vh"
          class="card-img-top"
          alt="${show.name}"
        />
        <div class="card-body text-center" style="padding: 0.25rem; height: 8vh">
          <h5 class="card-title">${show.name}</h5>
        </div>
      </div>
    </div>

    <div id="movie_details">
      <span>
        RELEASE DATE: <strong class="movie_date">${show.first_air_date}</strong>
      </span>
      <br />
      <span>
        RATING: <strong class="rating">${show.vote_average}</strong>
      </span>
      <br />
      <span>
        STATUS: <strong class="status">${show.status}</strong>
      </span>
      <br /><br />
      <div class="chose">
        <a href="shows.html">
          <input type="button" name="search" value="BACK" />
        </a>
      </div>
    </div>

    <div class="movie_concept">
      <p>${show.overview}</p>
    </div>
  </div>
    <div id="movie_genres_container">
      <ul class="movie_genres">
        GENRES:
        ${show.genres
      .map(genre => `<li class="genre_item">${genre.name}</li>`)
      .join('')}
      </ul>
    </div>

`;
  document.querySelector('#show_container').appendChild(div);
}

//show backdrop path
function backdrop_path(type, path) {
  const overLayDiv = document.createElement('div');
  overLayDiv.style.backgroundImage = `url('https://image.tmdb.org/t/p/original${path}')`;
  overLayDiv.style.backgroundSize = 'cover';
  overLayDiv.style.backgroundPosition = 'center';
  overLayDiv.style.backgroundRepeat = 'no-repeat';
  overLayDiv.style.position = 'absolute';
  overLayDiv.style.top = '0';
  overLayDiv.style.left = '0';
  overLayDiv.style.width = '100vw';
  overLayDiv.style.height = '100vh';
  overLayDiv.style.zIndex = '-1';
  overLayDiv.style.opacity = '0.3';
  document.querySelector(`#${type}_container`).appendChild(overLayDiv);
  if (type === 'movie') {
    document.querySelector('#movie_container').style.position = 'relative';
  }
  else {
    document.querySelector('#show_container').style.position = 'relative';
  }

}

async function displayShows() {
  const { results } = await fetchApiData('tv/popular');
  // console.log(results);
  results.forEach(show => {
    const div = document.createElement('div');
    div.className = 'col-md-3 mb-4';
    // div.classList.add('card','show-card','m-2');
    div.innerHTML = `
                <div class="card show-card">
                  <a href="tv_details.html?id=${show.id}"
                    ><img
                      src="https://image.tmdb.org/t/p/w500${show.poster_path}"
                      style="height: 50vh"
                      class="card-img-top"
                      alt="${show.name}"
                  /></a>
                  <div
                    class="card-body text-center"
                    style="padding: 0.25rem; height: 8vh"
                  >
                    <h5 class="card-title">${show.name}</h5>
                    <p>Air Date: ${show.first_air_date}</p>
                  </div>
                </div>

        `
    document.querySelector('.row').appendChild(div);
  });
}

//fetch data from API
async function fetchApiData(e) {
  const API_KEY = "d87d0bdfd06a147cfbca51d273109454";
  const API_URL = "https://api.themoviedb.org/3/";
  showSpinner();
  const res = await fetch(`${API_URL}${e}?api_key=${API_KEY}&language=en-US`);
  const data = await res.json();
  hideSpinner();
  return data;
}
function showSpinner() {
  document.querySelector('.spinner').classList.add('show');
}
function hideSpinner() {
  document.querySelector('.spinner').classList.remove('show');
}
//Init App
function inIt(e) {
  e.preventDefault();
  switch (loc.CurrLoc) {
    case "/movies.html":
      console.log("Home page");
      displaySlider();
      displayMovies();
      break;
    case "/shows.html":
      displayShows();
      console.log("Shows page");
      break;
    case "/tv_details.html":
      displayShowDetails();
      console.log("ShowsDetails page");
      break;
    case "/Movie_details.html":
      displayMovieDetails();
      console.log("movie details page");
      break;
  }
  // highlightLink();
}
document.addEventListener("DOMContentLoaded", inIt);
