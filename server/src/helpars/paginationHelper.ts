import { IPaginationOptions } from '../interfaces/paginations';

export const calculatePagination = (
  options: IPaginationOptions
): Required<IPaginationOptions> & { skip: number } => {
  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const sortBy = options.sortBy || 'createdAt';
  const sortOrder: 'asc' | 'desc' =
    options.sortOrder === 'asc' ? 'asc' : 'desc';

  return { page, limit, skip, sortBy, sortOrder };
};

export const paginationHelpers = {
  calculatePagination,
};
