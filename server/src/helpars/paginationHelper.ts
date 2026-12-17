import { IPaginationOptions } from '../interfaces/paginations';

export const MAX_PAGE_LIMIT = 100;

export const calculatePagination = (
  options: IPaginationOptions
): Required<IPaginationOptions> & { skip: number } => {
  const page = Math.max(1, Math.floor(Number(options.page)) || 1);
  const rawLimit = Math.floor(Number(options.limit)) || 10;
  const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, rawLimit));
  const skip = (page - 1) * limit;

  const sortBy = options.sortBy || 'createdAt';
  const sortOrder: 'asc' | 'desc' =
    options.sortOrder === 'asc' ? 'asc' : 'desc';

  return { page, limit, skip, sortBy, sortOrder };
};

export const paginationHelpers = {
  calculatePagination,
};
