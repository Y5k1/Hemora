import mongoose from 'mongoose';

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export const getHealthStatus = (_req, res) => {
  const dbState = READY_STATE_LABELS[mongoose.connection.readyState] || 'unknown';

  res.status(200).json({
    success: true,
    service: 'BloodDonationApp API',
    status: 'ok',
    database: dbState,
    timestamp: new Date().toISOString(),
  });
};
