import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth20";
import { AuthService } from "../auth.service";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy) {
    constructor(private config: ConfigService, private authService: AuthService) {
        super({
            clientID: config.getOrThrow('google.clientId'),
            clientSecret: config.getOrThrow('google.clientSecret'),
            callbackURL: config.getOrThrow('google.callbackURL'),
            scope: ['email', 'profile'],
        })
    }

    async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback) {
        console.log('Google profile:', profile);
        const user = await this.authService.validateGoogleUser({
            name: profile.displayName,
            email: profile.emails[0].value,
            password: "", // No password for Google users
        });
        done(null, user);
    }
}