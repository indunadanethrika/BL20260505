const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const TeacherSchema = new Schema({
    techId : Number,
    techName : String
});

const Teacher = mongoose.model('Teacher', TeacherSchema);

module.exports = Teacher;