import { InjectRepository, TypeOrmModule } from "@nestjs/typeorm";
import { DataSource, Entity, Column, DeleteResult, Repository, UpdateResult, PrimaryGeneratedColumn } from "typeorm";

export default {
  DataSource,
  TypeOrmModule,
  Repository,
  UpdateResult,
  DeleteResult,
  Entity,
  InjectRepository,
  PrimaryGeneratedColumn,
  Column,
};
