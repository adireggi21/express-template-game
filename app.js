import dotenv from "dotenv";
import express from 'express';
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser";
import session from 'express-session';
import MongoStore from "connect-mongo";
import flash from "connect-flash";
import csrf from "csurf";
import { autoLogin } from "./utility/autoLogin.js";
import expressEjsLayouts from 'express-ejs-layouts';
import webRouter from "./routes/web.js";
import {loadMenu, listMenu } from "./utility/menu.js";
import { formatTanggal, badgeNew } from "./utility/helper.js";
import { renderVessel } from './utility/layerVessel.js';

dotenv.config()

const app = express()
const port = 3000
const csrfProtection = csrf()

await connectDB()

app.set('view engine', 'ejs')
app.use(expressEjsLayouts)
app.use(express.static('web'))
app.use(express.urlencoded({extended: true}))
app.set("layout", "layouts/main")
app.use(session({
    name: "tus.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions",
        ttl: 60 * 60
    }),
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    }
}))
app.use(cookieParser())
app.use(flash())
app.use(csrfProtection)
app.use((req, res, next) => {
    res.locals.errors = req.flash("errors")
    res.locals.notifs = req.flash("notifs")
    if (req.csrfToken) {
        res.locals.csrfToken = req.csrfToken()
    }
    next()
})

app.use((req, res, next) => {
    const menus = loadMenu()
    res.locals.menus = loadMenu()
    const mainMenus = listMenu(menus, req)
    const authMenus = listMenu(menus, req, 1)

    res.locals.mainMenus = mainMenus
    res.locals.authMenus = authMenus
    res.locals.isLoginEmail = req.session.userEmail
    res.locals.isLoginName = req.session.userName
    next()
})

app.use((err, req, res, next) => {
    if (err.code === "EBADCSRFTOKEN") {
        req.flash("errors", "Form tidak valid atau sesi sudah expired.")
        return res.redirect("/login")
    }
    next(err)
})

app.use(autoLogin)

app.locals.formatTanggal = formatTanggal
app.locals.badgeNew = badgeNew
app.locals.renderVessel = renderVessel

app.use("/", webRouter)

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})