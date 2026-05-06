const Customer = require("../models/customer");

exports.create = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;

    if (!name || !email || !phone || !company) {
      return res.status(400).json({ msg: "All customer fields are required" });
    }

    const customer = await Customer.create({ name, email, phone, company });
    res.status(201).json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getAll = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Customer not found" });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.delete = async (req, res) => {
  try {
    const removed = await Customer.findByIdAndDelete(req.params.id);
    if (!removed) {
      return res.status(404).json({ msg: "Customer not found" });
    }
    res.json({ msg: "Deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};