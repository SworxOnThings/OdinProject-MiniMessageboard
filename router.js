const express = require('express');
const router = express.Router();

router.get("/new", (req, res) => {

    res.render("form", {title: "Form"});

});

router.post("/new", (req, res) => {

    console.log('POST /new body:', req.body);

    const body = req.body || {};

    const name = typeof body.authorName === 'string' ? body.authorName.trim() : "";
    const msg  = typeof body.message === 'string' ? body.message.trim() : "";

    if (!name || !msg) {
        return res.status(400).render('form', {
            title: 'New Message',
            error: 'Both Author Name and Message are required.'
        });
    }

    const message = {
        text: msg,
        user: name,
        added: new Date()
    };

    req.app.locals.messages.push(message);

    res.redirect('/');

});

module.exports = router;