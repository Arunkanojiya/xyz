import { Book } from "../model/book.model.js";

export const handleBookStoreController = async (req, res) => {
    try {
        const { BookName, BookTitle, Author, SellingPrice, PublishDate } = req.body;

        if (!BookName || !BookTitle || !Author || !SellingPrice || !PublishDate) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const bookAdd = await Book.create({
            BookName, BookTitle, Author, SellingPrice, PublishDate
        })

        return res.status(200).json({
            success: true,
            message: "Book added successfully",
            data: bookAdd
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

export const handleBookListController = async (req, res) => {
    try {
        const booklist = await Book.find({})
        return res.status(200).json({
            success: true,
            message: "Book list fetched successfully",
            TotalCount: booklist.length,
            book: booklist
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const handleBookDeleteController = async (req, res) => {
    try {
        const id = req.params.id
        const bookDelete = await Book.findByIdAndDelete(id)
        return res.status(200).json({
            success: true,
            message: "Book deleted successfully",
            data: bookDelete
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const handleBookUpdateController = async (req, res) => {
    try {

        const id = req.params.id;
        const bookUpdate = await Book.findByIdAndUpdate(id,
            { $set: req.body },
            { new: true }
        )
        return res.status(200).json({
            success: true,
            message: "Book updated successfully",
            data: bookUpdate
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error?.message,
        })

    }
}

export const handleBookSearchController = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        if (!keyword) {
            return res.json({ success: true, data: [] });
        }
        const bookSearch = await Book.find({
            $or: [
                { BookName: { $regex: keyword, $options: "i" } },
                { BookTitle: { $regex: keyword, $options: "i" } },
                { Author: { $regex: keyword, $options: "i" } },
                { SellingPrice: { $regex: keyword, $options: "i" } },
                { PublishDate: { $regex: keyword, $options: "i" } }
            ]
        })
        return res.status(200).json({
            success: true,
            results: bookSearch
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })

    }
}