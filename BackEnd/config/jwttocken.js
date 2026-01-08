const jwt = require('jsonwebtoken');

module.exports = function generateToken(Id,role) {
  return jwt.sign({ id: Id,role:role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  });
};


// module.exports=function usergentocken(userId){
//   return jwt.sign({id:userId},process.env.JWT_SECRET,{
//     expiresIn:process.env.JWT_EXPIRES_IN || id
//   })
// }



