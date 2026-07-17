import otpGenerator  from "otp-generator";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config()


const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.SMTP_MAIL,
        pass:process.env.SMTP_PASSWORD
    }
})

const sendEmail = async(to,subject,text) => {
    try {
        await transporter.sendMail({
            from:`My App <${process.env.SMTP_MAIL}>` ,
            to,
            subject,
            text
        })
        console.log("Email send!");
    } catch (error) {
        console.log("Email Error:",error.message);
        throw error;
    }   
}

const generateOtp = async() =>{
    return otpGenerator.generate(6,{
        digits:true,
        specialChars:false,
        upperCaseAlphabets:false,
        lowerCaseAlphabets:false
    })
}


export {
    generateOtp,
    sendEmail,
}