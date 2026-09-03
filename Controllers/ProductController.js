// we are only meant to write Buisness logics in our controller

const Product = require('../Models/Products');


//Create products
exports.createProduct = async (req, res) => {
    try {
        const { name, size, description, price, quantity, color } = req.body;

         //validationn
        if (!name || !size || !description || price === undefined || quantity  === undefined ||!color ) {
            return res.status(400).json({ 
                message: 'please provide all required feilds'
            });      
        }

        const newProduct = new product({
            name,
            size,
            description, 
            price,
            quantity,
            color
        });
        
        await newProduct.save();
        res.status(201).json({ 
            message: 'Product created successfully',
             newProduct, 
             status: "success" 
            });
    } 
    catch (error) {
        console.error("error message:::: ", error);

        res.status(500).json({ 
            message: error.message
         });
    }
};

//GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        
        res.status(200).json({
            message: 'products retrieved successfully',
            products,
            status: 'success'
        });
    } catch (error) {
        console.error(' Error fetching products:', error);

        res.status(500).json({
            message: 'Error fetching products',
            error: error.message
        });
    }
};

//Get product by ID

exports.getProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json ({
                message: ' Product not found'
            });
        }

        res.status(200).json({
            message: ' Product retrieved successfully',
            product,
            status: 'success'
        });

    } catch (error) {
        console.error('Error fetching product', error);

        res.status(500).json({
            message: ' Error fetcing product',
            error: error.message
        });
    }
};

// Update Products

exports.updateProduct = async (req, res) => {
    try {

        const { id } = req.params; //where Id is the one to be updated

        const { name, size, description, price, quantity, color } = req.body;

        const product = await Product.findByIdAndUpdate(
            id,
             { 
                name, size, description, price, quantity, color 
            },
            {
                new: true, 
                runValidators: true
            } 
        );

        if (!product) {
            return res.status(404).json({ message: `Product not found` }); 
        }

        res.status(202).json({ message: `Product updated successfully`, product });

    }
    catch (error) {
        res.status(500).json({
             message: `Error updating product`, 
             error: error.message 
            });

    }
};

//DELETE PRODUCTS
exports.deleteProducts = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'product deleted successfully',
            product,
            status: 'success'
        });
    } catch (error) {
        console.error('Error deleting product:', error);

        res.status(500).json({
            message: 'error deleting product',
            error: error.message
        });
    }
};
