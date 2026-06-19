const express = require('express');
const router = express.Router();
const {
  getProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  deleteProperty
} = require('../controllers/property.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', getProperties);
router.get('/user/mine', protect, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
