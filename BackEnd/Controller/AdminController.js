const Adminservice = require("../services/AdminServices");
const generatetocken = require("../config/jwttocken");
const bcrypt = require("bcryptjs");
// const user=require('../Models/UserModels')
// const Admin = require('../Models/Adminmodels')

//registration and profile management
const adminregistration = async (req, res) => {
  try {
    const { firstname, lastname, gender, companyname, email, password } =
      req.body;

    if (
      !firstname ||
      !lastname ||
      !gender ||
      !companyname ||
      !email ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const exist = await Adminservice.findAdminbyemail(email);
    if (exist) {
      return res.json({ message: "Admin with this email is already exist" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const admin = await Adminservice.createAdmin({
      firstname,
      lastname,
      gender,
      companyname,
      email,
      password: hashedPassword,
    });
    const token = generatetocken(admin._id);
    res.json({
      id: admin._id,
      firstname: admin.firstname,
      lastname: admin.lastname,
      gender: admin.gender,
      email: admin.email,
      token,
    });
  } catch (error) {
    return res.status(200).send({ error: error.message });
  }
};
const getAlladmin = async (req, res) => {
  try {
    const alladmindata = await Adminservice.findAllAdmin();
    if (!alladmindata) {
      res.status(400), json({ message: "No Admin is found" });
    }
    res.json({ alladmindata });
  } catch (error) {
    console.log(error);
    res.json({ message: "error while geting Admin data" });
  }
};

const getadminbyid = async (req, res) => {
  try {
    const adminid = req.params.id;
    const admin = await Adminservice.findAdminbyId(adminid);
    console.log(admin._id);
    if (!admin) {
      res.status(400).json({ message: "Admin with this id not found" });
    }
    res.json(admin);
  } catch (error) {
    console.log(error);
    res.json({ message: "Error while loading admin by id" });
  }
};

const updateAdmin = async (req, res) => {
  try {
    const adminid = req.params.id;
    const update = req.body;

    if (update.password) {
      res.status(200).json({ message: "password update is not allowed" });
    }
    const Admin = await Adminservice.findAdminbyidandUpdate(adminid, update, {
      new: true,
    });
    if (!Admin) {
      res.status(400).json({ message: "no Admin is found" });
    }

    res.json({ message: "Admin update successfull", Admin });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error while Updating" });
  }
};
//project crud operation

//Admin Add new project

const AddProject = async (req, res) => {
  try {
    const { projectname, assigning_date, duedate, discription, technologies } =
      req.body;
    const { id } = req.params;
    if (
      !projectname ||
      !assigning_date ||
      !duedate ||
      !discription ||
      !technologies
    ) {
      return res.status(400).json({ message: "every fiels is must" });
    }
    const project = await Adminservice.createproject({
      projectname,
      assigning_date,
      duedate,
      discription,
      technologies,
      admin: id,
    });
    return res.json({ project, message: "the data added successfullt" });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while adding new project" });
  }
};

const getprojectbyid = async (req, res) => {
  try {
    const projectid = req.params.id;
    const project = await Adminservice.findprojectbyid(projectid);
    if (!project) {
      return res
        .status(400)
        .json({ message: "no data with this project id available" });
    }
    return res.json(project);
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ message: "error while getting project data" });
  }
};

const getallprojects = async (req, res) => {
  const project = await Adminservice.allprojects();
  if (!project) {
    return res.json({ message: "no projects found" });
  }
  return res.json({ message: "all projects is here", project });
};
const getadminprojects = async (req, res) => {
  const { id } = req.params;
  const project = await Adminservice.projectuderadmin(id);
  if (!project) {
    return res.json({ message: "no projects under this admin" });
  }
  return res.json({ project, message: "projects under admin" });
};
const deleteproject = async (req, res) => {
  try {
    const projectid = req.params.id;
    const project = await Adminservice.deleteproject(projectid);
    if (!project) {
      return res
        .status(400)
        .json({ message: "no project with this id is found" });
    }
    return res.json({ message: "deleting this project" });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "error ehile deleteing project" });
  }
};
const updateProject = async (req, res) => {
  try {
    const projectid = req.params.id;
    const update = req.body;

    const project = await Adminservice.updateproject(projectid, update, {
      new: true,
    });

    if (!project) {
      return res.json({ message: "no project with this id is found" });
    }
    return res.json({ message: "update Project successfully", project });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while updating" });
  }
};
const Addtask = async (req, res) => {
  try {
    const {
      task_title,
      task_assign_date,
      duedate,
      status,
      priority,
      projectId,
      assigned_to,
      assign_from,
    } = req.body;

    if (
      !task_title ||
      !task_assign_date ||
      !duedate ||
      !status ||
      !priority ||
      !assigned_to ||
      !projectId ||
      !assign_from
    ) {
      return res.json({ message: "all fields are needed" });
    }
    //  const {userid,adminId}=req.params.id

    const task = await Adminservice.Addtasks({
      task_title,
      task_assign_date,

      duedate,
      status,
      priority,
      assign_from: assign_from,
      project: projectId,

      assigned_to: assigned_to,
    });

    if (!task) {
      return res.json({ message: "cannot upload new data" });
    }
    return res.json({ message: "data successfully added", task });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while Adding new data" });
  }
};
const findtaskbyid = async (req, res) => {
  try {
    const taskid = req.params.id;
    const task = await Adminservice.findtaskbyid(taskid);
    if (!task) {
      res.json({ message: "not task with this id is found" });
    }
    return res.json(task);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while getting data" });
  }
};
const deletetask = async (req, res) => {
  try {
    const taskid = req.params.id;
    const deletetask = await Adminservice.deletetask(taskid);
    if (!deletetask) {
      res.json({ message: "cannot find task by this id" });
    }
    return res.json({ message: "task successfully deleted " });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while Deleting" });
  }
};
const updatetask = async (req, res) => {
  try {
    let taskid = req.params.id;
    taskid = taskid.trim();
    const update = req.body;
    const task = await Adminservice.updatetask(taskid, update, { new: true });

    if (!task) {
      res.json({ message: "cannot find data" });
    }
    res.json({ task, message: "update project successfully" });
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Error while updating" });
  }
};
const projcttask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Adminservice.viewprojectandtask(id);
    if (!task) {
      return res.json({ meessage: "No Tasks found" });
    }
    return res.json({ message: "Tasks are found", task });
  } catch (error) {
    console.log(error);
    return res.json({ messagee: "Error while geting tasks" });
  }
};

module.exports = {
  adminregistration,
  getAlladmin,
  getadminbyid,
  updateAdmin,
  AddProject,
  getprojectbyid,
  deleteproject,
  updateProject,
  Addtask,
  findtaskbyid,
  deletetask,
  updatetask,
  getallprojects,
  projcttask,
  getadminprojects,
};
