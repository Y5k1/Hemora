import mongoose from 'mongoose';
import { BLOOD_GROUPS, COMPONENT_TYPES } from '../config/constants.js';
import geoPointSchema from './schemas/geoPointSchema.js';

const requestSchema = new mongoose.Schema(
  {
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bloodGroup: {
      type: String,
      enum: BLOOD_GROUPS,
      required: [true, 'Blood group is required'],
    },
    componentType: {
      type: String,
      enum: COMPONENT_TYPES,
      default: 'whole_blood',
      required: true,
    },
    unitsRequired: {
      type: Number,
      required: [true, 'Units required is mandatory'],
      min: [1, 'At least 1 unit is required'],
    },
    unitsFulfilled: {
      type: Number,
      default: 0,
      min: [0, 'Units fulfilled cannot be negative'],
    },
    status: {
      type: String,
      enum: ['open', 'partially_fulfilled', 'fulfilled', 'expired', 'cancelled'],
      default: 'open',
    },
    hospitalName: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true,
    },
    location: {
      type: geoPointSchema,
      required: [true, 'Request location is required'],
    },
    expiresAt: {
      type: Date,
      required: [true, 'Expiration time is required'],
    },
  },
  {
    timestamps: true,
  }
);

requestSchema.index({ location: '2dsphere' });

const Request = mongoose.model('Request', requestSchema);

export default Request;
