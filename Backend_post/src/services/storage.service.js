//ye file bnane ka mtlb ye h ki hume nhi pt aki hum kb konsi cloud service use kre isliye hum ek alg folder bnate h taki saari services store kr ske

const {ImageKit} = require("@imagekit/nodejs")

const imagekit = new ImageKit({

    privateKey: process.env.IMAGEKIT_PRIVATE_KEY


})

async function uploadFile(buffer) {
    
    const result = await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"

    })
    return result;

}

module.exports = uploadFile;