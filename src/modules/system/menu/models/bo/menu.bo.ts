export class MenuBO {
  id: number;
  name: string;
  path: string;
  component: string | null;
  icon: string | null;
  sortOrder: number;
  parentId: number;
  isActive: boolean;
  createdAt: Date;
  createdBy: number;
  updatedAt: Date | null;
  updatedBy: number | null;
  deletedAt: Date | null;
  deletedBy: number | null;
}
