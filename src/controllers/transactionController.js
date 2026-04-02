const Transaction = require('../models/Transaction');

// Create a new transaction linked to the logged-in user
exports.createTransaction = async (req, res) => {
    try {
        const { amount, type, category, description } = req.body;

        // Simple check for mandatory fields
        if (!amount || !type || !category) {
            return res.status(400).json({ 
                success: false, 
                message: "Amount, type, and category are required." 
            });
        }

        const transaction = await Transaction.create({
            userId: req.user.id, 
            amount,
            type,
            category,
            description
        });

        res.status(201).json({ success: true, data: transaction });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Fetch all transactions with optional filters (category/type)
exports.getTransactions = async (req, res) => {
    try {
        let query = {};
        if (req.query.category) query.category = req.query.category;
        if (req.query.type) query.type = req.query.type;

        const transactions = await Transaction.find(query);
        res.status(200).json({ 
            success: true, 
            count: transactions.length, 
            data: transactions 
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Calculate dashboard totals (Income, Expense, Balance)
exports.getSummary = async (req, res) => {
    try {
        const transactions = await Transaction.find();

        const summary = transactions.reduce((acc, item) => {
            if (item.type === 'Income') acc.totalIncome += item.amount;
            else acc.totalExpense += item.amount;
            return acc;
        }, { totalIncome: 0, totalExpense: 0 });

        res.status(200).json({
            success: true,
            totalIncome: summary.totalIncome,
            totalExpense: summary.totalExpense,
            netBalance: summary.totalIncome - summary.totalExpense
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Update record by ID
exports.updateTransaction = async (req, res) => {
    try {
        let transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }

        transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: transaction });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Remove record from database
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }

        await transaction.deleteOne();
        res.status(200).json({ 
            success: true, 
            message: "Transaction deleted successfully" 
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};