const { AccountMember } = require("../models/index");


const addMember = async (req, res) => {
  try {
    const now = new Date();
    const payload = {
      ...req.body,
      created_at: now,
      updated_at: now
    };
    const member = await AccountMember.create(payload);
    res.status(201).json({ success: true, member });
  } catch (error) {
    console.error('AccountMemberController addMember error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMembers = async (req, res) => {
  try {
    const members = await AccountMember.findAll();
    res.json({ success: true, members });
  } catch (error) {
  console.error('AccountMemberController getMembers error:', error);
  res.status(500).json({ success: false, message: error.message });
  }
};

const removeMember = async (req, res) => {
  try {
    await AccountMember.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Account member removed' });
  } catch (error) {
  console.error('AccountMemberController removeMember error:', error);
  res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addMember, getMembers, removeMember };

