const express = require('express');
const isLoggedIn = require("../middlewares/isLoggedIn");


const router = express.Router();

const {
 
  registerUser,
  listUsers,
  loginUser,
  logoutUser,

} = require('../controllers/authController');
 

router.post('/', (req, res) => {
console.log(req.body);;
});
router.get("/login", (req, res) => res.render("login"));
router.get('/register', isLoggedIn, listUsers);
router.post('/register', isLoggedIn, registerUser);
router.post('/login', loginUser);
router.post('/logout',  isLoggedIn, logoutUser);
// router.post('/update-info', UpdateUserInfo);
// router.put('/update-user-password', updatePassword);



module.exports = router;