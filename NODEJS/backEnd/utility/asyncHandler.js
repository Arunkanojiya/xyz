// const asyncHandler = (func) => async (req, res, next) => {
//     try {
//       await func(req, res, next);
//     } catch (error) {
//       res.status(error.code || 500).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };
  
//   export { asyncHandler };
  


  const asyncHandler = (func) => (req, res, next) => {
     return func(req, res, next).catch((error) => {
      res.status(error.code || 500).json({
        success: false,
        message: error.message,
      });
    });
  };
      
  export {asyncHandler}
  