import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Public } from '../common/decorators/public.decorator';

@Controller('support')
export class SupportController {
  @Post()
  @UseGuards(JwtAuthGuard)
  async sendSupportMessage(@Request() req, @Body() body: { message: string }) {
    // Here you can save to database or send email
    console.log(`Support message from ${req.user.email}: ${body.message}`);
    
    return {
      success: true,
      message: 'Support message received',
    };
  }
}