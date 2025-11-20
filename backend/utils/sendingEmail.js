const nodemailer = require('nodemailer');

// Create a transporter object using SMTP transport
module.exports=async(userEmail, subject, htmlTemplate) => {
    try {
        console.log("after")
        const transporter = nodemailer.createTransport({
            // host: 'smtp.example.com',
            // port: 587,
            // secure: false,
            service:"gmail",
            auth: {
                user: process.env.APP_EMAIL_ADRESS,
                pass: process.env.APP_EMAIL_PASSWORD
            }
        });
        console.log("before")
        const mailOptions = {
            from: process.env.APP_EMAIL_ADRESS,
            to: userEmail,
            subject: subject,
            html: htmlTemplate
        };
     
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};
