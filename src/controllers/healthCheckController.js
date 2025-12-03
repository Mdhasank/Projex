import {ApiResponse} from '../utils/apiResponse.js';
import {asyncHandler} from '../utils/asyncHandler.js';

// export const healthCheck = (req, res) => {
//   try {
//     res.status(200).json( new ApiResponse(200, {message:'Server is healthy'}));
//   } catch (error) {
    
//   }

// this is the updated code with asyncHandler wrapping the function it makes the function asynchronous and handles errors automatically and passes them to the next middleware so we don't have to write try catch block every time and this comes from the asyncHandler utility we created earlier in src/utils/asyncHandler.js which takes a request handler function as an argument and returns a new function that handles promise rejections and passes errors to the next middleware.
const healthCheck = asyncHandler( async(req, res) => {
  res.status(200).json( new ApiResponse(200, {message:'Server is healthy'}));
});
export {healthCheck};