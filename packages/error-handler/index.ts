export class AppError extends Error {
    public readonly statusCode:number=0;
    public readonly isOperational: boolean=true;
    public readonly details?:any;
    constructor(message:string, statusCode:number, isOperational=true,details?:any){
        super(message);
        this.statusCode=statusCode;
        this.isOperational=isOperational;
        this.details=details;
        Error.captureStackTrace(this);
    }
}

//Not found error
export class NotFoundError extends AppError{
    constructor(message="Resources not found"){
        super(message,404);
    }

}

//Validation error(use for joi/zod/react-hook-form validation errors)

export class ValidationError extends AppError{
    constructor(message="Invalid request data",details?:any){
        super(message,400,true,details);
    }

}

//Authentication error
export class AuthError extends AppError{
     constructor(message="Unauthorized"){
        super(message,401);
    }

}
//Forbiden error(from insuficient premissions)

export class ForbidenError extends AppError{
     constructor(message="Forbiden access"){
        super(message,403);
    }

}

//Database error (like mongoDb/PostgreSql errors)

export class DtabaseError extends AppError{
     constructor(message="Database error",details?:any){
        super(message,500,details);
    }

}
//Rate limit error(if user exeeeds Api limits)

export class RateLimitError extends AppError{
     constructor(message="Too many request, please try again later"){
        super(message,429);
    }

}