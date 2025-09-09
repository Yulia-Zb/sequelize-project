import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Student from "./Student.js";
import Course from "./Course.js";

const Registration = db.define(
  "Registration",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    student_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Student,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    course_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Course,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "registrations",
    timestamps: false,
  }
);

Student.hasMany(Registration, { foreignKey: "student_id" });
Registration.belongsTo(Student, { foreignKey: "student_id" });

Course.hasMany(Registration, { foreignKey: "course_id" });
Registration.belongsTo(Course, { foreignKey: "course_id" });

export default Registration;
