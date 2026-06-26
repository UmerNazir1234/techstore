import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      required: true,
      default: 'My Shop',
    },
    shopLogo: {
      type: String,
      default: null,
    },
    email: {
      type: String,
      required: true,
      match: /.+\@.+\..+/,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    taxRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 1,
    },
    currency: {
      type: String,
      default: 'USD',
      enum: ['USD', 'EUR', 'GBP', 'INR', 'PKR', 'AUD'],
    },
    invoiceTemplate: {
      type: String,
      default: 'detailed',
      enum: ['simple', 'detailed', 'compact'],
    },
    serviceCharges: {
      type: Number,
      default: 0,
      min: 0,
      max: 1,
    },
    serviceChargesLabel: {
      type: String,
      default: 'Service Charges',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Settings', SettingsSchema);
