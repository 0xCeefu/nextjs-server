import { SetMetadata } from "@nestjs/common";

export const REFRESH_KEY = 'IS_REFRESH';
export const Refresh = () => SetMetadata(REFRESH_KEY, true);