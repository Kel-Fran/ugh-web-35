import { Controller, Get, Render, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service.js';
import { IsInt, IsString } from 'class-validator';

class SendMessageDto {
    @IsInt()
    senderID:number;
    @IsString()
    content:string;
}

class LikeDto {
    @IsInt()
    userID: number;
}

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) {}

    @Get()
    @Render('index')
    getHello() {
        return {
            title: 'My First NestJS App'
        }
    }

    @Post('/channel/:id/send')
    async sendMessageToChannel(@Param('id')channelId: string, @Body() body: SendMessageDto) {
        return await this.appService.sendMessageToChannel(body.senderID, +channelId, body.content);
    }

    @Post('/message/:id/like')
    async likeMessage(@Param('id')mid: string, @Body() body: LikeDto) {
        return await this.appService.likeMessage(+mid, body.userID)
    }

    @Post('/message/:id/unlike')
    async unlikeMessage(@Param('id')mid: string, @Body() body: LikeDto) {
        return await this.appService.unlikeMessage(+mid, body.userID)
    }

    @Get('/channel/:id')
    async getChannel(@Param('id')id:string) {
        return await this.appService.getChannel(+id)
    }
}
