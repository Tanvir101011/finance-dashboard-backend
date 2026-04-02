const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: {type: Number, 
    required: [true, "Amount zaroori hai"],
    min: [1, "Amount 0 se bada hona chahiye"]},
    type: { type: String, enum: ['Income', 'Expense'], required: true },
    category: { type: String, required: true },
    description: { type: String },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);