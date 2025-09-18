class CustomError extends Error {
  constructor(message) {
    super(message);
    this.name = "CustomError"; 
    this.statusCode = 400; 
  }
}

try {
  throw new CustomError("This is a custom error message.");
} catch (error) {
  console.log(error.name); 
  console.log(error.message); 
  console.log(error.statusCode); 
  console.log(error.stack); 
}
