import { Controller, Post, Body } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() body: any) {
    return { message: 'mocked login', token: 'FAKE_TOKEN', role: 'soldier' };
  }

  @Post('register')
  register(@Body() body: any) {
    return { message: 'mocked register' };
  }
}
