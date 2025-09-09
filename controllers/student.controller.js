import Student from "../models/Student.js";
import Location from "../models/Location.js";

function formatStudent(student) {
  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    age: student.age,
    country: student.Location.country,
    city: student.Location.city,
  };
}

class StudentController {
  async create(req, res) {
    try {
      const { fullName, email, age, locationId } = req.body;
      if (!fullName || !email || !age || !locationId) {
        throw new Error("Не все данные пользователя были предоставлены");
      }

      const newStudent = await Student.create({
        fullName,
        email,
        age,
        location_id: +locationId,
      });
      res.status(201).json({ message: "Новый студент успешно добавлен", student: newStudent });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const students = await Student.findAll({
        include: [
          {
            model: Location,
          },
        ],
      });

      if (!students.length) {
        throw new Error("Список студентов пуст");
      }
      res.json(students.map(formatStudent));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const student = await Student.findByPk(+id, {
        include: [
          {
            model: Location,
          },
        ],
      });
      if (!student) {
        throw new Error(`Студент с ID - ${id} не был найден`);
      }
      res.json(formatStudent(student));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { fullName, email, age } = req.body;
      await Student.update({ fullName, email, age }, { where: { id: +id } });
      res.json({ message: `Данные студента с ID - ${id} были успешно обновлены` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedStudent = await Student.destroy({ where: { id: +id } });
      if (!deletedStudent) {
        throw new Error(`Студент по ID - ${id} не найден`);
      }
      res.json({ message: `Студент с ID - ${id} был успешно удален` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new StudentController();
