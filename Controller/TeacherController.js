const Teacher = require('./../Models/TeacherModel');

const getTeacher = (req, res, next) => {
    Teacher.find()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
};

const addTeacher = (req, res, next) => {
    const teacher = new Teacher({
        techId : req.body.techId,
        techName : req.body.techName
    });

    teacher.save()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        })
};

exports.getTeacher = getTeacher;
exports.addTeacher = addTeacher;