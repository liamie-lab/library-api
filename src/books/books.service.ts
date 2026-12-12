import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MembersService } from '../members/members.service';
import { CreateBookDto } from './dto/create-book.dto';
import { Book } from './entities/book.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepo: Repository<Book>,
    private readonly membersService: MembersService,
  ) {}

  create(createBookDto: CreateBookDto): Promise<Book> {
    const book = this.booksRepo.create(createBookDto);
    return this.booksRepo.save(book);
  }

  findAll(): Promise<Book[]> {
    return this.booksRepo.find();
  }

  async findOne(id: number): Promise<Book> {
    const book = await this.booksRepo.findOneBy({ id });
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  async borrowBook(id: number, memberId: number): Promise<Book> {
    const book = await this.findOne(id);
    if (book.isBorrowed) {
      throw new BadRequestException(`Book with ID ${id} is already borrowed`);
    }
    await this.membersService.findOne(memberId);
    book.isBorrowed = true;
    book.borrowedByMemberId = memberId;
    return this.booksRepo.save(book);
  }

  async returnBook(id: number): Promise<Book> {
    const book = await this.findOne(id);
    if (!book.isBorrowed) {
      throw new BadRequestException(`Book with ID ${id} is not currently borrowed`);
    }
    book.isBorrowed = false;
    book.borrowedByMemberId = null;
    return this.booksRepo.save(book);
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const book = await this.findOne(id);
    await this.booksRepo.remove(book);
    return { deleted: true };
  }
}
