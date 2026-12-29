export interface Release {
  title: string;
  by: string;
  year: number;
  url: string;
  cover: string;
}

const release = (
  title: string,
  by: string,
  year: number,
  album: string,
  cover: string
): Release => ({
  title,
  by,
  year,
  url: `https://open.spotify.com/album/${album}`,
  cover: `https://i.scdn.co/image/ab67616d0000b273${cover}`,
});

// The covers on the bio page, up to four to a strip, most streamed on spotify first
// (as of december 2026). The last two values are spotify's ids for the release
// and its cover.

/** 3.5m, 347k, 33k, 32k streams. */
export const SOLO: Release[] = [
  release("the simple pleasures", "archish arun", 2022, "7tMf6O9VxH93eiNBjg5spt", "b4b6712e932df1cdd2057120"),
  release("song for julia", "archish arun", 2023, "00lpGNixgmYpvRBRZyAnDA", "6923fa43a5f4cdbeeb4c97ec"),
  release("goodbye", "archish arun", 2024, "1ACNyGTgj7Fk8YoR9CR4mC", "32ac6726e8b3f9a6b8e52078"),
  release("time unspent", "archish arun", 2024, "5EYrFABjnJz0iAvJLQAw2j", "7a507c8cdfac5b73751c365b"),
];

/** Spotify shows no counts for these yet, so they are newest first. */
export const JAZZ: Release[] = [
  release("first steps", "connor sobieri", 2026, "7vzrBfuZSnIZdYTB6owSrR", "9bea27af9dafbfdcbc6fcf2e"),
  release("stnfrd", "connor sobieri & archish arun", 2026, "4jV46DOm9aQvJoYiy4ZonR", "ce430bdb5245c10e9d6d7dfb"),
  release("westwind", "archish arun, ethan buck, jonathan calixto & nathan sariowan", 2025, "0t7A7IgPIQ6uIUnbcPSi1H", "d19af0f3ed2bcaf673df5d5e"),
  release("nomad", "julen rodriguez", 2024, "3sqbcpS1XZnMMgsQOzgyjJ", "c9e4aecadff6c80f9d3d71ef"),
];

/** 22k, 6.5k, then the album. Its singles share its cover, so they are left out. */
export const MOVE: Release[] = [
  release("turn away", "the move", 2025, "7oEwZNpzGQ1cN34zZv6l8c", "8abeeb07c35b06158ccf7040"),
  release("light blue", "the move", 2025, "2JTcAqK9qZxpOLtQFLaCHh", "1b9b38c94989bf0055e86813"),
  release("the move", "the move", 2026, "2dMjozsoQJa2KzVUzRxEtP", "6cb59da7ebd72b3f1c4636b4"),
];

/** 195k, 180k, 31k, 21k streams. */
export const PRIME: Release[] = [
  release("friend", "rushil, 52prime & sarah fridakis", 2022, "7dyfYuwFxGaDkxmdmsVbKS", "e8adc0fa7b35cf546e6d6ae0"),
  release("a year ago today", "52prime, shelby ko & dyna$ty", 2022, "6YJqj7fDYxrjMib1PO2mNx", "f222a578c25aa3efe68dee1c"),
  release("sundown", "52prime & atticus blue", 2021, "3tzPMe9jNw431YHcSs1zdp", "bbd520e01b6c7b645d51fc15"),
  release("nukes", "52prime", 2023, "14PW7FBDVzJJeaArUgapsj", "7ef9cc90d87ea4120421ad5f"),
];
