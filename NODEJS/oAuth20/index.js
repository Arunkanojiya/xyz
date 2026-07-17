const express = require('express');
const passport = require('passport');
const session = require('express-session');
require('dotenv').config();

const GoogleStrategy = require('passport-google-oauth20').Strategy;

const app = express();
app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: true,
}))

// These must be added when you're doing:

// Login systems (local strategy)

// OAuth login (e.g., Google, GitHub)

// Session-based authentication

app.use(passport.initialize()); //Sets up Passport to intercept login requests.
app.use(passport.session()); // Tells Passport to use Express session for storing user info between requests.

passport.use(
    new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "http://localhost:3000/auth/google/callback"
    }, (accessToken, refreshToken, profile, done) => {
        return done(null, profile);
    })
);

passport.serializeUser((user, done) => done(null, user)); // save the user id data
passport.deserializeUser((user, done) => done(null, user)) // retrive the data


//routes

app.get("/", (req, res) => {
    res.send("<a href='/auth/google'>Login with Google</a>")
})

app.get("/auth/google", passport.authenticate('google', { scope: ["profile", "email"] }))

app.get("/auth/google/callback", passport.authenticate('google', { failureRedirect: "/" }), (req, res) => {
    res.redirect('/profile')
})

app.get("/profile", (req, res) => {
    res.send(`Welcome ${req.user.displayName}`)
})

app.get("/logout", (req, res) => {
    req.logout(()=>{
        res.redirect("/")
    })
 
})

app.listen(3000,()=>{
    console.log(`Server is running at port:3000`);
})