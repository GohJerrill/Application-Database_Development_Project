var express = require("express");
var db = require("./db-connections");

var app = express();

app.use(express.json());

app.use(express.static("./PUBLIC"));

/* GET METHOD *************************** */

app.route('/Status').get(function (req, res) {
    try {
        var sql = "SELECT * FROM vending_machine.status";

        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }

    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});


app.route('/payment_method').get(function (req, res) {
    try{

        var sql = "SELECT * FROM vending_machine.payment_method";
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });
    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }


    
});



app.route('/Items').get(function (req, res) {
    try{

        var sql = "SELECT * FROM vending_machine.item";
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });
    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }
    
});



app.route('/Items/:id').get(function (req, res) {
    try{

        var sql = "SELECT * FROM vending_machine.item WHERE item_id = ?";
        var BRUH = [req.params.id]
        
        db.query(sql,BRUH, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });
    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }
    
});


app.route('/Locations').get(function (req, res) {
    try{
        var sql = "SELECT * FROM vending_machine.location";
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });
    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});


app.route('/Machines').get(function (req, res) {
    try{
        var sql = `

        SELECT vending_machine.vending_machine_id, 
        location.school,
        location.block ,
        location.floor, 
        vending_machine.vendor_name,
        status.status_name
        FROM 
        vending_machine.vending_machine
        JOIN vending_machine.location
        ON vending_machine.location_id = location.location_id
        JOIN vending_machine.status
        ON vending_machine.status_id = status.status_id
    
        ORDER BY vending_machine_id `;
        
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }


});

    
app.route('/Vending_Payment/:id').get(function (req, res) {
    try{
        var sql = `
        SELECT vending_payment_id,
        vendor_name, 
        payment_name
        FROM 
        vending_machine.vending_payment
        JOIN vending_machine.vending_machine
        ON vending_payment.vending_id = vending_machine.vending_machine_id
    
        JOIN vending_machine.payment_method
        ON vending_payment.payment_id = payment_method.payment_id
        WHERE vending_payment.vending_id = ?
     `;
        var BRUH = [req.params.id]
        
        db.query(sql,BRUH, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

}); 


app.route('/Vending_Items/:id').get(function (req, res) {
    try{
        var sql = `
        SELECT vending_item_id,
        vending_item.vending_machine_id, 
        vending_machine.vendor_name, 
        item.item_name, 
        item.item_image,
        item.item_cost,
        item.availability
        FROM vending_machine.vending_item
        JOIN vending_machine.vending_machine
        ON vending_item.vending_machine_id = vending_machine.vending_machine_id
    
        JOIN vending_machine.item
        ON vending_item.item_id = item.item_id
        WHERE vending_item.vending_machine_id = ?
    
        `;
        var BRUH = [req.params.id]
        
        db.query(sql,BRUH, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }
}); 

/* ========================00========================================= */

app.route('/Items').post( function(req, res){
    try{
        var sql = "INSERT INTO vending_machine.item (item_name, item_cost, item_image, availability, item_quantity) VALUES (?, ?, ?, ?, ?)";
        var parameters = [req.body.item_name, req.body.item_cost, req.body.item_image, req.body.availability, req.body.item_quantity];
    
        db.query(sql, parameters, function(error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

}); 


app.route('/Locations').post( function(req, res){
  try{
      var sql = "INSERT INTO vending_machine.location (school, block, floor) VALUES (?, ?, ?)";
      var parameters = [req.body.school, req.body.block, req.body.floor];
  
      db.query(sql, parameters, function(error, result) {
          if (error) {
              if (error.code === 'ER_DUP_ENTRY') {
                res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
              } else if (error.code === 'ER_BAD_NULL_ERROR') {
                res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
              } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
              } else if (error.code === 'ER_PARSE_ERROR') {
                res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
              } else if (error.code === 'ECONNREFUSED') {
                res.status(500).json({ message: "Database connection refused. Please check the database server." });
              }
              else {
                console.error("Database error:", error); 
                res.status(500).json({ message: "A database error occurred.", error: error.message });
              }
            } else {
              res.json(result);
            }
          });

  }
  catch (err) {
    console.error("Unexpected server error:", err);
    res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
  }

}); 

app.route('/Items/:id').put(function (req, res) {
    try{
        var sql = "UPDATE vending_machine.item SET item_name = ?, item_cost = ?, item_image = ?, availability = ?, item_quantity = ? WHERE item_id = ?";
        var parameters = [
            req.body.item_name,
            req.body.item_cost,
            req.body.item_image,
            req.body.availability,
            req.body.item_quantity,
            req.params.id
        ];
    
        db.query(sql, parameters, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

}); 




app.route('/Items/:id').delete( function(req,res){
    try{
        var sql = "DELETE FROM vending_machine.item WHERE item_id = ?";
        var parameters = [req.params.id];
    
        db.query(sql,parameters, function(error,result){
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }
})

/* ============ DASHBOARD STUFF ================ */

app.route('/Dashboard_Vendings').get( function(req,res){
    try{
        var sql = `

        SELECT s.status_name, COUNT(vm.vending_machine_id) AS machine_count
        FROM vending_machine vm
        JOIN status s ON vm.status_id = s.status_id
        GROUP BY s.status_name;
    
        `;
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});

app.route('/Dashboard_Items').get( function(req,res){
    try{
        var sql = `

        SELECT 
        'Available' AS status, 
        SUM(CASE WHEN availability = 1 THEN 1 ELSE 0 END) AS count
        FROM item
        UNION
        SELECT 
        'Unavailable' AS status, 
        SUM(CASE WHEN availability = 0 THEN 1 ELSE 0 END) AS count
        FROM item;
    
        `;
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});

app.route('/Dashboard_Locations').get( function(req,res){
    try{
        var sql = `

        SELECT 
            school AS school_name, 
            COUNT(*) AS count 
        FROM 
            location 
        GROUP BY 
            school;
    
    
        `;
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});

app.route('/Dashboard_Sales').get( function(req,res){
    try{
        
        var sql = `
        SELECT * FROM vending_machine.sales2024;
        `;
    
        db.query(sql, function (error, result) {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                  res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
                } else if (error.code === 'ER_BAD_NULL_ERROR') {
                  res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
                } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                  res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
                } else if (error.code === 'ER_PARSE_ERROR') {
                  res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
                } else if (error.code === 'ECONNREFUSED') {
                  res.status(500).json({ message: "Database connection refused. Please check the database server." });
                }
                else {
                  console.error("Database error:", error); 
                  res.status(500).json({ message: "A database error occurred.", error: error.message });
                }
              } else {
                res.json(result);
              }
            });

    }
    catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }

});

/* ======================================== */

app.put('/Dashboard_Sales', (req, res) => {
    try {
        const updates = req.body;

        const sql = "UPDATE vending_machine.sales2024 SET Revenue = ? WHERE SalesID = ?";
        const promises = updates.map(update => {
            return new Promise((resolve, reject) => {
                db.query(sql, [update.Revenue, update.SalesID], (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                });
            });
        });

        Promise.all(promises)
            .then(results => {
                res.json({
                    Message: "Successfully updated all records",
                    AffectedRows: results.reduce((sum, result) => sum + result.affectedRows, 0),
                });
            })
            .catch(error => {
                console.error("Database error:", error);
                res.status(500).json({ Message: "Error updating records", error: error.message });
            });
    } catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
    }
});

/* ====================Reminder================================ */

app.route('/Reminder').get( function(req,res){
  try{
      
      var sql = `
      SELECT * FROM vending_machine.reminder;
      `;
  
      db.query(sql, function (error, result) {
          if (error) {
              if (error.code === 'ER_DUP_ENTRY') {
                res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
              } else if (error.code === 'ER_BAD_NULL_ERROR') {
                res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
              } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
              } else if (error.code === 'ER_PARSE_ERROR') {
                res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
              } else if (error.code === 'ECONNREFUSED') {
                res.status(500).json({ message: "Database connection refused. Please check the database server." });
              }
              else {
                console.error("Database error:", error); 
                res.status(500).json({ message: "A database error occurred.", error: error.message });
              }
            } else {
              res.json(result);
            }
          });

  }
  catch (err) {
    console.error("Unexpected server error:", err);
    res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
  }

});

app.route('/Reminder').post( function(req, res){
  try{
      var sql = "INSERT INTO vending_machine.reminder (Reminder_Name, Reminder_Description, Reminder_Priority) VALUES (?, ?, ?)";
      var parameters = [req.body.Reminder_Name, req.body.Reminder_Description, req.body.Reminder_Priority];
  
      db.query(sql, parameters, function(error, result) {
          if (error) {
              if (error.code === 'ER_DUP_ENTRY') {
                res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
              } else if (error.code === 'ER_BAD_NULL_ERROR') {
                res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
              } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
              } else if (error.code === 'ER_PARSE_ERROR') {
                res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
              } else if (error.code === 'ECONNREFUSED') {
                res.status(500).json({ message: "Database connection refused. Please check the database server." });
              }
              else {
                console.error("Database error:", error); 
                res.status(500).json({ message: "A database error occurred.", error: error.message });
              }
            } else {
              res.json(result);
            }
          });

  }
  catch (err) {
    console.error("Unexpected server error:", err);
    res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
  }

}); 


app.route('/Reminder/:id').delete( function(req,res){
  try{
      var sql = "DELETE FROM vending_machine.reminder WHERE Reminder_id = ?";
      var parameters = [req.params.id];
  
      db.query(sql,parameters, function(error,result){
          if (error) {
              if (error.code === 'ER_DUP_ENTRY') {
                res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
              } else if (error.code === 'ER_BAD_NULL_ERROR') {
                res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
              } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
                res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
              } else if (error.code === 'ER_PARSE_ERROR') {
                res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
              } else if (error.code === 'ECONNREFUSED') {
                res.status(500).json({ message: "Database connection refused. Please check the database server." });
              }
              else {
                console.error("Database error:", error); 
                res.status(500).json({ message: "A database error occurred.", error: error.message });
              }
            } else {
              res.json(result);
            }
          });

  }
  catch (err) {
    console.error("Unexpected server error:", err);
    res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
  }
})




app.route('/Reminder/:id').put(function (req, res) {
  console.log("Received Request Body:", req.body); 
  console.log("Received Params:", req.params);    

  try {
      var sql = `UPDATE vending_machine.reminder SET Reminder_Status = ? WHERE Reminder_id = ?`;
      var parameters = [
          req.body.Reminder_Status,
          req.params.id
      ];

      db.query(sql, parameters, function (error, result) {
        if (error) {
          if (error.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ message: "Duplicate entry. This item's data name and id is already present stop." });
          } else if (error.code === 'ER_BAD_NULL_ERROR') {
            res.status(400).json({ message: "Missing required fields. Please ensure all necessary data is provided." });
          } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            res.status(400).json({ message: "Foreign key for the other table not found. Check again, ok thanks bye." });
          } else if (error.code === 'ER_PARSE_ERROR') {
            res.status(400).json({ message: "Invalid SQL syntax. Please check your query." });
          } else if (error.code === 'ECONNREFUSED') {
            res.status(500).json({ message: "Database connection refused. Please check the database server." });
          }
          else {
            console.error("Database error:", error); 
            res.status(500).json({ message: "A database error occurred.", error: error.message });
          }
        } else {
          res.json(result);
        }
      });
  } catch (err) {
      console.error("Unexpected server error:", err);
      res.status(500).json({ Message: "Unexpected Server Error please check", error: err.message });
  }
});






app.listen(8081, "127.0.0.1");
console.log("web server running @ http://127.0.0.1:8081");