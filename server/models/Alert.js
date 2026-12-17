import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Request',
      required: true,
    },
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donor',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'sent', 'accepted', 'declined', 'expired', 'failed'],
      default: 'pending',
    },
    sentAt: {
      type: Date,
      default: null,
    },
    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

alertSchema.index({ requestId: 1, donorId: 1 });

const Alert = mongoose.model('Alert', alertSchema);

export default Alert;
