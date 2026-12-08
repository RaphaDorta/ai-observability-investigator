const express = require("express");

const app = express();

const port = 3000;

let nextCustomerId = 4;

const customers = [
    { id: 1, name: "John Doe", email: "john.doe@example.com", city: "New York", active: true },
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com", city: "Los Angeles", active: false },
    { id: 3, name: "Alice Johnson", email: "alice.johnson@example.com", city: "Chicago", active: true },
];

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "ai-observability-investigator",
        version: "0.1.0"
    });
});

app.get("/customers", (req, res) => {
    res.json(customers);
});

app.get("/customers/:id", (req, res) => {
    const customerId = Number(req.params.id);
    // Customer IDs must be positive integers.
    if (!Number.isInteger(customerId) || customerId <= 0) {
        return res.status(400).json({ 
            message: "Invalid customer ID" 
        });
    }

    const customer = customers.find(customer => customer.id === customerId);

    if (!customer) {
        return res.status(404).json({ 
            message: "Customer not found" 
        });
    }

    res.json(customer);
});

app.use(express.json());
app.post("/customers", (req, res) => {
    if (
        Array.isArray(req.body) || 
        req.body === null || 
        typeof req.body !== "object" 
    ) {
        return res.status(400).json({ 
            message: "Invalid request body" 
        });
    }

    const { name, email, city, active } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ 
            message: "Invalid customer name" 
        })
    }

    if (typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({ 
            message: "Invalid customer email" 
        })
    }

    if (typeof city !== "string" || city.trim() === "") {
        return res.status(400).json({ 
            message: "Invalid customer city" 
        })
    }

    if (typeof active !== "boolean") {
        return res.status(400).json({ 
            message: "Invalid customer active status" 
        })
    }
    
    const newCustomer = {
        id: nextCustomerId++,
        name: name.trim(),
        email: email.trim(),
        city: city.trim(),
        active: active
    };

    customers.push(newCustomer);

    res.status(201).json(newCustomer);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);  
});
