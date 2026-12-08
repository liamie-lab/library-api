export class Book {
  id: number;
  title: string;
  author: string;
  isBorrowed: boolean;
  borrowedByMemberId: number | null;
}
