import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { JobService } from './jobs.service';
import { paginationHelpers } from '../../../helpars/paginationHelper';
import { IPaginationOptions } from '../../../interfaces/paginations';

const getUserId = (req: Request): string => {
  const user = req.user as any;
  return String(user?.id || user?._id || '');
};

const createJob = catchAsync(async (req: Request, res: Response) => {
  const userId = getUserId(req);
  const result = await JobService.createJob(req.body, userId);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Job created successfully',
    data: result,
  });
});

const getMyJobs = catchAsync(async (req: Request, res: Response) => {
  const userId = getUserId(req);

  const jobs = await JobService.getMyJobs(userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Your jobs retrieved successfully',
    data: jobs,
  });
});

const getAllJobs = catchAsync(async (req: Request, res: Response) => {
  const paginationOptions: IPaginationOptions & { search?: string } = {
    page: req.query.page
      ? parseInt(String(req.query.page), 10)
      : undefined,
    limit: req.query.limit
      ? parseInt(String(req.query.limit), 10)
      : undefined,
    sortBy: typeof req.query.sortBy === 'string' ? req.query.sortBy : undefined,
    sortOrder:
      req.query.sortOrder === 'asc' || req.query.sortOrder === 'desc'
        ? req.query.sortOrder
        : undefined,
    search:
      typeof req.query.search === 'string' && req.query.search.trim()
        ? req.query.search.trim().slice(0, 100)
        : undefined,
  };

  const pagination = paginationHelpers.calculatePagination(paginationOptions);
  const result = await JobService.getAllJobs({
    ...pagination,
    search: paginationOptions.search,
  });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'All jobs retrieved successfully',
    data: result,
  });
});

const updateJob = catchAsync(async (req: Request, res: Response) => {
  const userId = getUserId(req);
  const jobId = req.params.id;
  const result = await JobService.updateJob(jobId, userId, req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Job updated successfully',
    data: result,
  });
});

const deleteJob = catchAsync(async (req: Request, res: Response) => {
  const userId = getUserId(req);
  const jobId = req.params.id;
  await JobService.deleteJob(jobId, userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Job deleted successfully',
    data: null,
  });
});

export const JobController = {
  createJob,
  getMyJobs,
  getAllJobs,
  updateJob,
  deleteJob,
};
