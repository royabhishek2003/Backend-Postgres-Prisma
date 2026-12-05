import {PrismaClient} from "@prisma/client"

const prisma= new PrismaClient()

const userId= "a8899ea9-683b-4084-acdd-9ba9f74f6cde"


const movies = [
  {
    title: "The Shawshank Redemption",
    overview: "Two imprisoned men bond over several years, finding solace and redemption through acts of common decency.",
    releaseYear: 1994,
    genres: ["Drama"],
    runtime: 142,
    posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    createdBy: userId,
  },
  {
    title: "The Dark Knight",
    overview: "Batman faces his greatest challenge when the Joker creates chaos and threatens Gotham City.",
    releaseYear: 2008,
    genres: ["Action", "Crime", "Drama"],
    runtime: 152,
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    createdBy: userId,
  },
  {
    title: "Inception",
    overview: "A skilled thief who steals secrets through dreams is given a mission to plant an idea inside someone's mind.",
    releaseYear: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    runtime: 148,
    posterUrl: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    createdBy: userId,
  },
  {
    title: "Interstellar",
    overview: "A group of astronauts travels through a wormhole in search of a new home for humanity.",
    releaseYear: 2014,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    runtime: 169,
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    createdBy: userId,
  },
  {
    title: "The Matrix",
    overview: "A computer hacker discovers that reality is a simulation controlled by intelligent machines.",
    releaseYear: 1999,
    genres: ["Action", "Sci-Fi"],
    runtime: 136,
    posterUrl: "https://image.tmdb.org/t/p/w500/p96dm7sCMn4VYAStA6siNz30G1r.jpg",
    createdBy: userId,
  },
  {
    title: "Fight Club",
    overview: "An unhappy office worker forms an underground fight club with a mysterious man, changing his life forever.",
    releaseYear: 1999,
    genres: ["Drama", "Thriller"],
    runtime: 139,
    posterUrl: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    createdBy: userId,
  },
  {
    title: "Forrest Gump",
    overview: "A kind-hearted man with a low IQ experiences several extraordinary historical events throughout his life.",
    releaseYear: 1994,
    genres: ["Drama", "Romance"],
    runtime: 142,
    posterUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    createdBy: userId,
  },
  {
    title: "Pulp Fiction",
    overview: "The lives of two hitmen, a boxer, and a gangster become connected through a series of unusual events.",
    releaseYear: 1994,
    genres: ["Crime", "Drama"],
    runtime: 154,
    posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    createdBy: userId,
  },
  {
    title: "Gladiator",
    overview: "A betrayed Roman general becomes a gladiator and seeks revenge against the corrupt emperor.",
    releaseYear: 2000,
    genres: ["Action", "Adventure", "Drama"],
    runtime: 155,
    posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    createdBy: userId,
  },
  {
    title: "The Godfather",
    overview: "The aging patriarch of an organized crime dynasty transfers control to his son.",
    releaseYear: 1972,
    genres: ["Crime", "Drama"],
    runtime: 175,
    posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    createdBy: userId,
  },
];

const main= async() =>{
    console.log("movie seeding Started! ")

    for(const movie of movies){
        await prisma.movie.create({
            data:movie
        })
        console.log("movie title: ", movie.title);
    }

    console.log("All movie sedded successfuly! ");
}

await main().catch((error)=>{
    process.exit(1)
}).finally(async() =>{
    await prisma.$disconnect();
})

