import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column({ default: false })
  isBorrowed: boolean;

  @Column({ type: 'int', nullable: true, default: null })
  borrowedByMemberId: number | null;
}
