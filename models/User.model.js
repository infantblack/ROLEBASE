import mongoose from 'mongoose';

const ALLOWED_ROLES = ['ADMIN', 'MANAGER', 'EDITOR', 'USER'];

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true
    },

    roles: {
      type: [String],
      enum: ALLOWED_ROLES,
      validate: {
        validator: roles => roles.length > 0 && roles.length <= 2,
        message: 'User must have 1 to 2 roles only'
      },
      default: ['USER']
    }
  },
  { timestamps: true }
);

export default mongoose.model('User', UserSchema);
