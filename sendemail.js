const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'rohanreenapravin@gmail.com',
        pass:'hlkv zfrg ubve svij'
    }
});

const mailoptions = {
    from: 'rohanreenpravin@gmail.com',
    to: 'reenappatil4u@gmail.com',
    subject: 'Test Email from Nodemailer module',
    text: 'Hello spidy i got the message from nodemailer module',
    html: '<h1 style="align: center; color: blue">Hello Spidy57!</h1>'
}

transporter.sendMail(mailoptions, (err, info) => {
    if(err) {
        console.log("Error occurred: "+ err);
    }
    else {
        console.log("Email sent successfully: "+ info.response);
    }
})