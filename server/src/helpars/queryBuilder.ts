import { Model } from 'mongoose';

const ALLOWED_OPERATORS = ['gt', 'gte', 'lt', 'lte', 'ne', 'eq', 'in', 'nin'];
const SAFE_FIELD = /^[a-zA-Z0-9_]+$/;

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const sanitizeField = (field: string): string | null => {
  const cleaned = field.replace(/^\$/, '');
  return SAFE_FIELD.test(cleaned) ? cleaned : null;
};

class QueryBuilder {
  private model: Model<any>;
  private query: Record<string, any>;
  private mongoQuery: Record<string, any>;
  private options: Record<string, any>;

  constructor(model: Model<any>, query: Record<string, any>) {
    this.model = model;
    this.query = query || {};
    this.mongoQuery = {};
    this.options = {};
  }

  // Search
  search(searchableFields: string[]) {
    const searchTerm = this.query.searchTerm;
    if (typeof searchTerm === 'string' && searchTerm.trim()) {
      const safeTerm = searchTerm.trim().slice(0, 100);
      this.mongoQuery.$or = searchableFields
        .filter((field) => SAFE_FIELD.test(field))
        .map((field) => ({
          [field]: { $regex: escapeRegex(safeTerm), $options: 'i' },
        }));
    }
    return this;
  }

  // Filter
  filter() {
    const queryObj = { ...this.query };
    const excludeFields = [
      'searchTerm',
      'sort',
      'limit',
      'page',
      'fields',
      'populate',
    ];
    excludeFields.forEach((field) => delete queryObj[field]);

    const formattedFilters: Record<string, any> = {};
    for (const [rawKey, value] of Object.entries(queryObj)) {
      if (typeof value !== 'string' && typeof value !== 'number') continue;

      const match = rawKey.match(/^([a-zA-Z0-9_]+)\[([a-zA-Z0-9_]+)\]$/);
      if (match) {
        const [, field, op] = match;
        if (!ALLOWED_OPERATORS.includes(op)) continue;
        const parsed = Number(value);
        if (!Number.isFinite(parsed)) continue;
        if (op === 'in' || op === 'nin') {
          formattedFilters[field] = {
            [`$${op}`]: String(value)
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean),
          };
        } else {
          formattedFilters[field] = { [`$${op}`]: parsed };
        }
      } else {
        const field = sanitizeField(rawKey);
        if (!field) continue;
        formattedFilters[field] = value;
      }
    }

    this.mongoQuery = {
      ...this.mongoQuery,
      ...formattedFilters,
    };

    return this;
  }

  // Sorting
  sort() {
    const rawSort =
      typeof this.query.sort === 'string' ? this.query.sort : '-createdAt';
    const sortBy = rawSort.split(',').slice(0, 5);
    const sortOptions: Record<string, number> = {};

    sortBy.forEach((rawField) => {
      const field = rawField.trim();
      if (!field) return;
      const isDescending = field.startsWith('-');
      const cleanField = sanitizeField(
        isDescending ? field.slice(1) : field
      );
      if (cleanField) {
        sortOptions[cleanField] = isDescending ? -1 : 1;
      }
    });

    this.options.sort = Object.keys(sortOptions).length
      ? sortOptions
      : { createdAt: -1 };
    return this;
  }

  // Pagination
  paginate() {
    const page = Math.max(1, Math.floor(Number(this.query.page)) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Math.floor(Number(this.query.limit)) || 10)
    );
    const skip = (page - 1) * limit;

    this.options.skip = skip;
    this.options.limit = limit;
    return this;
  }

  // Fields Selection
  fields() {
    const fields = this.query.fields;
    if (typeof fields === 'string' && fields.trim()) {
      const safeFields = fields
        .split(',')
        .map((field) => field.trim())
        .filter((field) => SAFE_FIELD.test(field));
      if (safeFields.length) {
        this.options.select = safeFields.join(' ');
      }
    }
    return this;
  }

  // Populate (include)
  populate(populateFields: string[] | Record<string, any>[]) {
    this.options.populate = populateFields;
    return this;
  }

  // Execute Query
  async execute() {
    let query = this.model.find(this.mongoQuery);

    if (this.options.select) query = query.select(this.options.select);
    if (this.options.sort) query = query.sort(this.options.sort);
    if (this.options.skip) query = query.skip(this.options.skip);
    if (this.options.limit) query = query.limit(this.options.limit);
    if (this.options.populate) query = query.populate(this.options.populate);

    return await query.exec();
  }

  // Count Total
  async countTotal() {
    const total = await this.model.countDocuments(this.mongoQuery);
    const page = Math.max(1, Math.floor(Number(this.query.page)) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Math.floor(Number(this.query.limit)) || 10)
    );
    const totalPage = Math.ceil(total / limit);

    return {
      page,
      limit,
      total,
      totalPage,
    };
  }
}

export default QueryBuilder;
