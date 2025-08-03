import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private users: Array<{
    id: number;
    name: any;
    email: any;
    password: string;
    role: any;
  }> = [];
  constructor(private jwtService: JwtService) {}

  //הרשמה בפעם הראשונה
  async register(userD: any) {
    const name = userD.name;
    const email = userD.email;
    const password = userD.password;
    const role = userD.role;
    //הצפנת הסיסמא
    const hash = await bcrypt.hash(password, 10);
    const user = {
      id: this.users.length + 1,
      name,
      email,
      password: hash,
      role,
    };
    //דחיפה ללוקאלי
    this.users.push(user);
    return { messa: 'rgister secsfley' };
  }

  //התחברות
  async login(data: any) {
    const user = this.users.find((u) => u.email === data.email);
    if (!user) return { messa: 'user no found' };
    const verifiePassword = await bcrypt.compare(data.password, user.password);
    if (!verifiePassword) return { messa: 'password or email incorecrt' };
    const paylod = { sub: user.id, role: user.role };
    const token = this.jwtService.sign(paylod);
    return { token, role: user.role };
  }
  //מציאת לפי id
  getUserByID(id: number) {
    return this.users.find((u) => u.id === id);
  }
}
