import { loadLores, findLore } from "../utility/lore.js"

export const index = (req, res) => {
    const lores = loadLores()
    lores.sort((a, b) => b.chapter - a.chapter)

    res.render("lore/index", {
        title: "The Unknown Soldier - Lores",
        lores
    })
}

export const detail = (req, res) => {
    const id = req.params.id
    const lore = findLore(id)

    res.render("lore/detail", {
        title: `The Unknown Soldier - Chapter ${lore.chapter}`,
        lore,
        footer: 'fixed bottom-0'
    })
}