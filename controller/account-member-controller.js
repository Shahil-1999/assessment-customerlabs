const { AccountMember } = require("../models/index");


const addMember = async (req, res) => {
  try {
    const member = await AccountMember.create(req.body);
    res.status(201).json({ success: true, member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMembers = async (req, res) => {
  try {
    const members = await AccountMember.findAll();
    res.json({ success: true, members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const removeMember = async (req, res) => {
  try {
    await AccountMember.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Account member removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addMember, getMembers, removeMember };

