import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const data = { message: 'This is a raw JSON string.' };
    return JSON.stringify(data);
  }
}
