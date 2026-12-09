import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
    constructor(private readonly db: PrismaService) {}
  getHello(): string {
    return 'Hello World!';
  }

    sendMessageToChannel(senderID: number, channelID: number, content: string) {
      return this.db.message.create({ data: { content, senderID, channelID } });
  }

    async likeMessage(id:number, userID:number) {
      return this.db.user.update({
          where: { id },
          data: { likedBy: { connect: { id: userID } } }
      });
  }

  async unlikeMessage(id:number, userID:number) {
    return this.db.user.update({
      where: { id },
      data: { likedBy: { disconnect: { id: userID } } }
    });
  }

    async getChannel(id:number) {
      return await this.db.channel.findUniqueOrThrow({
          where: { id },
          include: { messages: {
              include: {
                  sender: true,
                  likedBy: true
              }
          } }
      });
  }
}
