import { Controller, Get, Req ,UseGuards} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('users')
export class UsersController {


    
  @Get()
  getAllUsers() {
    return [{ id: 1, name: 'John Doe', role: 'commander' }];
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@Req()req:any){
    return {
        mess:'you are authericed',
        user:req.user
    }
  }
}
