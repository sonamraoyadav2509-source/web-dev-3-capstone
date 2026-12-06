
import mongoose from 'mongoose';
import { Resource, Enrollment, Course } from '../models/index.js';

// ================= GET RESOURCES =================

export async function resources(req, res) {
  const filter = {};

  if (req.query.courseId) {
    if (!mongoose.isValidObjectId(req.query.courseId)) {
      return res.status(400).json({
        message: 'Invalid course ID'
      });
    }

    filter.course = req.query.courseId;
  }

  const items = await Resource.find(filter)
    .populate('uploadedBy', 'name')
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    resources: items
  });
}

// ================= CREATE RESOURCE =================

export async function createResource(req, res) {
  const { title, description, courseId } = req.body;

  if (!title?.trim()) {
    return res.status(400).json({
      message: 'Resource title is required'
    });
  }

  if (!req.file) {
    return res.status(400).json({
      message: 'Please upload a PDF or image file'
    });
  }

  let course = null;

  if (courseId) {
    if (!mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({
        message: 'Invalid course ID'
      });
    }

    course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      });
    }

    if (
      req.user.role !== 'admin' &&
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: 'You cannot add resources to this course'
      });
    }
  }

  const resource = await Resource.create({
    title: title.trim(),
    description,
    fileUrl: `/uploads/${req.file.filename}`,
    fileType: req.file.mimetype,
    course: course?._id,
    uploadedBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Resource uploaded successfully',
    resource
  });
}

// ================= DELETE RESOURCE =================

export async function deleteResource(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: 'Invalid resource ID'
    });
  }

  const resource = await Resource.findById(req.params.id);

  if (!resource) {
    return res.status(404).json({
      message: 'Resource not found'
    });
  }

  if (
    req.user.role !== 'admin' &&
    resource.uploadedBy?.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({
      message: 'You cannot delete this resource'
    });
  }

  await resource.deleteOne();

  res.json({
    success: true,
    message: 'Resource deleted successfully'
  });
}
