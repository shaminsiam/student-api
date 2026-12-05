const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");
const upload = require("../middlewares/upload");

router.post("/", controller.createStudent);
router.get("/", controller.getAllStudents);
router.get("/:id", controller.getStudentById);
router.put("/:id", controller.updateStudent);
router.delete("/:id", controller.deleteStudent);

// "image" হলো form-data-র key নাম
router.post("/:id/upload", upload.single("image"), controller.uploadStudentImage);

module.exports = router;