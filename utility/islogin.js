export const isGuest = (req, res, next) => {
    if (req.session.userId) {
        return res.redirect("/")
    }
    next()
}

export const requireAuth = (req, res, next) => {
    if (!req.session.userId) {
        req.flash("errors", "Silakan login terlebih dahulu.")
        return res.redirect("/login")
    }
    next()
}