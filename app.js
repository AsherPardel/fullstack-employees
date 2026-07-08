import express from "express";
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";
const app = express();
//
//
app.use(express.json());
//
//
export default app;
//
//
app.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});
//
//
app.get("/employees", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});
//
//
app.post("/employees", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Missing employee info");
  }
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res.status(400).send("bruh you forgot a field");
  } else {
    const newEmployee = await createEmployee({ name, birthday, salary });
    return res.status(201).send(newEmployee);
  }
});
//
//
app.get("/employees/:id", async (req, res) => {
  const employee = await getEmployee(req.params.id);
  if (!employee) {
    return res.status(404).send("aye who tf you lookin for he ain't here");
  } else {
    return res.send(employee);
  }
});
//
//
app.delete("/employees/:id", async (req, res) => {
  const removeEmployee = await deleteEmployee(req.params.id);
  if (!removeEmployee) {
    return res.status(404).send("hes already gone or wasnt here to begin with");
  } else {
    return res.status(204).send(removeEmployee);
  }
});
//
//
app.put("/employees/:id", async (req, res) => {
  const reviseEmployee = await updateEmployee(req.params.id);
  if (!req.body) {
    return res.status(400).send("cant process no info");
  }
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required field");
  }
  if (!reviseEmployee) {
    return res.status(404).send("employee does not exist");
  } else {
    return res.status(200).send(reviseEmployee);
  }
});
// TODO: this file!
