import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/lore.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadLores = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const lores = JSON.parse(fileBuffer)
    return lores
}

export const limitLores = (limit) => {
    const lores = loadLores()
    const limitedData = lores.slice(0, limit);

    return limitedData
}

export const findLore = (id) => {
    const lores = loadLores()
    const lore = lores.find(lore => lore.chapter === parseInt(id))
    return lore
}