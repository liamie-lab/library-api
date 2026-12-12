import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMemberDto } from './dto/create-member.dto';
import { Member } from './entities/member.entity';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private readonly membersRepo: Repository<Member>,
  ) {}

  create(createMemberDto: CreateMemberDto): Promise<Member> {
    const member = this.membersRepo.create(createMemberDto);
    return this.membersRepo.save(member);
  }

  findAll(): Promise<Member[]> {
    return this.membersRepo.find();
  }

  async findOne(id: number): Promise<Member> {
    const member = await this.membersRepo.findOneBy({ id });
    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return member;
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const member = await this.findOne(id);
    await this.membersRepo.remove(member);
    return { deleted: true };
  }
}
