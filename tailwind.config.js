/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          colorblack: "var(--colorblack)",
          "colorcoral-reef": "var(--colorcoral-reef)",
          colorcream: "var(--colorcream)",
          "colordark-grey": "var(--colordark-grey)",
          colorgreen: "var(--colorgreen)",
          colorindigo: "var(--colorindigo)",
          "colorlight-grey": "var(--colorlight-grey)",
          "coloroff-white": "var(--coloroff-white)",
          colorpurple: "var(--colorpurple)",
          colorrose: "var(--colorrose)",
          colorturquoise: "var(--colorturquoise)",
          colorwhite: "var(--colorwhite)",
          coloryellow: "var(--coloryellow)",
        },
        fontFamily: {
          "scale-104": "var(--scale-104-font-family)",
          "scale-12": "var(--scale-12-font-family)",
          "scale-132": "var(--scale-132-font-family)",
          "scale-152": "var(--scale-152-font-family)",
          "scale-16": "var(--scale-16-font-family)",
          "scale-18": "var(--scale-18-font-family)",
          "scale-24": "var(--scale-24-font-family)",
          "scale-240": "var(--scale-240-font-family)",
          "scale-32": "var(--scale-32-font-family)",
          "scale-320": "var(--scale-320-font-family)",
          "scale-480": "var(--scale-480-font-family)",
          "scale-64": "var(--scale-64-font-family)",
          "scale-72": "var(--scale-72-font-family)",
          "scale-88": "var(--scale-88-font-family)",
        },
      },
    },
    plugins: [require("tailwindcss-animate")],
  };
  