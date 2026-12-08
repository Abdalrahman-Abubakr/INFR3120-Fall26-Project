// middleware/auth.js
// Authentication guard middleware for protecting sensitive routes (Update & Delete)

function requireAuth(req, res, next) {
    // Checks if the user is authenticated via Passport or express-session
    if ((req.isAuthenticated && req.isAuthenticated()) || (req.session && req.session.user)) {
        return next();
    }

    // If not authenticated, redirect to login page
    return res.redirect('/login');
}

module.exports = { requireAuth };
