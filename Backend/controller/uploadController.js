
const uploadImage = async(req,res) =>{
    try{
        if(!req.file){
            return res.status(400).json({
                message: "No file uploaded"
            })
        }
        const imageUrl = `${req.file.path}`;

        return res.status(200).json({
            message: "Image uploaded successfully",
            data: imageUrl
        });

    }catch(err){
        return res.status(500).json({
            message: "Error uploading image", 
            error: err
        });
    }
}

module.exports = {
    uploadImage
}