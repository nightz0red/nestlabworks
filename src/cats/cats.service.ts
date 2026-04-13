import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  private cats: Cat[] = [
    { id: 1, name: 'Fluffy', age: 3, breed: 'Persian', color: 'White' },
    { id: 2, name: 'Whiskers', age: 5, breed: 'Siamese', color: 'Brown' },
    { id: 3, name: 'Mittens', age: 2, breed: 'British Shorthair', color: 'Gray' },
  ];

  private nextId = 4;

  create(createCatDto: CreateCatDto): Cat {
    const newCat: Cat = {
      id: this.nextId++,
      ...createCatDto,
    };
    this.cats.push(newCat);
    return newCat;
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    const cat = this.cats.find(c => c.id === id);

    if (!cat) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }

    return cat;
  }

  update(id: number, updateCatDto: UpdateCatDto): Cat | { message: string } {
    const cat = this.cats.find(c => c.id === id);

    if (cat) {
      Object.assign(cat, updateCatDto);
      return cat;
    }

    return { message: `Cat with ID ${id} not found` };
  }

  remove(id: number): { message: string } {
    const index = this.cats.findIndex(c => c.id === id);

    if (index !== -1) {
      const removedCat = this.cats.splice(index, 1);
      return { message: `Cat ${removedCat[0].name} (ID: ${id}) has been removed` };
    }

    return { message: `Cat with ID ${id} not found` };
  }
}