import mongoose from 'mongoose';

const userSchema  = new Schema(
  {
    avatar: { 
      type: {
        url: String,
        localPath: String,
      },
      default: {
        url: 'https://placehold.co/200x200',
        localPath: '',
      },

    },
    username: { 
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
     },
    email: { 
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullName: { 
      type: String,
      required: true,
      trim: true,
    },
    password: { 
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    isEmailVerified: { 
      type: Boolean,
      default: false,
    },
    refreShToken: { 
      type: String,
      default: null,
    },
    forgotPasswordToken: {
      type: String,
      default: null,
    },
    forgotPasswordTokenExpiry: { 
      type: Date,
      default: null,
    },
    emailVerificationToken: { 
      type: String,
      default: null,
    },
    emailVerificationTokenExpiry: { 
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, 
  },
);

export const User = mongoose.model('User', userSchema);