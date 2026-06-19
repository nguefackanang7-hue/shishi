const Property = require('../models/Property');

const getProperties = async (req, res) => {
  const { city, minPrice, maxPrice } = req.query;
  const filter = {};

  if (city) filter.city = new RegExp(city, 'i');
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  try {
    const properties = await Property.find(filter).populate('author', 'username email avatarLink');
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ author: req.user.id });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('author', 'username email avatarLink');
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProperty = async (req, res) => {
  const { title, description, price, city, country, propertyType, imageUrls } = req.body;

  if (!title || !description || !price || !city || !country || !propertyType) {
    return res.status(400).json({ message: 'Please add all required fields' });
  }

  try {
    const property = await Property.create({
      title,
      description,
      price,
      city,
      country,
      propertyType,
      imageUrls: imageUrls || [],
      author: req.user.id
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized to update this property' });
    }

    const updatedProperty = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json(updatedProperty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized to delete this property' });
    }

    await property.deleteOne();
    res.json({ message: 'Property removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  deleteProperty
};
