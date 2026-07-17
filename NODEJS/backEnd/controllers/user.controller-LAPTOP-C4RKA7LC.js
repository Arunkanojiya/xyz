import { asyncHandler } from "../utility/asyncHandler.js";
import { ApiError } from "../utility/ApiError.js";
import { User } from "../models/ecommerce/user.models.js";
import { uploadOnCloudinary } from "../cloudinary.js";
import { ApiResponse } from "../utility/ApiResponse.js";
import jwt from "jsonwebtoken";
import { subscribe } from "moongose/routes/users.js";


const generateAccessAndRefreshToken =  async(userId) => {
  try {
     const user = await User.findById(userId)
     const accessToken = user.generateAccessToken()
     const refreshToken = user.generateRefreshToken()

     user.refreshToken = refreshToken
     await user.save({validateBeforeSave:false})

     return {accessToken,refreshToken}
  } catch (error) {
    throw new ApiError(500,"Something went wrong while generating referesh and access token")
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, username, email, password } = req.body;
 

  //here we check that user pass empty string or not
  if ([fullname, username, email, password].some((field) => field ? field.trim() === "" : true)) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }]
  });

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists");
  }

  console.log('Files:', req.files);

  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  let coverImageLocalPath;
  if (req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0) {
    coverImageLocalPath = req.files.coverImage[0].path;
  }

  console.log('Avatar Local Path:', avatarLocalPath);
  console.log('Cover Image Local Path:', coverImageLocalPath);

  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar file is required");
  }

  try {
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    let coverImage;
    if (coverImageLocalPath) {
      coverImage = await uploadOnCloudinary(coverImageLocalPath);
    }

    if (!avatar) {
      throw new ApiError(400, "Avatar file is required");
    }

    const user = await User.create({
      fullname,
      avatar: avatar.url,
      coverImage: coverImage?.url || "",
      email,
      password,
      username: username.toLowerCase()
    });

    const createdUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    if (!createdUser) {
      throw new ApiError(500, "Something went wrong when user is registered");
    }

    return res.status(201).json(
      new ApiResponse(200, createdUser, "User registered successfully")
    );
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    throw new ApiError(500, "Error uploading files");
  }
});

const loginUser = asyncHandler(async (req, res) => {
  // req body -> data
  // username or email
  // find the user
  //check the password
  //access and refresh token
  //send cookie
  const { email ,username, password } = req.body

  if(!(username || email)){
    throw new ApiError(400,"Username or Email is required")
  }

  const user = await User.findOne({
    $or: [{ email }, { username }],
  })

  if(!user){
    throw new ApiError(404,"User doesnot exist")
  }

  const isPasswordValid = await user.isPasswordCorrect(password)

  if(!isPasswordValid ){
    throw new ApiError(401,"Invalid user credentials")
  }

 const {accessToken,refreshToken} = await generateAccessAndRefreshToken(user._id)

 const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

 const options = {
  httpOnly : true,
  secure : true,
 }

 return res
 .status(200)
 .cookie("accessToken",accessToken,options)
 .cookie("refreshToken",refreshToken,options)
 .json(
    new ApiResponse(
      200,
      {
        user:loggedInUser,accessToken,refreshToken
      },
      "User logged in Successfully"
    )
 )
})

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        refreshToken: undefined
      }
    },
    {
      new: true
    }
  );
  const options = {
    httpOnly: true,
    secure: true,
  };

  res.clearCookie("accessToken", options);
  res.clearCookie("refreshToken", options);

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "User logged out"));
});

const refreshAccessToken = asyncHandler( async (req,res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if(!incomingRefreshToken){
      throw new ApiError(401,"unauthorized request")
    }

   try {
    const decodedToken = jwt.verify(incomingRefreshToken,
       process.env.REFRESH_TOKEN_SECRET,
     )
 
     const user = await User.findById(decodedToken?._Id)
 
     if(!user){
       throw new ApiError(401,"Invalid refreshToken")
     }
 
     if(incomingRefreshToken !== user?.refreshToken){
       throw new ApiError(401," refreshToken s expired or used")
 
     }
 
     const options = {
       httpOnly:true,
       secure:true
     }
 
     const {accessToken,newRefreshToken} = await generateAccessAndRefreshToken(user._id)
 
     return res
     .status(200)
     .cookie("accessToken",accessToken,options)
     .cookie("refreshToken",newRefreshToken,options)
     .json(
       new ApiResponse (
         200,
         {
           accessToken,refreshToken: newRefreshToken,
        },
         "Access Token refreshed "
       )
     )
 
   } catch (error) {
      throw new ApiError( 401, error?.message || "Invalid refreshToken")
   }
});

