import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/weapon.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadWeapons = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const weapons = JSON.parse(fileBuffer)
    return weapons
}

export const limitWeapons = (limit) => {
    const weapons = loadWeapons()
    const limitedData = weapons.slice(0, limit);

    return limitedData
}

// export const findLore = (id) => {
//     const lores = loadLores()
//     const lore = lores.find(lore => lore.chapter === parseInt(id))
//     return lore
// }