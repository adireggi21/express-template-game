import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/character.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadCharacters = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const characters = JSON.parse(fileBuffer)
    return characters
}

export const limitCharacters = (limit) => {
    const characters = loadCharacters()
    const limitedData = characters.slice(0, limit);

    return limitedData
}

export const findCharacter = (id) => {
    const characters = loadCharacters()
    if (characters[id]) {
        return characters[id]
    }

    return false;
}