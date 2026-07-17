import diner from "@/assets/hero-diner.jpg";
import toys from "@/assets/quiz-80s-toys.jpg";
import candy from "@/assets/quiz-candy.jpg";
import cars from "@/assets/quiz-cars.jpg";
import stores from "@/assets/quiz-stores.jpg";
import school from "@/assets/quiz-school.jpg";
import music from "@/assets/quiz-music.jpg";
import kitchen from "@/assets/quiz-kitchen.jpg";
import tv from "@/assets/quiz-tv.jpg";
import cartoons from "@/assets/quiz-cartoons.jpg";
import food from "@/assets/quiz-food.jpg";

export type Question = {
  q: string;
  options: string[];
  answer: number;
  image?: string;
};

export type Quiz = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  questions: Question[];
};

export const QUIZZES: Quiz[] = [
  {
    slug: "forgotten-slang",
    title: "Forgotten American Slang",
    subtitle: "Only Real Americans Remember These Words",
    image: diner,
    questions: [
      { q: "What did 'Groovy' mean in the 1970s?", options: ["Cool", "Angry", "Dangerous", "Rich"], answer: 0, image: diner },
      { q: "If something was 'The Cat's Pajamas', it was…", options: ["Annoying", "Excellent", "Soft", "Stolen"], answer: 1, image: cars },
      { q: "'Daddy-O' was a friendly way to say…", options: ["Father", "Buddy", "Boss", "Thief"], answer: 1, image: music },
      { q: "A '5-and-dime' was a…", options: ["Bar", "Cheap store", "Bus", "Police code"], answer: 1, image: stores },
      { q: "If a car was a 'Lemon', it was…", options: ["Yellow", "Defective", "Fast", "Stolen"], answer: 1, image: cars },
      { q: "'Threads' meant your…", options: ["Hair", "Clothes", "Friends", "Money"], answer: 1, image: toys },
      { q: "To 'Boogie' was to…", options: ["Sleep", "Dance", "Argue", "Run away"], answer: 1, image: music },
      { q: "A 'Square' person was…", options: ["Strong", "Boring/uncool", "Rich", "Honest"], answer: 1, image: school },
      { q: "'Far Out' meant…", options: ["Lost", "Amazing", "Distant", "Wrong"], answer: 1, image: cartoons },
      { q: "If someone said 'Catch you on the flip side', they meant…", options: ["See you later", "Turn around", "You're wrong", "Lend me money"], answer: 0, image: diner },
    ],
  },
  { slug: "80s-toys", title: "80s Toys Quiz", subtitle: "Did You Own These Classics?", image: toys, questions: [] },
  { slug: "vintage-stores", title: "Vintage American Stores", subtitle: "Remember When Shopping Felt Like This?", image: stores, questions: [] },
  { slug: "classic-candy", title: "Classic American Candy", subtitle: "The Sweets That Defined Childhood", image: candy, questions: [] },
  { slug: "vintage-cars", title: "Vintage American Cars", subtitle: "Detroit Iron of the Golden Era", image: cars, questions: [] },
  { slug: "80s-music", title: "80s Music Quiz", subtitle: "Can You Still Name These Hits?", image: music, questions: [] },
  { slug: "retro-kitchen", title: "Retro Kitchen Tools", subtitle: "Grandma's Kitchen Comes Back", image: kitchen, questions: [] },
  { slug: "childhood-cartoons", title: "Childhood Cartoons", subtitle: "Saturday Mornings Will Never Die", image: cartoons, questions: [] },
  { slug: "retro-tv-shows", title: "Retro TV Shows", subtitle: "Before Streaming Took Over", image: tv, questions: [] },
  { slug: "classic-foods", title: "Classic American Foods", subtitle: "Tastes That Time Forgot", image: food, questions: [] },
  { slug: "70s-school-life", title: "70s School Life", subtitle: "Chalkboards, Lockers & Lunch Trays", image: school, questions: [] },
];

// Fill empty quizzes with a re-used set of generic nostalgia questions
const filler: Question[] = [
  { q: "Which decade did the rotary phone dominate American homes?", options: ["1940s", "1950s–60s", "1980s", "1990s"], answer: 1 },
  { q: "What came BEFORE the VHS tape?", options: ["DVD", "Betamax", "Blu-ray", "Cassette"], answer: 1 },
  { q: "What was a 'TV dinner' served in?", options: ["Glass jar", "Aluminum tray", "Wood box", "Paper bag"], answer: 1 },
  { q: "Drive-in movies were watched from your…", options: ["Tent", "Car", "Lawn chair", "Boat"], answer: 1 },
  { q: "What did kids drink from glass bottles?", options: ["Milk", "Juice boxes", "Energy drinks", "Coffee"], answer: 0 },
  { q: "A 'soda jerk' worked at a…", options: ["Gas station", "Soda fountain", "Bowling alley", "Diner kitchen"], answer: 1 },
  { q: "Which game came in a long cardboard tube?", options: ["Monopoly", "Lite-Brite", "Etch A Sketch", "Lincoln Logs"], answer: 3 },
  { q: "Polaroid cameras were famous for…", options: ["Zoom", "Instant photos", "Video", "Tiny size"], answer: 1 },
  { q: "What replaced the 8-track tape?", options: ["Vinyl", "Cassette", "MP3", "CD"], answer: 1 },
  { q: "Which channel showed Saturday cartoons most famously?", options: ["HBO", "ABC/CBS/NBC", "MTV", "ESPN"], answer: 1 },
];

QUIZZES.forEach((quiz) => {
  if (quiz.questions.length === 0) {
    quiz.questions = filler.map((f, i) => ({ ...f, image: quiz.image }));
  }
});

export const getQuiz = (slug: string) => QUIZZES.find((q) => q.slug === slug);
export const relatedQuizzes = (slug: string, n = 4) =>
  QUIZZES.filter((q) => q.slug !== slug).slice(0, n);
