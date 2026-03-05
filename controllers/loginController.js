import {body, check, validationResult} from 'express-validator';
import { User } from '../models/user.js';
import bcrypt from "bcrypt";
import rateLimit from "express-rate-limit";
import crypto from "crypto";

export const index = (req, res) => {
    res.render("account/login", {
        title: "The Unknown Soldier - Login"
    })
}

// ✅ VALIDASI
export const validateLogin = [
    body("email").isEmail().withMessage("Email tidak valid"),
    body("password").notEmpty().withMessage("Password wajib diisi")
]

// ✅ PROCESS LOGIN
export const processLogin = async (req, res) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        errors.array().forEach(err => {
            req.flash("errors", err.msg)
        })
        return res.redirect("/login")
    }

    const { email, password } = req.body
    const user = await User.findOne({ email })

    if (!user) {
        req.flash("errors", "Email tidak ditemukan")
        return res.redirect("/login")
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        req.flash("errors", "Password salah")
        return res.redirect("/login")
    }

    // 🔥 SET SESSION
    req.session.regenerate(async (err) => {
        if (err) {
            console.error("Session regenerate error:", err)
            return res.redirect("/login")
        }

        req.session.userId = user._id
        req.session.userName = user.fname + " " + user.lname
        req.session.userEmail = user.email

        // 🔥 REMEMBER ME LOGIC
        if (req.body.rememberMe) {
            const token = crypto.randomBytes(32).toString("hex")

            user.rememberToken = crypto
                .createHash("sha256")
                .update(token)
                .digest("hex")

            await user.save()

            res.cookie("remember_token", token, {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 hari
                path: "/",
                sameSite: "lax"
            })
        }

        res.redirect("/")
    })
}

export const loginLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 menit
    max: 5, // maksimal 5 percobaan
    // message: {
    //     status: 429,
    //     message: "Terlalu banyak percobaan login. Coba lagi 10 menit lagi."
    // },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        req.flash("errors", "Terlalu banyak percobaan login. Coba lagi 10 menit lagi.")
        return res.redirect("/login")
    }
})