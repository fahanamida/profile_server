const User=require('../Models/profileModel')

exports.createProfile = async (req, res) => {
  try {
    const { name, email, phoneNumber, address } = req.body;
    const image = req.file ? req.file.path : "";
    const user = new User({
      name,
      email,
      phoneNumber,
      address,
      image
    });
    await user.save();
    res.status(201).json({
      message: "Profile created successfully",
      data: user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL PROFILES
exports.getAllProfiles = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update profile
exports.updateProfile = async (req, res) => {
  try {

    const updateData = {
      name: req.body.name,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      address: req.body.address
    };

    // image upload cheythal image update cheyyum
    if (req.file) {
      updateData.image = req.file.path;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET SINGLE PROFILE
exports.getProfileById = async (req, res) => {
  try {

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

//  DELETE PROFILE
exports.deleteProfile = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Profile deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};