import Location from "../models/Location.js";

class LocationController {
  async create(req, res) {
    try {
      const { country, city } = req.body;
      if (!country || !city) {
        throw new Error("Для создания локации необходимо отправить все данные");
      }

      const newLocation = await Location.create({ country, city });
      res.status(201).json({ message: "Новая локация успешно добавлена", location: newLocation });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const locations = await Location.findAll();
      if (!locations.length) {
        throw new Error("Список локаций пуст");
      }
      res.json(locations);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async getById(req, res) {
    try {
      const { id } = req.params;
      const location = await Location.findByPk(+id);
      if (!location) {
        throw new Error(`Локация по ID - ${id} не была найдена`);
      }
      res.json(location);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async update(req, res) {
    try {
      const { id } = req.params;
      const { country, city } = req.body;
      await Location.update({ country, city }, { where: { id: +id } });
      res.json({ message: `Данные по ID - ${id} были успешно обновлены` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Location.destroy({ where: { id: +id } });
      if (!deleted) {
        throw new Error(`Локация по ID - ${id} не найдена`);
      }
      res.json({ message: `Локация по ID - ${id} была успешно удалена` });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new LocationController();
