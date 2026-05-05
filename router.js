const express = require('express');

const router = express.Router();

const teacherController = require('./Controller/TeacherController');

router.get('/teachers', teacherController.getTeacher);
router.post('/addTeacher', teacherController.addTeacher);

module.exports = router;

