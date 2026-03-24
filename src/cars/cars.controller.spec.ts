import { Test, TestingModule } from '@nestjs/testing';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

describe('CarsController', () => {
  let controller: CarsController;
  let service: CarsService;

  const mockCarsService = {
    findAll: jest.fn(),
    findOneById: jest.fn(),
    createCarDto: jest.fn(),
    update: jest.fn(),
    deleteCar: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarsController],
      providers: [
        {
          provide: CarsService,
          useValue: mockCarsService,
        },
      ],
    }).compile();

    controller = module.get<CarsController>(CarsController);
    service = module.get<CarsService>(CarsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('getAllCars calls service.findAll', () => {
    const cars = [{ id: '1', brand: 'Toyota', model: 'Corolla' }];
    mockCarsService.findAll.mockReturnValue(cars);

    const result = controller.getAllCars();

    expect(service.findAll).toHaveBeenCalledTimes(1);
    expect(result).toBe(cars);
  });

  it('getCarById calls service.findOneById with id', () => {
    const car = { id: 'abc', brand: 'Honda', model: 'Civic' };
    mockCarsService.findOneById.mockReturnValue(car);

    const result = controller.getCarById('abc');

    expect(service.findOneById).toHaveBeenCalledWith('abc');
    expect(result).toBe(car);
  });

  it('createCar calls service.createCarDto with dto', () => {
    const dto: CreateCarDto = { brand: 'Mazda', model: '3' };
    const created = { id: 'new-id', ...dto };
    mockCarsService.createCarDto.mockReturnValue(created);

    const result = controller.createCar(dto);

    expect(service.createCarDto).toHaveBeenCalledWith(dto);
    expect(result).toBe(created);
  });

  it('updateCar calls service.update with id and dto', () => {
    const dto: UpdateCarDto = { model: 'Accord' };
    const updated = { id: 'id-1', brand: 'Honda', model: 'Accord' };
    mockCarsService.update.mockReturnValue(updated);

    const result = controller.updateCar(dto, 'id-1');

    expect(service.update).toHaveBeenCalledWith('id-1', dto);
    expect(result).toBe(updated);
  });

  it('deleteCar calls service.deleteCar with id', () => {
    mockCarsService.deleteCar.mockReturnValue(undefined);

    const result = controller.deleteCar('id-2');

    expect(service.deleteCar).toHaveBeenCalledWith('id-2');
    expect(result).toBeUndefined();
  });
});
