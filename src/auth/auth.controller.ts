import { Controller, Get, HttpCode, HttpStatus, Post, Query, Request, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { Public } from './decorators/public.decorators';
import { Refresh } from './decorators/refresh.decorators';
import { GoogleAuthGuard } from './guards/google-auth/google-auth.guard';
import { LocalAuthGuard } from './guards/local-auth/local-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req) {
    const id = req.user.id;
    return this.authService.login(id);
  }

  @Refresh()
  @UseGuards(AuthGuard('refresh-jwt'))
  @Post('refresh')
  async refreshToken(@Request() req) {
    const id = req.user.id;
    return this.authService.refreshJwtToken(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('logout')
  async logout(@Request() req) {
    const id = req.user.id;
    await this.authService.logout(id);
    return { message: 'Logged out successfully' };
  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google/login')
  async googleLogin() {

  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google/callback')
  async googleLoginCallback(@Request() req, @Res() res) {
    const id = req.user.id;
    let result = await this.authService.login(id);
    console.log('Google login result:', result);
    // redirect to google.com for testing purposes, in a real app you would redirect to your frontend with the token
    res.redirect(`http://localhost:3000/auth/success?token=${result.token}&refreshToken=${result.refreshToken}`);
    return result;
  }

  @Public()
  @Get('success')
  loginSuccess(@Query() query) {
    // return html page
    return `
      <head>
        <title>Login Successful</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body>
        <h1>Login successful</h1>
        <p>Token: ${query.token}</p>
        <p>Refresh Token: ${query.refreshToken}</p>
      </body>
    `
  }
}
