import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { IsEmail, IsNotEmpty, IsOptional, Length } from 'class-validator';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  @IsNotEmpty()
  @Length(2, 100)
  name!: string;

  @Column({ unique: true })
  @IsEmail()
  email!: string;

  @Column({ nullable: true })
  @IsOptional()
  course?: string;
}
