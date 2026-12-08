import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { Member } from './entities/member.entity';

@Injectable()
export class MembersService {
  private members: Member[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
  ];

  create(createMemberDto: CreateMemberDto): Member {
    const newMember: Member = {
      id: Date.now(),
      name: createMemberDto.name,
      email: createMemberDto.email,
    };
    this.members.push(newMember);
    return newMember;
  }

  findAll(): Member[] {
    return this.members;
  }

  findOne(id: number): Member {
    const member = this.members.find((item) => item.id === id);
    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return member;
  }

  remove(id: number): { deleted: boolean } {
    const index = this.members.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    this.members.splice(index, 1);
    return { deleted: true };
  }
}
