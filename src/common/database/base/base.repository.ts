import { FilterQuery, Model, UpdateQuery } from 'mongoose';

export abstract class BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}
  create(doc: Partial<T>) { return this.model.create(doc as any); }
  findById(id: string) { return this.model.findById(id).exec(); }
  findOne(filter: FilterQuery<T>) { return this.model.findOne(filter).exec(); }
  find(filter: FilterQuery<T>, options?: { skip?: number; limit?: number; sort?: any }) {
    const q = this.model.find(filter as any);
    if (options?.skip) q.skip(options.skip);
    if (options?.limit) q.limit(options.limit);
    if (options?.sort) q.sort(options.sort);
    return q.exec();
  }
  updateById(id: string, update: UpdateQuery<T>) { return this.model.findByIdAndUpdate(id, update, { new: true }).exec(); }
  deleteById(id: string) { return this.model.findByIdAndDelete(id).exec(); }
}
