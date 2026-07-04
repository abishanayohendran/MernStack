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

 module.exports = router;
