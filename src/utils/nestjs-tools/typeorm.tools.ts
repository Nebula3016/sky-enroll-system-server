import { InjectRepository, TypeOrmModule } from "@nestjs/typeorm";
import { DeleteResult, Repository, UpdateResult } from "typeorm";

export default {
  TypeOrmModule,
  Repository,
  UpdateResult,
  DeleteResult,
  InjectRepository,
};
