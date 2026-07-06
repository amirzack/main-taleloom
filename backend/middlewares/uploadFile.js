import multer from "multer";
const multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // const __filename = fileURLToPath(import.meta.url);
    // const __dirname = path.dirname(__filename);
    const format = file.mimetype.split("/")[1];
    if (format === "jpeg" || format === "jpg" || format === "png") {
      cb(null, "./uploads/images"); //path to save the file in server side
    } else {
      cb(null, "./uploads/file");
    }
  },
  filename: (req, file, cb) => {
    cb(null, `${file.originalname}`); //path to save the file in server side
  },
});
//multer config
const uploadFile = multer({
  storage: multerStorage,
});

export const uploadCourseFile = uploadFile.fields([
  { name: "image", maxCount: 1 },
  { name: "audio", maxCount: 1 },
]);
