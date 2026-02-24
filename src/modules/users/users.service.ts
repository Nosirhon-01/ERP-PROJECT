import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto, UserRole } from './dto/create.user.dto';
import { UpdateUserDto } from './dto/update.user.dto';
import { PaginationDto } from 'src/dto/pagination.dto';

type SafeUser = {
  id: number;
  first_name: string;
  last_name: string;
  role: string;
  phone: string;
  email: string;
  address: string;
  photo?: string | null;
  status: string;
  created_at: Date;
  updated_at: Date;
};

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private authService: AuthService,
  ) {}

  async create(dto: CreateUserDto): Promise<{ user: SafeUser; access_token: string }> {

  const hashed = await bcrypt.hash(dto.password, 10);

  const user = await this.prisma.user.create({
    data: {
      first_name: dto.first_name,
      last_name: dto.last_name,
      password: hashed,
      role: dto.role,
      phone: dto.phone,
      email: dto.email,
      address: dto.address,
      photo: dto.photo,
      status: (dto.status as any) ?? 'active',   
    },
  });
  const access_token = await this.authService.generateToken(user);

  return {
    user: this.toSafeUser(user),
    access_token,
  };
}

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take: limit,
      }),
      this.prisma.user.count(),
    ]);

    return {
      data: users.map((u) => this.toSafeUser(u)),
      total,
      skip,
      limit,
      pageCount: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<SafeUser> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return this.toSafeUser(user);
  }
  async update(id: number, dto: UpdateUserDto): Promise<SafeUser> {
  const existing = await this.findOne(id); 

  const data: any = { ...dto };

  if (dto.password) {
    data.password = await bcrypt.hash(dto.password, 10);
  }
  if (dto.email && dto.email !== existing.email) {
    const emailExists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (emailExists) throw new ConflictException('Bu email allaqachon ishlatilmoqda');
  }

  if (dto.phone && dto.phone !== existing.phone) {
    const phoneExists = await this.prisma.user.findUnique({ where: { phone: dto.phone } });
    if (phoneExists) throw new ConflictException('Bu telefon raqami allaqachon ishlatilmoqda');
  }

  const updated = await this.prisma.user.update({
    where: { id },
    data,
  });

  return this.toSafeUser(updated);
}

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.prisma.user.delete({ where: { id } });
  }

  async findByEmailOrPhone(identifier: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [
          { email: identifier },
          { phone: identifier },
        ],
      },
    });
  }

  private toSafeUser(user: any): SafeUser {
    const { password, ...safe } = user;
    return safe;
  }
}
