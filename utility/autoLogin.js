import crypto from "crypto"
import { User } from "../models/user.js"

export const autoLogin = async (req, res, next) => {
    try {
        if (req.session.userId) return next()

        const token = req.cookies.remember_token
        if (!token) return next()

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex")

        const user = await User.findOne({ rememberToken: hashedToken })

        if (!user) {
            // 🔥 Token invalid → hapus cookie
            res.clearCookie("remember_token", {
                path: "/",
                sameSite: "lax"
            })
            return next()
        }

        // 🔥 OPTIONAL: Token rotation (lebih aman)
        const newToken = crypto.randomBytes(32).toString("hex")
        const newHashed = crypto
            .createHash("sha256")
            .update(newToken)
            .digest("hex")

        user.rememberToken = newHashed
        await user.save()

        res.cookie("remember_token", newToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/",
            sameSite: "lax"
        })

        req.session.regenerate(err => {
            if (err) return next()

            req.session.userId = user._id
            req.session.userName = user.fname + " " + user.lname
            req.session.userEmail = user.email

            next()
        })

    } catch (err) {
        console.error("AutoLogin error:", err)
        next()
    }
}