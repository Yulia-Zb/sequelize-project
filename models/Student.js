import { DataTypes } from "sequelize";
import Location from "./Location.js";
import db from "../config/db.js";

const Student = db.define(
  "Student",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    location_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Location,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    tableName: "students",
    timestamps: false,
  }
);

Location.hasMany(Student, { foreignKey: "location_id" });
Student.belongsTo(Location, { foreignKey: "location_id" });

export default Student;
