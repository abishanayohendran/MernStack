 const mongoose = require('mongoose');
 const express = require('express');
 const router = express.Router();
 const EmployeeModel = require('./employee');

 // Connecting to database
 const query = "mongodb://localhost:27017/University"

 mongoose.connect(query)
    .then(() => {
        console.log("Database connected sucessfully!");

    })
    .catch((error) => {
        console.log("Error connected to the database: " + error);
    });

    router .post('/save', async (requestAnimationFrame,res) => {
    
        try {
            const newEmployee = new EmployeeModel ({
                EMPLOYEE_ID: 1000,
                FIRST_NAME: "Kavi",
                LAST_NAME: "Snow",
                HIRE_DATE: "16-JUN-06",
                EMAIL: "ka@gmail.com",
                PHONE_NUMBER: "789.785.904",
            });

            const data = await newEmployee.save();
            res.status(201).send("Employee Data inserted sucessfully");

        } catch (error) {
            console.error("Error saving employee:",error);
            res.status(500).send("Internal Server Error")
            
        }
    });
    router .post('/save1', async (req,res) => {
        try{
            const newEmployee = new EmployeeModel();
        newEmployee.EMPLOYEE_ID = req.body.EMPLOYEE_ID;
        newEmployee.FIRST_NAME = req.body.FIRST_NAME;
        newEmployee.LAST_NAME = req.body.LAST_NAME;
        newEmployee.HIRE_DATE = req.body.HIRE_DATE;
        newEmployee.EMAIL = req.body.EMAIL;
        newEmployee.PHONE_NUMBER = req.body.PHONE_NUMBER;
        newEmployee.JOB_ID = req.body.JOB_ID;
        newEmployee.SALARY = req.body.SALARY;
            
         const data = await newEmployee.save();
            res.status(201).send("Employee Data inserted sucessfully");

        } catch (error) {
            console.error("Error saving employee:",error);
            res.status(500).send("Internal Server Error")
        }
    });

    router .get('/findall', async (req,res) => {
        try {
            const allEmployees = await EmployeeModel.find({});
            res.status(200).json(allEmployees);
        
        } catch (error) {
            console.error("Error retrieving all employees:", error);
            res.status(500).send("Internal Server Error");
        }

    });

    router .get('/findfirst', async (req,res) => {
        try {
            const firstEmployee = await EmployeeModel.findOne({});

            if (!firstEmployee) {
                return res.status(404).json({message:"No employees found"});
            }
            res.status(200).json(firstEmployee);
        
        } catch (error) {
            console.error("Error retrieving first employee:", error);
            res.status(500).send("Internal Server Error");
        }
  
    });

    
    router .delete('/deleteone/:firstname', async (req,res) => {
        try {
            const targetFirstName = req.params.firstname;

            const result = await EmployeeModel.deleteOne({ FIRST_NAME: targetFirstName});

            if (result.deletedCount === 0) {
                return res.status(404).json({message:"Employee not found to delete"});
            }

            res.status(200).json({message: "Employee sucessfully deleted"});
        
        } catch (error) {
            console.error("Error deleting employee:", error);
            res.status(500).send("Internal Server Error");
        }
  
    });


    router .delete('/delete', async (req,res) => {
           try {
            const empId = req.body.EMPLOYEE_ID;
            if (!empId) {
                 return res.status(404).json({message:"Missing required field: EMPLOYEE_ID"});
            }

            const deletedEmployee = await EmployeeModel.deleteOne({EMPLOYEE_ID:empId});

            if (!deletedEmployee) {
                return res.status(404).json({message:"Employee not found with that EMPLOYEE_ID"});
            }

            res.status(200).json({message: "Employee sucessfully deleted"});
        
        } catch (error) {
            console.error("Error deleting employee:", error);
            res.status(500).send("Internal Server Error");
        }
  
    });

      


 module.exports = router;
