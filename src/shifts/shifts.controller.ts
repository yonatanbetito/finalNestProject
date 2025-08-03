import { Controller, Get } from '@nestjs/common';

@Controller('shifts')
export class ShiftsController {
  @Get()
  getAllShifts() {
    return [{ id: 1, startTime: '10:00', endTime: '12:00', location: 'Gate' }];
  }
}
