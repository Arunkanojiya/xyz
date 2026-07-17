import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

// const signup = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         const user = await User.findOne({ email });

//         if (user) {
//             return res.status(400).json({ message: "Email already exists" });
//         }

//         const hashPassword = await bcrypt.hash(password, 10)

//         const newUser = new User({ 
//             name,
//             email,
//             password: hashPassword  });
        

//         await newUser.save();

//         res.status(200).json({
//             message: "Signup successfully",
//             success: true
//         })

//     } catch (error) {
//         res.status(400).json({
//             message: "Internal server error",
//             success: false
//         })
//     }
// }

// const login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const user = await User.findOne({ email });

//         if (!user) {
//             return res.status(400).json({ message: "Email does not exist" });
//         }

//         const isEqualPass = await bcrypt.compare(password, user.password)
//         if (!isEqualPass) {
//             res.status(400).json({
//                 message: "Password does not matched",
//                 success: false
//             })
//         }

//         const token = jwt.sign({email : user.email , _id : user._id},
//             process.env.JWT_SECRET,
//             {expiresIn: '24h'}
//         )


//         res.status(200).json({
//             message: "Login Successfully",
//             success: true,
//             token,
//             name:user.name
//         })

//     } catch (error) {
//         res.status(400).json({
//             message: "Internal server error",
//             success: false
//         })
//     }
// }
// export {
//     signup,
//     login
// }



// ------------------ Signup ------------------
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ 
      name,
      email,
      password: hashPassword  
    });

    await newUser.save();

    const token = jwt.sign(
      { email: newUser.email, _id: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(201).json({
      message: "Signup successfully",
      success: true,
      token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// ------------------ Login ------------------
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email does not exist" });
    }

    const isEqualPass = await bcrypt.compare(password, user.password);
    if (!isEqualPass) {
      return res.status(400).json({
        message: "Password does not match",
        success: false,
      });
    }

    const token = jwt.sign(
      { email: user.email, _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      message: "Login Successfully",
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
     console.error("Login error:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export {
    signup,
    login
}