const user = require('../Models/users');

//Create a user
exports.createUser = async (req, res) => {
    try {
        //Request body
        const { name, email, password, gender, phone, role, HasAdminAccess } = req.body;

        //check if all required feilds are provided
        if(!name || !email || !password || !gender || !phone) {
            return res.status(400).json({ message: 'please provide all required feilds'})
            }

            //EMAIL Check
            const existingUser = await user.findOne({ email: req.body.email});
            if (existingUser) {
                return res.status(400).json({ message: 'Email already exists'});
            }

            //phone number check
            const existingPhone = await user.findOne({ phone: req.body.phone});
            if (existingPhone) {
                return res.status(400).json({ message: 'Phone number already exists'});
            }

            //encrypt Password
            const salt  = await bcrypt.genSalt(20)
            const hashedPassword = await bcrypt.hash(req.body.password, salt);

            //Create new user
            const user = new User ({
                name: req.body.name,
                email: req.body.email,
                password: hashedPassword,
                gender: req.body.gender,
                phone: req.body.phone,
                role: req.body.role || 'user', //default role is user if not provided
                HasAdminAccess: req.body.HasAdminAccess || false
            });

            await user.save();
            res.status(200).json({ message: 'user created successfully', user });

        } catch (error) {
            res.status(500).json({ message: 'Error creating user', error: error.message});
        }

};

// Login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password} = req.body;

        //check if user exists
        const user = await user.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'user not found'})
        }

        //check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid password'})
        }

        //Generate token (you can use JWT or any other method)
        //const token = generateToken(user); // implement your token generation logic here

        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: user._id, role: user.role }, 'your_secret_key', { expiresIn: '1h' });

        res.status(200).json({ message: 'Login successful', token });      
    } catch (error) {
        res.status(500).json({ message: 'Error logging user in', error:error.message})
    }

}
