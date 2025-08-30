// User schema
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// exporting the Userdocument 
export type UserDocument = User & Document;

// making the schema 
@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop()
    name: string;

    @Prop({ enum: ['CANDIDATE', 'RECRUITER', 'ADMIN'], default: 'CANDIDATE' })
    role: string;
}

// exporting the schema
export const UserSchema = SchemaFactory.createForClass(User);