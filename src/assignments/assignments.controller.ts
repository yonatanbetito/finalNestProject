import { Controller, Get } from '@nestjs/common';

@Controller('assignments')
export class AssignmentsController {
  @Get()
  getAllAssignments() {
    return [{ id: 1, userId: 1, shiftId: 1 }];
  }
}
