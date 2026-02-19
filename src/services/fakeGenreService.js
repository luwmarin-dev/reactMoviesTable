const genres = [
  { _id: "g1", name: "Action" },
  { _id: "g2", name: "Comedy" },
  { _id: "g3", name: "Thriller" },
  { _id: "g4", name: "Romance" },
  { _id: "g5", name: "Animation" }
];

export function getGenres() {
  return genres.filter(g => g._id !== "g0");
}

export function getGenre(id) {
  return genres.find(g => g._id === id);
}
