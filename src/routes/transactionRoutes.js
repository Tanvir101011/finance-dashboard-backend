const express = require('express');
const router = express.Router();

// Import all functions at once from the controller
const { 
    createTransaction, 
    getTransactions, 
    getSummary, 
    updateTransaction, 
    deleteTransaction 
} = require('../controllers/transactionController');

const mockAuth = require('../middleware/mockAuth');
const authorize = require('../middleware/authorize');

// Set user details/role for all routes below
router.use(mockAuth); 

// 1. Dashboard Summary (Accessible by all roles)
router.get('/summary', authorize('Admin', 'Analyst', 'Viewer'), getSummary);

// 2. View All Transactions (Accessible by all roles)
router.get('/', authorize('Admin', 'Analyst', 'Viewer'), getTransactions);

// 3. Create Transaction (Admin only)
router.post('/', authorize('Admin'), createTransaction);

// 4. Update Transaction (Admin only)
router.put('/:id', authorize('Admin'), updateTransaction);

// 5. Delete Transaction (Admin only)
router.delete('/:id', authorize('Admin'), deleteTransaction);

module.exports = router;