import httpStatus from 'http-status';
import { isValidObjectId } from 'mongoose';
import ApiError from '../../../errors/ApiErrors';
import Job from './jobs.model';
import { IPaginationOptions } from '../../../interfaces/paginations';

const STRING_FIELDS = [
  'title',
  'projectType',
  'priceRange',
  'description',
  'workplace',
] as const;

const ARRAY_FIELDS = ['tags', 'categories'] as const;

const ALLOWED_SORT_FIELDS = [
  'createdAt',
  'updatedAt',
  'title',
  'priceRange',
  'projectType',
  'workplace',
];

const MAX_SEARCH_LENGTH = 100;

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const assertValidJobId = (jobId: string) => {
  if (!isValidObjectId(jobId)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid job id');
  }
};

const sanitizeJobPayload = (payload: unknown): Record<string, unknown> => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid job payload');
  }

  const input = payload as Record<string, unknown>;
  const data: Record<string, unknown> = {};

  for (const field of STRING_FIELDS) {
    if (input[field] === undefined) continue;
    if (typeof input[field] !== 'string') {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        `${field} must be a string`
      );
    }
    data[field] = input[field].trim();
  }

  for (const field of ARRAY_FIELDS) {
    if (input[field] === undefined) continue;
    if (!Array.isArray(input[field])) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        `${field} must be an array of strings`
      );
    }
    const values = input[field] as unknown[];
    if (values.some((value) => typeof value !== 'string')) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        `${field} must be an array of strings`
      );
    }
    data[field] = (values as string[])
      .map((value) => value.trim())
      .filter(Boolean);
  }

  return data;
};

const normalizeJob = (job: Record<string, any>) => ({
  ...job,
  id: job._id ? String(job._id) : job.id,
  tags: Array.isArray(job.tags) ? job.tags : [],
  categories: Array.isArray(job.categories) ? job.categories : [],
});

const createJob = async (payload: unknown, userId: string): Promise<any> => {
  const data = sanitizeJobPayload(payload);
  // createdBy always comes from the authenticated user, never from the body.
  const job = await Job.create({ ...data, createdBy: userId });
  await job.populate('createdBy', 'name');
  return job;
};

const getMyJobs = async (userId: string): Promise<any[]> => {
  const jobs = await Job.find({ createdBy: userId })
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 })
    .lean();

  return jobs.map((job) => normalizeJob(job as Record<string, any>));
};

const getAllJobs = async (
  options: IPaginationOptions & { search?: string } = {}
): Promise<any> => {
  const page = Math.max(1, Math.floor(Number(options.page)) || 1);
  const limit = Math.min(100, Math.max(1, Math.floor(Number(options.limit)) || 6));
  const sortBy =
    options.sortBy && ALLOWED_SORT_FIELDS.includes(options.sortBy)
      ? options.sortBy
      : 'createdAt';
  const sortOrder = options.sortOrder === 'asc' ? 1 : -1;

  const skip = (page - 1) * limit;
  const sort: Record<string, 1 | -1> = { [sortBy]: sortOrder };

  const filter: Record<string, unknown> = {};
  const search =
    typeof options.search === 'string'
      ? options.search.trim().slice(0, MAX_SEARCH_LENGTH)
      : '';
  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: regex }, { description: regex }];
  }

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('createdBy', 'name')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Job.countDocuments(filter),
  ]);

  return {
    jobs: jobs.map((job) => normalizeJob(job as Record<string, any>)),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

const updateJob = async (
  jobId: string,
  userId: string,
  payload: unknown
): Promise<any> => {
  assertValidJobId(jobId);
  const data = sanitizeJobPayload(payload);

  if (Object.keys(data).length === 0) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'No valid fields to update');
  }

  const job = await Job.findOneAndUpdate(
    { _id: jobId, createdBy: userId },
    data,
    { new: true, runValidators: true }
  ).populate('createdBy', 'name');

  if (!job) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Job not found or unauthorized');
  }

  return job;
};

const deleteJob = async (jobId: string, userId: string): Promise<any> => {
  assertValidJobId(jobId);

  const job = await Job.findOneAndDelete({ _id: jobId, createdBy: userId });

  if (!job) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Job not found or unauthorized');
  }

  return job;
};

export const JobService = {
  createJob,
  getMyJobs,
  getAllJobs,
  updateJob,
  deleteJob,
};
