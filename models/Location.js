import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Location = db.define(
  "Location",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "locations",
    timestamps: false,
  }
);

export default Location;
