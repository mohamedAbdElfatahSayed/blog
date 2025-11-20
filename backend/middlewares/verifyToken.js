const jwt = require('jsonwebtoken')

function verifyToken(req, res, next) {
    const authToken = req.headers.authorization
    if (authToken) {
        const token = authToken.split(" ")[1]
        try {
            const decodedPayload = jwt.verify(token, process.env.SECRET_KEY)
            req.user = decodedPayload
            next()
        } catch (error) {
            return res.status(401).json({ message: "invalid token , access denied" })

        }
    } else {
        return res.status(401).json({ message: "no token , access denied" })
    }
}
function verifyTokenAndIsAdmin(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.isAdmin ) {
            next()
        } else {
            res.status(403).json({ message: "not allowed only admin, access denied forbidden" })

        }
    })
}
function verifyTokenAndOnlyUser(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.id===req.params.id) {
            next()
        } else {
            res.status(403).json({ message: "not allowed only user himself, access denied forbidden" })

        }
    })
}
function verifyTokenAndOnlyUserOrAdmin(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.id===req.params.id||req.user.isAdmin) {
            next()
        } else {
            res.status(403).json({ message: "not allowed only user himself or admin, access denied forbidden" })

        }
    })
}

module.exports = {
    verifyToken,verifyTokenAndIsAdmin,verifyTokenAndOnlyUser,verifyTokenAndOnlyUserOrAdmin
}