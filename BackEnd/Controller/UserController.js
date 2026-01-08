const Userservice = require("../services/UseService");

const User = require("../Models/UserModels");
const bcrypt = require("bcryptjs");
const generatetocken = require("../config/jwttocken");

const UserReg = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      gender,
      dob,
      address,
      qualification,
      workposition,
      email,
      password,
    } = req.body;

    if (
      !firstname ||
      !lastname ||
      !gender ||
      !dob ||
      !address ||
      !qualification ||
      !workposition ||
      !email ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are Must" });
    }
    const emailexist = await Userservice.findUserbyEmail(email);
    if (emailexist) {
      return res.status(400).json({ message: "user with email already exist" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, salt);
    const {aid} = req.params;
    const user = await Userservice.createuser({
      firstname,
      lastname,
      workposition,
      email,
      gender,
      dob,
      password: hashedpassword,
      qualification,
      address,
      admin: aid,
    });

    const token = generatetocken({ id: user._id });

    return res.json({
      firstname: user.firstname,
      lastname: user.lastname,
      address: user.address,
      gender: user.gender,
      dob: user.dob,
      qualification: user.qualification,
      workposition: user.workposition,
      email: user.email,
      admin: user.admin,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while Registering" });
  }
};

const getallUser = async (req, res) => {
  try {
    const {id}=req.params
    const Alluser = await Userservice.findAlluser(id);
    if (!Alluser || Alluser.length===0) {
     return  res.status(400).json({ message: "no users found" });
    }
    return res.json(Alluser);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "canot get all users" });
  }
};
const getuserbyid = async (req, res) => {
  try {
    const userid = req.params.id;

    const user = await Userservice.findUserbyId(userid);
    if (!user) {
      return res.status(400).json({ message: "use with this id not found" });
    }

    return res.json(user);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "error while getting user" });
  }
};

const updateuser = async (req, res) => {
  try {
    const userid = req.params.id;
    const update = req.body;

    if (update.password) {
      delete update.password;
      return res.json({ message: "password updation not allowed" });
    }

    const user = await Userservice.finduserbyidandupdate(userid, update, {
      new: true,
    });
    console.log("Updated user:", user);

    if (!user) {
      return res.status(400).json({ message: "canot find user with this id" });
    }
    return res.json({ message: "update successfull", user });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while updating" });
  }
};

const userdelete = async (req, res) => {
  try {
    const userid = req.params.id;

    const udelete = await Userservice.deleteuser(userid);
    if (!udelete) {
      return res.json({ message: "no user with this id is foound" });
    }
    return res.json({ message: "successfully delete user", udelete });
  } catch (error) {
    console.log(error, "error while deleting the user");
  }
};

const viewtask = async (req, res) => {
  try {
    const userid = req.params.id;
    // const user=req.body
    const task = await Userservice.userviewtask(userid);
    if (!task || task.length === 0) {
      return res.json({ message: "no task with this user id found" });
    }
    return res.json(task);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while geting task data" });
  }
};
const userviewtaskofproject = async (req, res) => {
  try {
    const { userId, projectId } = req.params;

    const task = await Userservice.userviewprojecttasks(userId, projectId);
    if (!task || task.length === 0) {
      return res.json({
        message: "no task of this project for this user is found",
      });
    }
    return res.json({ task, message: "Tasks for this user" });
  } catch (error) {
    console.log(error);
    return res.json({ message: "error while getting data" });
  }
};
const userupdatetaskstatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { _id, ...update } = req.body;
    const task = await Userservice.userupdatestatus(id, update, { new: true });
    if (!task) {
      return res.json({ message: "task with this id is not found" });
    }
    return res.json({ message: "task status is updated successfully", task });
  } catch (error) {
    console.log(error, "errror while updating status");
  }
};

module.exports = {
  UserReg,
  getallUser,
  getuserbyid,
  updateuser,
  viewtask,
  userdelete,
  userviewtaskofproject,
  userupdatetaskstatus,
};
