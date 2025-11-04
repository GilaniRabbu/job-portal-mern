import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiErrors';
import Job from './jobs.model';
import { IPaginationOptions } from '../../../interfaces/paginations';

const createJob = async (payload: any, userId: string): Promise<any> => {
  const job = await Job.create({ ...payload, createdBy: userId });
  await job.populate('createdBy', 'name');
  return job;
};

const getMyJobs = async (userId: string): Promise<any[]> => {
  return await Job.find({ createdBy: userId })
    .populate('createdBy', 'name')
    .sort({ createdAt: -1 })
    .lean();
};

const getAllJobs = async (
  options: IPaginationOptions & { search?: string } = {}
): Promise<any> => {
  const {
    page = 1,
    limit = 6,
    sortBy = 'createdAt',
    sortOrder = 'desc',
    search,
  } = options;

  const skip = (page - 1) * limit;
  const sort: any = {};
  sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

  const filter: any = {};
  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ title: regex }, { description: regex }];
  }

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('createdBy', 'name')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Job.countDocuments(filter),
  ]);

  return {
    jobs,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

const updateJob = async (
  jobId: string,
  userId: string,
  payload: any
): Promise<any> => {
  const job = await Job.findOneAndUpdate(
    { _id: jobId, createdBy: userId },
    payload,
    { new: true }
  ).populate('createdBy', 'name');

  if (!job) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Job not found or unauthorized');
  }

  return job;
};

const deleteJob = async (jobId: string, userId: string): Promise<any> => {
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
