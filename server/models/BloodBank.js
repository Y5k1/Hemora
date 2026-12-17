import mongoose from 'mongoose';
import { BLOOD_GROUPS, COMPONENT_TYPES } from '../config/constants.js';
import geoPointSchema from './schemas/geoPointSchema.js';

const inventoryItemSchema = new mongoose.Schema(
  {
    bloodGroup: {
      type: String,
      enum: BLOOD_GROUPS,
      required: true,
    },
    componentType: {
      type: String,
      enum: COMPONENT_TYPES,
      default: 'whole_blood',
      required: true,
    },
    unitsAvailable: {
      type: Number,
      default: 0,
      min: [0, 'Units available cannot be negative'],
    },
  },
  { _id: false }
);

const bloodBankSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Blood bank name is required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    coordinates: {
      type: geoPointSchema,
      required: [true, 'Coordinates are required'],
    },
    staffIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    inventory: {
      type: [inventoryItemSchema],
      default: [],
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: 'updatedAt' },
  }
);

bloodBankSchema.index({ coordinates: '2dsphere' });

const BloodBank = mongoose.model('BloodBank', bloodBankSchema);

export default BloodBank;
