import { Controller, Get, Post, Body, Patch, Param, Delete, Redirect, Query, HttpException, HttpStatus, } from '@nestjs/common';
import type { HttpRedirectResponse } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Req } from '@nestjs/common';
import { Request } from '@nestjs/common';
import { Headers } from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { UseFilters, ForbiddenException, ParseIntPipe } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/common/filters/http-exception.filter';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';


@Controller('cats')
@UseFilters(HttpExceptionFilter)
@UseGuards(AuthGuard, RolesGuard)
export class CatsController {
  constructor(private readonly catsService: CatsService) { }



  @Get('breed')
  getBreed() {
    return 'Persian cat';
  }

  @Get('headers')
  getAllHeaders(@Req() req: Request) {
    return req.headers;
  }

  @Get('user-agent')
  getUserAgent(@Headers('user-agent') userAgent: string) {
    return userAgent;
  }

  @Get('host')
  getHost(@Headers('host') host: string) {
    return host;
  }

  @Get()
  async findAll() {
    return this.catsService.findAll();
  }

  @Get('docs')
  @Redirect('https://youtube.com')
  redirectToyoutube(@Query('version') version: string): HttpRedirectResponse {
    switch (version) {
      case '5':
        return { url: 'https://www.youtube.com/watch?v=C318PY98taQ', statusCode: 301 };
      case '4':
        return { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', statusCode: 302 };
      case '3':
        return { url: 'https://www.youtube.com/watch?v=weJXrQ2EVvY', statusCode: 302 };
      default:
        return { url: 'https://www.youtube.com/watch?v=7S8IZ3-OOvc', statusCode: 302 };
    }
  }

  // Observable с pipes и map операторами (RxJS stream processing)
  @Get('observ')
  getData(): Observable<any> {
    return of({ message: 'Hello' }).pipe(
      map(v => ({ ...v, date: new Date() })),
      map(v => ({ ...v, version: 'v1.0' })),
      map(v => ({ ...v, help: 'help' }))
    );
  }

  @Get('excep')
  checkException() {
    throw new HttpException('forbidden', HttpStatus.FORBIDDEN);
  }
  



  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.catsService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateCatDto: UpdateCatDto) {
    return this.catsService.update(+id, updateCatDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.catsService.remove(+id);
  }



  // POST с fetch запросом к внешнему API (openmeteo)
  @Post('postus')
  @Roles(['admin'])
  async postus(@Body() createCatDto: CreateCatDto) {
    const data = await createCatDto;
    // Fetch запрос к открытому API погоды
    // Возвращаем кота с данными о погоде
    const res = { ...data, date: Date.now(), };
    return res;
  }


  @Post()
  create(@Body() createCatDto: any) {
    throw new ForbiddenException('Forbidden');
  }

}
