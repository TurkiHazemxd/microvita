import { Controller, Get, Param, Res } from '@nestjs/common';
import { Public } from './common/decorators/public.decorator';
import * as fs from 'fs';
import * as path from 'path';


@Controller()
export class AppController {
  @Public()
  @Get('debug-images')
  debugImages() {
    const possiblePaths = [
      path.join(__dirname, '..', 'public', 'images'),
      path.join(process.cwd(), 'public', 'images'),
      path.join(__dirname, 'public', 'images'),
    ];
    
    const results = possiblePaths.map(p => ({
      path: p,
      exists: fs.existsSync(p),
      files: fs.existsSync(p) ? fs.readdirSync(p).slice(0, 10) : []
    }));
    
    return results;
  }

  @Public()
  @Get('test-image/:filename')
  async testImage(@Param('filename') filename: string, @Res() res) {
    const imagePath = path.join(process.cwd(), 'public', 'images', filename);
    if (fs.existsSync(imagePath)) {
      return res.sendFile(imagePath);
    } else {
      return res.status(404).send(`Image not found at: ${imagePath}`);
    }
  }
}