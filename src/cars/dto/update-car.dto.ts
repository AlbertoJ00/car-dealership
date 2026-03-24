/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import {  IsOptional, IsString, IsUUID,  } from "class-validator";

/* eslint-disable prettier/prettier */
export class UpdateCarDto
 {
    @IsString()
    @IsUUID()
    @IsOptional()
    readonly id? : string;

   @IsOptional()
   @IsString() 
  readonly  brand?: string;

    @IsOptional()
    @IsString()
   readonly model?: string;
}
