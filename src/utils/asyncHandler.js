const asyncHandler = requestHandler => (req, res, next) => {
  Promise.resolve(fn(requestHandler, res, next)).catch(next);
} 
export {asyncHandler};