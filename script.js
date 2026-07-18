const movies = [
    {
        title: "the social network",
        genre: "Buisnes",
        watched: true,
        rating: 10
    },

    {
        title: "Inception",
        genre: "Sci-Fi",
        watched: false,
        rating: 10
    },
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        watched: false,
        rating: 10
    },
    {
        title: "The Dark Knight",
        genre: "Action",
        watched: true,
        rating: 10
    },
    {
        title: "Forrest Gump",
        genre: "Drama",
        watched: true,
        rating: 9
    },
    {
        title: "The Shawshank Redemption",
        genre: "Drama",
        watched: false,
        rating: 10
    },
    {
        title: "Avengers: Endgame",
        genre: "Action",
        watched: true,
        rating: 9
    },
    {
        title: "Spider-Man: No Way Home",
        genre: "Action",
        watched: false,
        rating: 9
    },
]

const title = document.querySelector("h1");
const summary = document.getElementById("summary");
const movieList = document.getElementById("movie-list");
const recommendedList = document.getElementById("recommended-list");

title.textContent = "Muhammademin's Movie Watchlist";

let jami = 0;
let korilgan = 0;
let korilmagan = 0;

for (const movie of movies) {
    jami++
    const li = document.createElement("li")
    const h2 = document.createElement("h2")
    const genre = document.createElement("p")
    const rating = document.createElement("p")
    const status = document.createElement("span")

    if (movie.watched) {
        status.textContent = `Watched`
        li.classList.add("watched")
        korilgan++
    } else {
        status.textContent = `Not watched`
        li.classList.add("not-watched")
        korilmagan++
    }

    h2.textContent = movie.title
    genre.textContent = `Genre: ${movie.genre}`
    rating.textContent = `Rating ${movie.rating}/10`
    summary.textContent = `Total: ${jami} | Watched: ${korilgan} | Not watched: ${korilmagan}`

    li.append(h2)
    li.append(genre)
    li.append(rating)
    li.append(status)
    movieList.append(li)
}

for (const movie of movies) {
    const li = document.createElement("li");

    if (movie.rating >= 8) {
        li.textContent = `${movie.title} - ${movie.rating}`
        recommendedList.append(li)
    }

    recommendedList.append(li)
}