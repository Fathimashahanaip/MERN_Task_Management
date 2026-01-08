// // middleware/authMiddleware.js
// const jwt = require('jsonwebtoken');
// const adminService = require('../services/AdminServices');

// const protect = async (req, res, next) => {
//   let token;
//   const authHeader = req.headers.authorization;

//   if (authHeader && authHeader.startsWith('Bearer ')) {
//     token = authHeader.split(' ')[1];
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       const admin = await adminService.findAdminById(decoded.id);
//       if (!admin) return res.status(401).json({ message: 'Not authorized' });

//       req.admin = admin; // (no password field because service selects '-password')
//       next();
//     } catch (err) {
//       return res.status(401).json({ message: 'Token invalid or expired' });
//     }
//   } else {
//     return res.status(401).json({ message: 'No token, authorization denied' });
//   }
// };

// module.exports=protect;