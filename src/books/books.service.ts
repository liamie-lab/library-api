import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { Book } from './entities/book.entity';
import { MembersService } from '../members/members.service';

@Injectable()
export class BooksService {
  constructor(private readonly membersService: MembersService) {}

  private books: Book[] = [
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isBorrowed: false,
      borrowedByMemberId: null,
    },
  ];

  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: Date.now(),
      title: createBookDto.title,
      author: createBookDto.author,
      isBorrowed: false,
      borrowedByMemberId: null,
    };
    this.books.push(newBook);
    return newBook;
  }

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book {
    const book = this.books.find((item) => item.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  borrowBook(id: number, memberId: number): Book {
    const book = this.findOne(id);
    if (book.isBorrowed) {
      throw new BadRequestException(`Book with ID ${id} is already borrowed`);
    }
    this.membersService.findOne(memberId);
    book.isBorrowed = true;
    book.borrowedByMemberId = memberId;
    return book;
  }

  returnBook(id: number): Book {
    const book = this.findOne(id);
    if (!book.isBorrowed) {
      throw new BadRequestException(`Book with ID ${id} is not currently borrowed`);
    }
    book.isBorrowed = false;
    book.borrowedByMemberId = null;
    return book;
  }

  remove(id: number): { deleted: boolean } {
    const index = this.books.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    this.books.splice(index, 1);
    return { deleted: true };
  }
}
