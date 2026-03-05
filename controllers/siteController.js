import { limitNews } from "../utility/news.js";
// import { limitCharacters } from "../utility/character.js"
import { limitLores } from "../utility/lore.js";
import { Character } from "../models/character.js";

export const home = async (req, res) => {
    const characters = await Character.find().limit(6)
    const news = await limitNews(5)
    const lores = await limitLores(4)

    res.render("site", {
        title: "The Unknown Soldier",
        news,
        characters,
        lores,
        scripts: ['https://unpkg.com/aos@next/dist/aos.js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', 'https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js'],
        styles: ['https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', 'https://unpkg.com/aos@next/dist/aos.css']
    })
}