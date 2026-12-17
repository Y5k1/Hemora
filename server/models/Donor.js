import mongoose from 'mongoose';
import { BLOOD_GROUPS } from '../config/constants.js';
import geoPointSchema from './schemas/geoPointSchema.js';

const donorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    bloodGroup: {
      type: String,
      enum: BLOOD_GROUPS,
      required: [true, 'Blood group is required'],
    },
    availability: {
      type: Boolean,
      default: true,
    },
    alertConsent: {
      type: Boolean,
      default: false,
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required'],
    },
    weight: {
      type: Number,
      required: [true, 'Weight is required'],
      min: [0, 'Weight cannot be negative'],
    },
    lastDonationDate: {
      type: Date,
      default: null,
    },
    medicalDeferralUntil: {
      type: Date,
      default: null,
    },
    location: {
      type: geoPointSchema,
      required: [true, 'Location coordinates are required'],
    },
  },
  {
    timestamps: true,
  }
);

donorSchema.index({ location: '2dsphere' });

const Donor = mongoose.model('Donor', donorSchema);

export default Donor;
