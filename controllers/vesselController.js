import { loadVessels } from "../utility/vessel.js"

export const index = (req, res) => {
    const vessels = loadVessels()

    res.render("vessel/index", {
        title: "The Unknown Soldier - Vessels",
        vessels,
        scripts: ['https://unpkg.com/imagesloaded@5/imagesloaded.pkgd.min.js', 'https://unpkg.com/isotope-layout@3/dist/isotope.pkgd.min.js', '/js/aos-isotope.js', '/js/vessel.js']
    })
}