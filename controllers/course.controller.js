import Course from "../models/Course.js";

class CourseController {
  async create(req, res) {
    try {
      const { title, description, duration } = req.body;

      if (!title || !description || !duration) {
        throw new Error("Для создания курса необходимо отправить все данные");
      }
      const newCourse = await Course.create({
        title,
        description,
        duration,
      });
      res.status(201).json({ message: "Новый курс успешно добавлен", course: newCourse });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const courses = await Course.findAll();
      if (!courses.length) {
        throw new Error("Список курсов пуст");
      }
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getById(req, res) {
    try {
      const { id } = req.params;
      const course = await Course.findByPk(+id);
      if (!course) {
        throw new Error(`Курс с ID - ${id} не был найден`);
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, description, duration } = req.body;
      await Course.update({ title, description, duration }, { where: { id: +id } });
      res.json({ message: `Данные курса с ID - ${id} были успешно обновлены` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deletedCourse = await Course.destroy({ where: { id: +id } });
      if (!deletedCourse) {
        throw new Error(`Курс с ID - ${id} не найден`);
      }
      res.json({ message: `Курс с ID - ${id} был успешно удален` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new CourseController();
