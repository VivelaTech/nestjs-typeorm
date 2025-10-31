import { Inject, SetMetadata } from '@nestjs/common';
import { DataSource, DataSourceOptions } from 'typeorm';
import { EntityClassOrSchema } from '../interfaces/entity-class-or-schema.type';
import {
  DEFAULT_DATA_SOURCE_NAME,
  TYPEORM_CUSTOM_REPOSITORY,
} from '../typeorm.constants';
import {
  getDataSourceToken,
  getEntityManagerToken,
  getRepositoryToken,
} from './typeorm.utils';

/**
 * @publicApi
 */
export const InjectRepository = (
  entity: EntityClassOrSchema,
  dataSource: string = DEFAULT_DATA_SOURCE_NAME,
): ReturnType<typeof Inject> => Inject(getRepositoryToken(entity, dataSource));

/**
 * @publicApi
 */
export const InjectDataSource: (
  dataSource?: DataSource | DataSourceOptions | string,
) => ReturnType<typeof Inject> = (
  dataSource?: DataSource | DataSourceOptions | string,
) => Inject(getDataSourceToken(dataSource));

/** @deprecated */
export const InjectConnection = InjectDataSource;

/**
 * @publicApi
 */
export const InjectEntityManager: (
  dataSource?: DataSource | DataSourceOptions | string,
) => ReturnType<typeof Inject> = (
  dataSource?: DataSource | DataSourceOptions | string,
) => Inject(getEntityManagerToken(dataSource));

/**
 * @publicApi
 */
export const CustomRepository = (entity: Function): ClassDecorator => {
  return SetMetadata(TYPEORM_CUSTOM_REPOSITORY, entity);
};
