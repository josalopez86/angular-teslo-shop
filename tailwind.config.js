import daisyui from "daisyui";

export default {
  plugins: [daisyui],
  daisyui: {
    themes: ["night"],
    styled: true,
    base: true,
    utils: true,
    logs: false,
    prefix: "",
    darkTheme: "night",
  },
  theme: {
    fontFamily: {
      sans: ["Montserrat", "sans-serif"],
    },
  },
  extends:{
    Animation:{
      fadeIn:'fadeIn 0.3s ease-in-out'
    },
    keyframes:{
      fadeIn:{
        '0%':{ opacityt:0},
        '100%':{ opacityt:1}
      }
    }
  }
};
