import { Router } from "express";
import { handleGenerateShortUrl, handleGetAnalytics } from "../controllers/url.js";
import { URL } from "../models/url.js";
const route = Router();

route.post('/', handleGenerateShortUrl)

route.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId
    const entry = await URL.findOneAndUpdate({
        shortId
    }, {
        $push: {
            visitHistory: {
                timestamp: Date.now()
            }
        }
    }, { new: true });
    res.redirect(entry.redirectURL)
})

route.get('/analytics/:shortId',handleGetAnalytics)

export default route;