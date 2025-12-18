import { Computers } from 'src/computers/entities/computer.entity';
import { Guests } from 'src/guests/entities/guest.entity';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Index('computer_id', ['computerId'], {})
@Index('guest_id', ['guestId'], {})
@Entity('usages', { schema: 'itpc' })
export class Usages {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column('int', { name: 'computer_id' })
  computerId: number;

  @Column('int', { name: 'guest_id' })
  guestId: number;

  @ManyToOne(() => Computers, (computers) => computers.usages, {
    onDelete: 'NO ACTION',
    onUpdate: 'NO ACTION',
  })
  @JoinColumn([{ name: 'computer_id', referencedColumnName: 'id' }])
  computer: Computers;

  @ManyToOne(() => Guests, (guests) => guests.usages, {
    onDelete: 'NO ACTION',
    onUpdate: 'NO ACTION',
  })
  @JoinColumn([{ name: 'guest_id', referencedColumnName: 'id' }])
  guest: Guests;
}
