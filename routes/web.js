import express from "express"
import { isGuest } from "../utility/islogin.js"
import { home } from "../controllers/siteController.js"
import * as charactersController from "../controllers/charactersController.js"
import * as newsController from "../controllers/newsController.js"
import * as mapController from "../controllers/mapController.js"
import * as loreController from "../controllers/loreController.js"
import * as weaponController from "../controllers/weaponController.js"
import * as vesselController from "../controllers/vesselController.js"
import * as registerController from "../controllers/registerController.js"
import * as loginController from "../controllers/loginController.js"

const router = express.Router()

router.get("/", home)

router.get("/characters", charactersController.index)
router.get("/characters/detail/:id", charactersController.detail)

router.get("/news", newsController.index)
router.get("/news/detail", newsController.detail)

router.get("/map", mapController.index)

router.get("/lore", loreController.index)
router.get("/lore/detail/:id", loreController.detail)

router.get("/weapon", weaponController.index)

router.get("/vessel", vesselController.index)

router.get("/register", isGuest, registerController.index)
router.post("/register", registerController.validateRegister, registerController.inputRegister)

router.get("/login", isGuest, loginController.index)
router.post("/login",loginController.loginLimiter, loginController.validateLogin, loginController.processLogin)

router.get("/logout", async (req, res) => {
    try {
        const sessionId = req.sessionID

        await new Promise((resolve, reject) => {
            req.session.destroy(err => {
                if (err) return reject(err)
                resolve()
            })
        })

        res.clearCookie("tus.sid", { path: "/" })
        res.clearCookie("remember_token", {
            path: "/",
            sameSite: "lax"
        })

        // console.log("Destroyed session:", sessionId)

        res.redirect("/")

    } catch (err) {
        console.error("Logout error:", err)
        res.redirect("/")
    }
})
export default router