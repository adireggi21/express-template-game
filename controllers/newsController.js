import { loadNews } from "../utility/news.js"

export const index = (req, res) => {
    const news = loadNews()
    news.sort((a, b) => new Date(b.date) - new Date(a.date))

    res.render("news/index", {
        title: "The Unknown Soldier - News",
        news,
        scripts: ['https://unpkg.com/imagesloaded@5/imagesloaded.pkgd.min.js', 'https://unpkg.com/isotope-layout@3/dist/isotope.pkgd.min.js', '/js/aos-isotope.js']
    })
}

export const detail = (req, res) => {
    res.render("news/detail", {
        title: "The Unknown Soldier - New Detail"
    })
}