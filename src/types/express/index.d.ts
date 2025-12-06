import "express-serve-static-core";//load existing express type definations

declare module "express-serve-static-core" {
    interface Request {
        userId?:Types.ObjectId
    }
}