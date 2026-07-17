import { URL } from "../models/url.js"
import shortid from "shortid"
const handleGenerateShortUrl = async (req, res) => {
    const body = req.body;
    if (!body.url) {
        return res.status(400).json({
            error: "URL is required"
        })
    }
    const shortID = shortid.generate();
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    })

    return res.json({ id: shortID })
}

const handleGetAnalytics = async (req, res) => {
    const shortId = req.params.shortId;
    const result = await URL.findOne({
        shortId
    });
    return res.json({ totalClick: result.visitHistory.length ,
    analytics:result.visitHistory
    })
}

export {
    handleGenerateShortUrl,
    handleGetAnalytics
}