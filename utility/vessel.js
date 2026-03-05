import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/vessel.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadVessels = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const vessels = JSON.parse(fileBuffer)
    return vessels
}