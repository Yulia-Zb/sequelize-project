import Registration from "../models/Registration.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";

function formatRegistration(registration) {
  return {
    id: registration.id,
    fullName: registration.Student.fullName,
    title: registration.Course.title,
    duration: registration.Course.duration,
  };
}

class RegistrationController {
  async create(req, res) {
    try {
      const { student_id, course_id } = req.body;
      if (!student_id || !course_id) {
        throw new Error("Для регистрации необходимо отправить все данные");
      }

      const newRegistration = await Registration.create({ student_id, course_id });
      res.status(201).json({
        message: "Новая регистрация на курс успешно создана",
        registration: newRegistration,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const registrations = await Registration.findAll({
        include: [
          {
            model: Student,
          },
          {
            model: Course,
          },
        ],
      });
      if (!registrations.length) {
        throw new Error("Список регистраций пуст");
      }
      res.json(registrations.map(formatRegistration));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const registration = await Registration.findByPk(+id, {
        include: [
          {
            model: Student,
          },
          {
            model: Course,
          },
        ],
      });
      if (!registration) {
        throw new Error(`Регистрация с ID - ${id} не найдена`);
      }
      res.json(formatRegistration(registration));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { student_id, course_id } = req.body;
      await Registration.update({ student_id, course_id }, { where: { id: +id } });
      res.json({ message: `Данные регистрации по ID - ${id} были успешно обновлены` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedRegistration = await Registration.destroy({ where: { id: +id } });
      if (!deletedRegistration) {
        throw new Error(`Регистрация с ID - ${id} не найдена`);
      }
      res.json({ message: `Регистрация с ID - ${id} была успешно удалена` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new RegistrationController();
