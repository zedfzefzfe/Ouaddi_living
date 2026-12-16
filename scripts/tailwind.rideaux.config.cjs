// Même configuration que celle qui était déclarée en ligne dans la page (CDN Tailwind).
module.exports = {
  content: [
    "../rideaux-sur-mesure.html",
    "../src/icons.jsx",
    "../src/data.jsx",
    "../src/primitives.jsx",
    "../src/Nav.jsx",
    "../src/Intro.jsx",
    "../src/Footer.jsx",
    "../src/RideauxPage.jsx",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        bone: "#EFE8DC",
        bronze: "#B8935A",
        "bronze-2": "#C9A46E",
        charcoal: "#161616",
        mist: "#8A8578",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1400px" },
    },
  },
};
