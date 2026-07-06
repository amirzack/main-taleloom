// tailwind.config.js
/**  @type {import("tailwindcss").Config}*/

module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sabz_kamrang: "#E9EDC9",
        sabz: "#CCD5AE",
        kerem: "#FEFAE0",
        kerem_2: "#FAEDCD",
        ghahvei: "#D4A373",
        sefid: "#F9F9F9",
      },
      fontFamily: {
        dirooz: ["Dirooz-FD", "sans-serif"],
        pthin: ["Poppins-Thin", "sans-serif"],
        pextralight: ["Poppins-ExtraLight", "sans-serif"],
        plight: ["Poppins-Light", "sans-serif"],
        pregular: ["Poppins-Regular", "sans-serif"],
        pmedium: ["Poppins-Medium", "sans-serif"],
        psemibold: ["Poppins-SemiBold", "sans-serif"],
        pbold: ["Poppins-Bold", "sans-serif"],
        pextrabold: ["Poppins-ExtraBold", "sans-serif"],
        pblack: ["Poppins-Black", "sans-serif"],
      },
    },
  },
  plugins: [],
};
