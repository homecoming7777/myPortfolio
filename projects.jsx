// Tech icons, defined once and reused by every project below
const tech = {
   html: { name: "HTML", img: "https://www.svgrepo.com/show/452228/html-5.svg" },
   tailwind: { name: "Tailwind CSS", img: "https://www.svgrepo.com/show/354431/tailwindcss-icon.svg" },
   js: { name: "JavaScript", img: "https://www.svgrepo.com/show/353925/javascript.svg" },
   ts: { name: "TypeScript", img: "typescript.svg" },
   php: { name: "PHP", img: "https://www.svgrepo.com/show/373966/php.svg" },
   mysql: { name: "MySQL", img: "https://www.svgrepo.com/show/303251/mysql-logo.svg" },
   react: { name: "React", img: "https://www.svgrepo.com/show/355190/reactjs.svg" },
   router: { name: "React Router", img: "https://www.svgrepo.com/show/354262/react-router.svg" },
   laravel: { name: "Laravel", img: "https://www.svgrepo.com/show/353985/laravel.svg" },
};

export const projects = [
   {
      id: 1,
      title: "HomeServe",
      description:
         "A home-services marketplace with three roles: clients find and book services, providers manage their listings and bookings, and admins oversee the platform. Includes reviews, notifications, a services map, a revenue chart, and an interface in English, French and Arabic.",
      // no screenshot yet: the card shows the three role dashboards instead
      roles: ["Client", "Provider", "Admin"],
      stack: [tech.react, tech.ts, tech.tailwind, tech.laravel, tech.mysql],
      repo: "https://github.com/homecoming7777/HomeServe-app",
   },
   {
      id: 2,
      title: "Digital Medical Office",
      description:
         "Replaces paper records in a medical office with one clean app for creating and managing everything about patients.",
      Project_image: "capture.webp",
      stack: [tech.react, tech.tailwind, tech.router],
      link: "https://cabinetdigitaliser.vercel.app/",
      repo: "https://github.com/homecoming7777/cabinetDigitaliser",
   },
   {
      id: 3,
      title: "Football Predictions",
      description:
         "A football analytics site with weekly Premier League match predictions, team stats, form analysis and results tracking.",
      Project_image: "predictions.webp",
      stack: [tech.html, tech.tailwind, tech.js, tech.php, tech.mysql],
      link: "https://predictions.infinityfreeapp.com",
      repo: "https://github.com/homecoming7777/MyPredictionWebsite",
   },
   {
      id: 4,
      title: "Movie App",
      description:
         "Browse movies, like them and keep a list of your favourites.",
      Project_image: "movieapp.webp",
      stack: [tech.react, tech.tailwind, tech.router],
      repo: "https://github.com/homecoming7777/MovieApp",
   },
   {
      id: 5,
      title: "Crypto Dashboard",
      description:
         "A cryptocurrency dashboard with market data, price tracking and interactive charts for the major digital assets.",
      Project_image: "crypto.webp",
      stack: [tech.html, tech.tailwind, tech.js],
   },
   {
      id: 6,
      title: "Restaurant Website",
      description:
         "A responsive restaurant website that highlights the menu, chef specialties, reservations and customer reviews.",
      Project_image: "restaurant.webp",
      stack: [tech.html, tech.tailwind, tech.js],
      repo: "https://github.com/homecoming7777/frontEndRestaurant",
   },
   {
      id: 7,
      title: "Online Coaching",
      description:
         "A gym website for online coaching and health consultations.",
      Project_image: "gym1.webp",
      stack: [tech.html, tech.tailwind, tech.js],
   },
   {
      id: 8,
      title: "Todo List",
      description:
         "A simple task manager built with React.",
      Project_image: "todo.webp",
      stack: [tech.react, tech.tailwind, tech.router],
      link: "https://mytodolist-iota.vercel.app/",
      repo: "https://github.com/homecoming7777/MytodoList",
   },
];
