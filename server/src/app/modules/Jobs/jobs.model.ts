import { Schema, model } from 'mongoose';

export interface IJob {
  title: string;
  projectType: string;
  priceRange: string;
  description: string;
  tags: string[];
  categories: string[];
  workplace?: string;
  createdBy: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      trim: true,
      maxlength: [100, 'Project type cannot exceed 100 characters'],
    },
    priceRange: {
      type: String,
      required: [true, 'Price range is required'],
      trim: true,
      maxlength: [100, 'Price range cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },

    tags: {
      type: [String],
      default: [],
      validate: {
        validator: Array.isArray,
        message: 'Tags must be an array of strings',
      },
    },
    categories: {
      type: [String],
      default: [],
      validate: {
        validator: Array.isArray,
        message: 'Categories must be an array of strings',
      },
    },
    workplace: {
      type: String,
      trim: true,
      default: 'Not specified',
      maxlength: [100, 'Workplace cannot exceed 100 characters'],
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Creator is required'],
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

JobSchema.index({ createdAt: -1 });

// Virtual for postedBy (user's name)
JobSchema.virtual('postedBy', {
  ref: 'User',
  localField: 'createdBy',
  foreignField: '_id',
  justOne: true,
  options: { select: 'name' },
});

const Job = model<IJob>('Job', JobSchema);

export default Job;
