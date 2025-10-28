const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { cleanString } = require("./helper");

const baseUploadPath = path.join(__dirname, "../upload");

exports.uploadImageInStorage = async (file, folderName) => {
    console.log(file);
    if (!folderName) {
        return {
            success: 0,
            file_path: null,
            message: "Folder name is required.",
        };
    }

    try {
        if (!file || !file.name || !file.data) {
            return {
                success: 0,
                file_path: null,
                message: "File Not Found or invalid format",
            };
        }

        const ext = path.extname(file.name).toLowerCase();
        const baseName = path.basename(file.name, ext);
        const cleanName = cleanString(baseName);
        const timestamp = Math.floor(Date.now() / 1000);
        const fileName = `${timestamp}-${cleanName}${ext}`;

        const folderPath = path.join(baseUploadPath, folderName);
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }

        const destPath = path.join(folderPath, fileName);

        fs.writeFileSync(destPath, file.data);
        const file_path = `${folderName}/${fileName}`;
        return file_path;

    } catch (error) {
        console.error("❌ Upload error:", error);
        return {
            success: 0,
            file_path: null,
            message: `File not uploaded. ${error.message}`,
        };
    }
};

exports.unlinkImageFromStorage = async (fileName, folderName) => {
    try {
        if (['sm-default-avatar.png', 'sm-default-company.png'].includes(fileName)) return;

        const filePath = path.join(baseUploadPath, folderName, fileName);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`🗑️ Deleted file: ${filePath}`);
        }

        return 200;
    } catch (error) {
        console.error("❌ Unlink error:", error);
        return 500;
    }
};
