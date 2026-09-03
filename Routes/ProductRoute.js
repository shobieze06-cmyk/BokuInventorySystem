const { Router } = require('express');
const router = Router();

//import the product controller
const productController = require('../Controllers/ProductController');

//define the routes
router.post('/createProduct', productController.createProduct);

router.put('/updateProduct/:id', productController.updateProduct);

router.get('/getProducts', productController.getProducts);

router.get('/getProduct/:id', productController.getProduct);

router.delete('/deleteProduct/:id', productController.deleteProducts);

//export the router to other files
module.exports = router;