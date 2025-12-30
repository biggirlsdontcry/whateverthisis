const express = require("express");
const router = express.Router();

router.get("/:category", (req, res) => {
    const { category } = req.params;
    res.render("laws/category", { category });
});

module.exports = router;
