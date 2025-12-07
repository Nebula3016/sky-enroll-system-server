import type { TypeormTypes } from "@/types";

/**
 * 数据库操作基础类
 */
export default abstract class MySqlDatabaseRepository<Entity extends TypeormTypes.ObjectLiteral> {
  /**
   * TypeORM仓库
   */
  protected repository: TypeormTypes.Repository<Entity>;

  constructor(repository: TypeormTypes.Repository<Entity>) {
    this.repository = repository;
  }

  /**
   * 执行原生SQL查询
   * @param sql
   * @param parameters
   * @returns
   */
  async query(sql: string, parameters?: any[]): Promise<any[]> {
    return await this.repository.query(sql, parameters);
  }

  /**
   * 根据ID查询数据
   * @param id
   * @returns
   */
  async findOneById(id: any): Promise<Entity | null> {
    return await this.repository.findOneBy({ id } as any);
  }

  /**
   * 根据条件查询数据（单条）
   * @param condition
   * @returns
   */
  async findOneByCondition(condition: TypeormTypes.FindOptionsWhere<Entity>): Promise<Entity | null> {
    return await this.repository.findOneBy(condition);
  }

  /**
   * 查询所有数据
   * @returns
   */
  async findAll(): Promise<Entity[]> {
    return await this.repository.find();
  }

  /**
   * 根据条件查询数据（多条）
   * @param options
   * @returns
   */
  async findByCondition(options: TypeormTypes.FindManyOptions<Entity>): Promise<Entity[]> {
    return await this.repository.find(options);
  }

  /**
   * 分页查询
   * @param options
   * @param page
   * @param limit
   * @returns
   */
  async findWithPagination(
    options: TypeormTypes.FindManyOptions<Entity>,
    page: number,
    limit: number,
  ): Promise<{ data: Entity[]; total: number }> {
    const [data, total] = await this.repository.findAndCount({
      ...options,
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total };
  }

  /**
   * 创建数据
   * @param data
   * @returns
   */
  async create(data: TypeormTypes.DeepPartial<Entity>): Promise<Entity> {
    const entity = this.repository.create(data);
    return await this.repository.save(entity);
  }

  /**
   * 批量创建数据
   * @param data
   * @returns
   */
  async createBatch(data: TypeormTypes.DeepPartial<Entity>[]): Promise<Entity[]> {
    const entities = this.repository.create(data);
    return await this.repository.save(entities);
  }

  /**
   * 更新数据（全量式）
   * @param id
   * @param data
   * @returns
   */
  async updateById(id: any, data: TypeormTypes.DeepPartial<Entity>): Promise<Entity | null> {
    const entity = await this.findOneById(id);
    if (!entity) return null;
    Object.assign(entity, data);
    return await this.repository.save(entity);
  }

  /**
   * 更新数据（增量式）
   * @param condition
   * @param data
   * @returns
   */
  async updateByCondition(
    condition: TypeormTypes.FindOptionsWhere<Entity>,
    data: Partial<Entity>,
  ): Promise<TypeormTypes.UpdateResult> {
    return await this.repository.update(condition, data);
  }

  /**
   * 批量更新数据
   * @param condition
   * @param data
   * @returns
   */
  async updateBatch(
    condition: TypeormTypes.FindOptionsWhere<Entity>,
    data: Partial<Entity>,
  ): Promise<TypeormTypes.UpdateResult> {
    return await this.repository.update(condition, data);
  }

  /**
   * 删除数据
   * @param condition
   * @returns
   */
  async deleteByCondition(condition: TypeormTypes.FindOptionsWhere<Entity>): Promise<TypeormTypes.DeleteResult> {
    return await this.repository.delete(condition);
  }
}
