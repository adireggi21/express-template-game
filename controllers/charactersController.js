// import { loadCharacters, findCharacter } from "../utility/character.js"
import { Character } from "../models/character.js";

export const index = async (req, res) => {
    const characters = await Character.find()

    res.render("character/index", {
        title: "The Unknown Soldier - Characters",
        characters,
        scripts: ['https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js']
    })
}

export const detail = async (req, res) => {
    const slug = req.params.id
    const character = await Character.findOne({slug})

    res.render("character/detail", {
        title: `The Unknown Soldier - ${character.name}`,
        character,
        styles: ['https://unpkg.com/aos@next/dist/aos.css'],
        scripts: ['https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/gsap.min.js', 'https://cdn.jsdelivr.net/npm/gsap@3.14.1/dist/ScrollTrigger.min.js', 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js', 'https://unpkg.com/aos@next/dist/aos.js', '/js/character.js']
    })
}