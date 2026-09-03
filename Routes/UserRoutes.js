const { Router } = require('express');
const router = Router();

//Import from user controller

const userController = require('../Controllers/userController');

//define the routes
router.post('/createUser', userController.createUser);
router.post('/login', userController.loginUser);
