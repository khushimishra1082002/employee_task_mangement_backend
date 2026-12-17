const express = require("express");
const { getAllTasksController,createTaskController,assignTaskController,getSingleTaskController,
    updatetaskController,deleteTaskController,removeTaskAssignment
 } = require("../../controller/taskController");
const authtoken = require("../../middleware/authMiddleware");
const roles = require("../../middleware/rolesMiddleware");
const router = express.Router();

router.get("/getAllTask", getAllTasksController);
router.get('/getSingleTask/:id',getSingleTaskController);
router.post(
  "/createtasks",
  authtoken,roles(["admin", "subadmin"]),
  createTaskController
);
router.put(
  '/assigntask/:taskId',
  authtoken,
  roles(["admin", "subadmin"]),
  assignTaskController
);
router.put('/updatetask/:id',authtoken, roles(["admin", "subadmin"]),updatetaskController);
router.patch("/remove-assignment/:id",authtoken,roles(["admin", "subadmin"]), removeTaskAssignment);
router.delete('/deletetask/:id',authtoken,roles(["admin", "subadmin"]) , deleteTaskController); 

module.exports = router;
