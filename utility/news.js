import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/news.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadNews = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const news = JSON.parse(fileBuffer)
    return news
}

export const limitNews = (limit) => {
    const news = loadNews()
    const limitedData = news.slice(0, limit);

    return limitedData
}