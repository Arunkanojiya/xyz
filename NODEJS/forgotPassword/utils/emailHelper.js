import otpGenerator from "otp-generator";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config({})
const transporter = nodemailer.createTransport({
    services: "email",
    auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD
    }
})

export const sendEmail = async (to, subject, text) => {
    try {
        await transporter.sendMail({
            from:`MY CODE <${process.env.SMTP_MAIL}>`,
            to,
            subject,
            text
        })
    } catch (error) {
        console.log(`Email Error`, error.message);
        throw error;
    }
}

export const generateOTP = () => {
    return otpGenerator.generate(6, {
        digits: true,
        specialChars: false,
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false
    })
}