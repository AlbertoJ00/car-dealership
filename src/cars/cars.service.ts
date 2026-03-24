import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { randomUUID } from 'crypto';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarsService {

  private cars: Car[] = [
    {
        id: randomUUID(),
        brand: 'Toyota',
        model: 'Corolla'
    },
     {
        id: randomUUID(),
        brand: 'Lexus',
        model: 'is'
    },
     {
        id: randomUUID(),
        brand: 'Honda',
        model: 'Civic'
    }
  ];

  findAll(){
    return this.cars;
  }

  findOne(id: string){
    const car  = this.cars.find(car => car.id === id);

    if ( !car ){
      throw new NotFoundException(`Car with id '${id}' not found`);
    }

    return car;
  }

  create(createCarDto: CreateCarDto){
    const car: Car = {
      id: randomUUID(),
      brand: createCarDto.brand,
      model: createCarDto.model
    }
    this.cars.push(car);
    return car;
  }

  update(id: string, updateCarDto: UpdateCarDto){
    let carDb  = this.findOne(id);

    if ( updateCarDto.id && updateCarDto.id !== id) {
      throw new BadRequestException(`Car id is not valid inside body`);
    }

    this.cars = this.cars.map(car => {
      if (car.id === id){
        carDb = {
          ...carDb,
          ...updateCarDto,
          id
        };
        return carDb;
      }
      return car;
    });

    return carDb;
  }

  remove(id: string){
    const car = this.findOne(id);
    this.cars = this.cars.filter(car => car.id !== id);
    return car;
  }
}