const changeCurrentPassword = asyncHandler( async (req,res) => {
    const {oldPassword,newPassword} = req.body;
    const user = await User.findById(req.user?._id);

    const isPasswordCorrect =  await user.isPasswordCorrect(oldPassword);
    if(!isPasswordCorrect){
      throw new ApiError(401,"Invalid old password")
    }

    user.password = newPassword
    await user.save({ validateBeforeSave:false})

    return res
    .status(200)
    .json(new ApiResponse(200,{},"Password changed successfully"))
})

const gerCurrentUser = asyncHandler( async (req,res) => {
   return res
   .status(200)
   .json(200,req.user,"current user fetched successfully")
})

const updateAccountDetail = asyncHandler(async(req,res) => {
  const {fullname , email} = req.body
  
  if(!(fullname || email)){
    throw new ApiError(400,"Please provide either fullname or email")
  }

  const user = await User.findById(
    req.user?._id,
    {
        $set:{
          fullname:fullname,
          email:email
        }
    },
    {
      new:true
    }

  ).select("-password")

  return res
  .status(200)
  .json(new ApiResponse(200,user,"Account details updated successfully"))

})

const updateUserAvatar = asyncHandler(async(req,res) => {
  
 const avatarLocalPath = req.file?.path

 if(!avatarLocalPath){
  throw new ApiError(400,"Please provide an avatar")
 }

 const avatar = await uploadOnCloudinary(avatarLocalPath)

  if(!avatar.url){
    throw new ApiError(400,"Error while uploading on avatar")
  }


 const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
      $set:{
        avatar:avatar.url
      }
    },
    {
      new:true
    }
    ).select("-password")

    return res.status(200)
     .json( new ApiResponse(200, user ,"Avatar updated successfully"))

})
const updateUserCoverImage = asyncHandler(async(req,res) => {
  
  const coverImageLocalPath = req.file?.path
 
  if(!coverImageLocalPath){
   throw new ApiError(400,"Please provide an cover image")
  }
 
  const coverImage = await uploadOnCloudinary(coverImageLocalPath)
 
   if(!coverImage.url){
     throw new ApiError(400,"Error while uploading on coverImage")
   }
 x
 
   const user = await User.findByIdAndUpdate(
     req.user?._id,
     {
       $set:{
         coverImage:coverImage.url
       }
     },
     {
       new:true
     }
     ).select("-password")
     
     return res.status(200)
     .json( new ApiResponse(200, user ,"Cover image updated successfully"))
 })

 const getUserChannelProfile = asyncHandler(async(req,res) => {
   const {username} = req.params

   if(!username?.trim()){
    throw new ApiError(400,"Please provide a username")
   }

   const channel = await User.aggregate([
    {
      $match:{
        username : username?.toLowerCase()
      }
    },
    {
      $lookup:{
        from: "subscription",
        localField:"_id",
        foreignField:"channel",
        as:"subscribedTo"
      }
    },
    {
      $lookup:{
        from: "subscriptions",
        localField:"_id",
        foreignField:"subscriber",
        as:"subscribers"
      }
    },
    {
      $addFields:{
          subscribersCount:{
            $size:"$subscribers"
          },
          channelsSubscribedToCount:{
              $size:"$subscribers"
          },
          isSubscribed: {
            $cond:{
              if:{$in: [req.user?._id,"$subscribers.subscriber"]},
              then:true,
              else:false
            }
          }
      }
    },
    {
      $project:{
        fullname:1,
        username:1,
        subscribersCount:1,
        channelsSubscribedToCount:1,
        isSubscribed:1,
        avatar:1,
        coverImage:1,
        email:1,
      }
    }
   ])

   if(!channel?.length){
    throw new ApiError(404,"Channerl does not exists")
   }

   return res
   .status(200)
   .json(
    new ApiResponse(200,channel[0],"User channel fetched successfully")
   )
 })

export { registerUser,loginUser,logoutUser,refreshAccessToken , changeCurrentPassword , gerCurrentUser,updateAccountDetail, updateUserAvatar,updateUserCoverImage, getUserChannelProfile};
