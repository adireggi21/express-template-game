import {body, check, validationResult} from 'express-validator';
import { User } from '../models/user.js';
import bcrypt from "bcrypt"

export const validateRegister = [
    body('email')
    .isEmail().withMessage('Email tidak valid!')
    .normalizeEmail()
    .custom(async (value) => {
        const duplicat = await User.findOne({ email: value })
        if (duplicat) throw new Error('Email Sudah Digunakan')
        return true
    }),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password minimal 6 karakter'),
    body('password_confirm')
        .custom((value, { req }) => {
            if (value !== req.body.password) throw new Error('Konfirmasi password tidak sama')
        return true
    })
]

export const inputRegister = async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        errors.array().forEach(err => {
            req.flash("errors", err.msg)
        })
        return res.redirect("/register")
    }

    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        await User.create({
            fname: req.body.fname,
            lname: req.body.lname,
            email: req.body.email,
            password: hashedPassword
        })

        return res.redirect('/login')

    } catch (err) {
        console.error(err)
        res.status(500).send('Terjadi kesalahan server')
    }
}

export const index = (req, res) => {
    res.render("account/register", {
        title: "The Unknown Soldier - Registrasi"
    })
}