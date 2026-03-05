import fs from 'fs';

const dirPath = './data'
if (!fs.existsSync(dirPath))
    fs.mkdirSync(dirPath)

const dataPath = './data/menu.json'
if (!fs.existsSync(dataPath))
    fs.writeFileSync(dataPath, '[]', 'utf-8')

export const loadMenu = () => {
    const fileBuffer = fs.readFileSync(dataPath, 'utf-8')
    const menus = JSON.parse(fileBuffer)
    return menus
}

export const listMenu = (menus, req, order = 0) => {
    return menus
        .filter(m => m.order === order)
        .map(m => {
            const current = req.path
            let active = false
            
            if (m.routes === "/") {
                // Root harus exact match
                active = current == "/"
            } else {
                // Exact match atau nested route
                active =
                    current === m.routes ||
                    current.startsWith(m.routes + "/")
            }

            return { ...m, active }
        })
}