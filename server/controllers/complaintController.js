const Complaint = require('../models/Complaint');

// @desc    Get complaints (Admin: all, User: own) with optional filters
// @route   GET /api/complaints
const getComplaints = async (req, res, next) => {
  try {
    const filter = {};

    if (req.user.role !== 'admin') {
      filter.createdBy = req.user._id;
    }

    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    if (req.query.priority && req.query.priority !== 'All') {
      filter.priority = req.query.priority;
    }
    if (req.query.search) {
      const regex = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { location: regex }];
    }

    const complaints = await Complaint.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single complaint by ID
// @route   GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate(
      'createdBy',
      'name email'
    );

    if (!complaint) {
      res.status(404);
      throw new Error('Complaint not found');
    }

    if (
      req.user.role !== 'admin' &&
      complaint.createdBy?._id?.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error('Not authorized to view this complaint');
    }

    res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new complaint
// @route   POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category, location, priority } = req.body;

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      priority,
      status: 'Pending',
      createdBy: req.user._id,
    });

    const populated = await complaint.populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a complaint (Admin: status/priority/remarks; User: own pending details)
// @route   PUT /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      res.status(404);
      throw new Error('Complaint not found');
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = complaint.createdBy?.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      res.status(403);
      throw new Error('Not authorized to update this complaint');
    }

    let updates = {};
    if (isAdmin) {
      const allowedAdminFields = [
        'title',
        'description',
        'category',
        'location',
        'priority',
        'status',
        'adminRemarks',
      ];
      allowedAdminFields.forEach((field) => {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
      });
    } else {
      if (complaint.status !== 'Pending') {
        res.status(403);
        throw new Error('Only pending complaints can be edited by students');
      }
      const allowedUserFields = ['title', 'description', 'category', 'location', 'priority'];
      allowedUserFields.forEach((field) => {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
      });
    }

    const updated = await Complaint.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a complaint (Admin: any; User: own pending)
// @route   DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      res.status(404);
      throw new Error('Complaint not found');
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = complaint.createdBy?.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      res.status(403);
      throw new Error('Not authorized to delete this complaint');
    }

    if (!isAdmin && complaint.status !== 'Pending') {
      res.status(403);
      throw new Error('Only pending complaints can be deleted by students');
    }

    await complaint.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComplaints,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
};
